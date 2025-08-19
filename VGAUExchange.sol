// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import {AggregatorV3Interface} from "@chainlink/contracts/src/v0.8/shared/interfaces/AggregatorV3Interface.sol";
import "@openzeppelin/contracts/utils/Context.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "./VGAUAccessControl.sol";
import "./VGAUToken.sol";
import "./VGAUUserKycManager.sol";

contract VGAUExchange is Context, Pausable {

    using SafeERC20 for IERC20;
    using SafeERC20 for VGAUToken;
    AggregatorV3Interface public xauUsdDataFeed;
    VGAUAccessControl private accessControl;
    VGAUUserKycManager private userKycManager;

    VGAUToken public vgauToken;
    IERC20 public usdtToken;

    // 添加代币小数位数状态变量
    uint8 public usdtDecimals;
    uint8 public vgauDecimals;
    uint8 public xauUsdPriceDecimals;

    uint256 public kycThreshold;

    bool public isPaused;

    mapping(address => uint256) public userTotalExchangeUsdtAmount;

    // 兑换事件
    event UsdtToVgauExchanged(
        address indexed exchanger,
        uint256 usdtAmount,
        int256 chainlinkPrice,
        uint80 roundId,
        uint256 vgauAmount
    );

    event VgauToUsdtExchanged(
        address indexed exchanger,
        uint256 vgauAmount,
        int256 chainlinkPrice,
        uint80 roundId,
        uint256 usdtAmount
    );

    // 管理员操作事件
    event AdminWithdrewUSDT(address indexed admin, address indexed to, uint256 amount);
    event AdminWithdrewVGAU(address indexed admin, address indexed to, uint256 amount);
    event AdminDepositedUSDT(address indexed admin, uint256 amount);
    event AdminDepositedVGAU(address indexed admin, uint256 amount);
    event KycThresholdUpdated(address indexed admin, uint256 oldThreshold, uint256 newThreshold);

    modifier onlyExchangeAdminRole() {
        accessControl.requireRole(accessControl.EXCHANGE_ADMIN_ROLE(), _msgSender());
        _;
    }

    constructor(address accessControlContract_, address userKycManagerContract_, address xauUsdChainLinkDataFeed_, 
                address usdtTokenContract_, address vgauTokenContract_) {
        require(accessControlContract_ != address(0), "A valid AccessControl contract address must be set.");
        require(userKycManagerContract_ != address(0), "A valid UserKycManager contract address must be set.");
        require(xauUsdChainLinkDataFeed_ != address(0), "A valid XAU/USD data source contract address must be set.");
        require(usdtTokenContract_ != address(0), "A valid USDT token contract address must be set.");
        require(vgauTokenContract_ != address(0), "A valid VGAU token contract address must be set.");
        
        xauUsdDataFeed = AggregatorV3Interface(xauUsdChainLinkDataFeed_);
        accessControl = VGAUAccessControl(accessControlContract_);
        userKycManager = VGAUUserKycManager(userKycManagerContract_);
        usdtToken = IERC20(usdtTokenContract_);
        vgauToken = VGAUToken(vgauTokenContract_);
        
        // 初始化代币小数位数
        usdtDecimals = IERC20Metadata(usdtTokenContract_).decimals();
        vgauDecimals = vgauToken.decimals();
        xauUsdPriceDecimals = xauUsdDataFeed.decimals();
        
        kycThreshold = 100000 * (10 ** usdtDecimals);
    }

    function pauseExchange() public onlyExchangeAdminRole {
        _pause();
        isPaused = true;
    }

    function unpauseExchange() public onlyExchangeAdminRole {
        _unpause();
        isPaused = false;
    }

    function updateKycThreshold(uint256 newThreshold) public onlyExchangeAdminRole {
        uint256 oldThreshold = kycThreshold;
        kycThreshold = newThreshold;
        emit KycThresholdUpdated(_msgSender(), oldThreshold, newThreshold);
    }

    // 在合约中定义一个高精度的转换常量
    // 1 Ounce = 31.1035 Grams. To avoid decimals, we can use 10000 Ounces = 311035 Grams
    uint256 private constant OUNCE_TO_GRAM_NUMERATOR = 311035;
    uint256 private constant OUNCE_TO_GRAM_DENOMINATOR = 10000;

    function getLatestValidXAUPrice() public view returns (uint80 roundId, int256 price, uint256 startedAt, uint256 updatedAt) {
        // 获取 Chainlink 价格数据
        (
            roundId,
            price,
            startedAt,
            updatedAt,
        ) = xauUsdDataFeed.latestRoundData();
        
        // 检查价格有效性
        require(price > 0, "Invalid price from Chainlink");
        require(block.timestamp - updatedAt <= 12 minutes, "Price data is too old (max 10.5 minutes)");
    }

    /**
     * @dev 获取将指定数量的 USDT 兑换为 VGAU 时能得到的 VGAU 数量
     * @param usdtAmount USDT 数量
     * @return vgauAmount 对应的 VGAU 数量
     */
    function getVGAUByExactUSDT(uint256 usdtAmount, uint256 pricePerOunce) public view returns (uint256 vgauAmount) {
        require(usdtAmount > 0, "USDT amount must be greater than 0");
        require(pricePerOunce > 0, "Price must be greater than 0");
        
        uint256 numerator = usdtAmount * (10 ** vgauDecimals) * (10 ** xauUsdPriceDecimals) * OUNCE_TO_GRAM_DENOMINATOR;
        uint256 denominator = pricePerOunce * (10 ** usdtDecimals) * OUNCE_TO_GRAM_NUMERATOR;
        
        vgauAmount = numerator / denominator;
        
        return vgauAmount;
    }

    /**
     * @dev 获取兑换指定数量的 VGAU 所需的 USDT 数量
     * @param vgauAmount VGAU 数量
     * @return usdtAmount 对应的 USDT 数量
     */
    function getRequiredUSDTByVGAU(uint256 vgauAmount, uint256 pricePerOunce) public view returns (uint256 usdtAmount) {
        require(vgauAmount > 0, "VGAU amount must be greater than 0");
        require(pricePerOunce > 0, "Price must be greater than 0");
        
        uint256 numerator = vgauAmount * pricePerOunce * (10 ** usdtDecimals) * OUNCE_TO_GRAM_NUMERATOR;
        uint256 denominator = (10 ** xauUsdPriceDecimals) * (10 ** vgauDecimals) * OUNCE_TO_GRAM_DENOMINATOR;
        
        usdtAmount = numerator / denominator;
        
        return usdtAmount;
    }

    /**
     * @notice 用户指定想要购买的 VGAU 数量，兑换出等值的 USDT。
     * @dev 用户需预先授权足够的 USDT 给本合约。
     * @param vgauAmount 用户想要得到的 VGAU 数量（以 VGAU 的小数单位计）。
     */
    function exchangeUsdtToExactVgau(uint256 vgauAmount) public whenNotPaused {
        require(vgauAmount > 0, "VGAU amount must be greater than 0");
        
        // 1. 一次性获取价格数据
        (uint80 roundId, int256 price, , uint256 updatedAt,) = xauUsdDataFeed.latestRoundData();
        
        // 2. 验证价格有效性
        require(price > 0, "Invalid price from Chainlink");
        require(block.timestamp - updatedAt <= 630, "Price data is too old (max 10.5 minutes)");
        
        // 3. 计算需要支付的 USDT 数量
        uint256 usdtAmount = getRequiredUSDTByVGAU(vgauAmount, uint256(price));
        require(usdtAmount > 0, "Calculated USDT amount must be greater than 0");

        require(userTotalExchangeUsdtAmount[_msgSender()] + usdtAmount < kycThreshold || userKycManager.isKycPassed(_msgSender()), 
            "When the amount of USDT used to exchange VGAU exceeds the specified amount, a wallet address must be bound and KYC authentication must be performed.");

        // 4. 执行兑换操作 (严格遵循 Checks-Effects-Interactions 模式)
        // 4.1 Effects: 先更新所有状态
        userTotalExchangeUsdtAmount[_msgSender()] += usdtAmount;

        // 4.2 Interactions: 再与外部合约交互
        usdtToken.safeTransferFrom(msg.sender, address(this), usdtAmount);
        vgauToken.safeTransfer(msg.sender, vgauAmount); 
        
        // 5. 发出事件
        emit UsdtToVgauExchanged(
            msg.sender,
            usdtAmount,
            price,
            roundId,
            vgauAmount
        );
    }

    /**
     * @dev 将 VGAU 兑换为 USDT
     * @param vgauAmount 要兑换的 VGAU 数量（以 1 位小数计）
     */
    function exchangeVgauToUsdt(uint256 vgauAmount) public whenNotPaused {
        require(vgauAmount > 0, "VGAU amount must be greater than 0");
        
        // 一次性获取所有需要的价格数据（解决TOCTOU风险）
        (uint80 roundId, int256 price, , uint256 updatedAt,) = xauUsdDataFeed.latestRoundData();
        
        // 在这里进行价格验证
        require(price > 0, "Invalid price from Chainlink");
        require(block.timestamp - updatedAt <= 630, "Price data is too old (max 10.5 minutes)");
        
        // 将获取到的价格传入计算函数（解决提前精度损失）
        uint256 usdtAmount = getRequiredUSDTByVGAU(vgauAmount, uint256(price));
        require(usdtAmount > 0, "Calculated USDT amount must be greater than 0");
        
        // Checks-Effects-Interactions Pattern: 先处理内部状态变化
        vgauToken.safeTransferFrom(msg.sender, address(this), vgauAmount); // Effect
        usdtToken.safeTransfer(msg.sender, usdtAmount); // Interaction
        
        // 发出兑换事件
        emit VgauToUsdtExchanged(
            msg.sender,
            vgauAmount,
            price,
            roundId,
            usdtAmount
        );
    }

    /**
     * @dev 获取当前黄金价格（用于调试和监控）
     * @return price 当前黄金价格
     * @return roundId 价格轮次 ID
     * @return updatedAt 价格更新时间
     */
    function getCurrentGoldPrice() external view returns (int256 price, uint80 roundId, uint256 updatedAt) {
        (
            uint80 _roundId,
            int256 _price,
            ,
            uint256 _updatedAt,
            
        ) = xauUsdDataFeed.latestRoundData();
        
        require(_price > 0, "Invalid price from Chainlink");
        
        return (_price, _roundId, _updatedAt);
    }

    /**
     * @dev 管理员转出 USDT
     * @param to 接收地址
     * @param amount 转出数量
     */
    function adminWithdrawUSDT(address to, uint256 amount) public onlyExchangeAdminRole {
        require(to != address(0), "Cannot withdraw to zero address");
        require(amount > 0, "Amount must be greater than 0");
        require(usdtToken.balanceOf(address(this)) >= amount, "Insufficient USDT balance");
        
        usdtToken.safeTransfer(to, amount);
        emit AdminWithdrewUSDT(msg.sender, to, amount);
    }

    /**
     * @dev 管理员转出 VGAU
     * @param to 接收地址
     * @param amount 转出数量
     */
    function adminWithdrawVGAU(address to, uint256 amount) public onlyExchangeAdminRole {
        require(to != address(0), "Cannot withdraw to zero address");
        require(amount > 0, "Amount must be greater than 0");
        require(vgauToken.balanceOf(address(this)) >= amount, "Insufficient VGAU balance");
        
        vgauToken.safeTransfer(to, amount);
        emit AdminWithdrewVGAU(msg.sender, to, amount);
    }

    /**
     * @dev 管理员转入 USDT（需要先 approve）
     * @param amount 转入数量
     */
    function adminDepositUSDT(uint256 amount) public onlyExchangeAdminRole {
        require(amount > 0, "Amount must be greater than 0");
        
        usdtToken.safeTransferFrom(msg.sender, address(this), amount);
        emit AdminDepositedUSDT(msg.sender, amount);
    }

    /**
     * @dev 管理员转入 VGAU（需要先 approve）
     * @param amount 转入数量
     */
    function adminDepositVGAU(uint256 amount) public onlyExchangeAdminRole {
        require(amount > 0, "Amount must be greater than 0");
        
        vgauToken.safeTransferFrom(msg.sender, address(this), amount);
        emit AdminDepositedVGAU(msg.sender, amount);
    }

    /**
     * @dev 获取合约的 USDT 余额
     */
    function getContractUSDTBalance() public view returns (uint256) {
        return usdtToken.balanceOf(address(this));
    }

    /**
     * @dev 获取合约的 VGAU 余额
     */
    function getContractVGAUBalance() public view returns (uint256) {
        return vgauToken.balanceOf(address(this));
    }
}