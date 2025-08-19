// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "./VGAUAccessControl.sol";

contract VGAUToken is ERC20, Pausable {
    
    VGAUAccessControl private accessControl;
    bool public isPaused;

    // 自定义事件
    event Minted(address indexed to, uint256 amount, address indexed minter);
    event Burned(address indexed from, uint256 amount, address indexed burner);

    // 在 VGAUToken 中
    modifier onlyMinter() {
        accessControl.requireRole(accessControl.MINTER_ROLE(), _msgSender());
        _;
    }

    modifier onlyBurner() {
        accessControl.requireRole(accessControl.BURNER_ROLE(), _msgSender());
        _;
    }

    modifier onlyTokenPauseAdmin() {
        accessControl.requireRole(accessControl.TOKEN_OPERATION_PAUSE_ADMIN_ROLE(), _msgSender());
        _;
    }

    constructor(address accessControlContract_) ERC20("Verigold Token", "VGAU") {
        require(accessControlContract_ != address(0), "A valid AccessControl contract address must be set.");
        accessControl = VGAUAccessControl(accessControlContract_);
    }

    function decimals() public override pure returns (uint8) {
        return 0;
    }

    /**
     * @dev 暂停代币转账功能 - 只有代币操作暂停管理员可以调用
     */
    function pauseToken() public onlyTokenPauseAdmin {
        _pause();
        isPaused = true;
    }

    /**
     * @dev 恢复代币转账功能 - 只有代币操作暂停管理员可以调用
     */
    function unpauseToken() public onlyTokenPauseAdmin {
        _unpause();
        isPaused = false;
    }

    /**
     * @dev 重写transfer函数以支持暂停功能
     */
    function transfer(address to, uint256 amount) public override whenNotPaused returns (bool) {
        return super.transfer(to, amount);
    }

    /**
     * @dev 重写transferFrom函数以支持暂停功能
     */
    function transferFrom(address from, address to, uint256 amount) public override whenNotPaused returns (bool) {
        return super.transferFrom(from, to, amount);
    }

    /**
     * @dev 铸币函数 - 只有 MINTER_ROLE 可以调用
     * @param to 接收代币的地址
     * @param amount 铸币数量
     */
    function mint(address to, uint256 amount) public onlyMinter {
        _mint(to, amount);
        emit Minted(to, amount, _msgSender());
    }

    /**
     * @dev 销毁函数 - 只有 BURNER_ROLE 可以销毁自己的代币
     * @param amount 销毁数量
     */
    function burn(uint256 amount) public onlyBurner {
        require(balanceOf(_msgSender()) >= amount, "VGAUToken: insufficient balance to burn");
        _burn(_msgSender(), amount);
        emit Burned(_msgSender(), amount, _msgSender());
    }

}