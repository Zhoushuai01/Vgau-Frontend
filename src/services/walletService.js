import { api } from '../utils/ApiClient';

/**
 * 钱包服务 - 实现钱包绑定的完整API调用流程
 */
class WalletService {
    
    /**
     * 启动钱包绑定前的2FA认证
     * 接口：POST /api/wallet/bind/start-2fa
     */
    async startBindingChallenge2FA() {
        try {
            console.log('🔐 启动钱包绑定2FA认证');
            
            const response = await api.post('/api/wallet/bind/start-2fa');
            const responseData = response.getData();
            
            console.log('📥 2FA启动响应:', responseData);
            return responseData;
            
        } catch (error) {
            console.error('❌ 启动钱包绑定2FA失败:', error);
            throw error;
        }
    }

    /**
     * 获取钱包绑定挑战
     * 接口：POST /api/wallet/bind/challenge
     */
    async getBindingChallenge(walletAddress, chainId) {
        try {
            console.log('🔐 获取钱包绑定挑战:', { walletAddress, chainId });
            
            const challengeData = {
                walletAddress: walletAddress,
                chainId: chainId
            };
            
            const response = await api.post('/api/wallet/bind/challenge', challengeData);
            const responseData = response.getData();
            
            console.log('📥 挑战响应:', responseData);
            return responseData;
            
        } catch (error) {
            console.error('❌ 获取钱包绑定挑战失败:', error);
            throw error;
        }
    }

    /**
     * 确认钱包绑定
     * 接口：POST /api/wallet/bind/confirm
     */
    async confirmWalletBinding(challengeId, signature, walletAddress, chainId) {
        try {
            console.log('🔐 确认钱包绑定:', { 
                challengeId, 
                signature: signature ? '***' : 'null', 
                walletAddress, 
                chainId 
            });
            
            const confirmData = {
                challengeId: challengeId,
                signature: signature,
                walletAddress: walletAddress,
                chainId: chainId
            };
            
            const response = await api.post('/api/wallet/bind/confirm', confirmData);
            const responseData = response.getData();
            
            console.log('📥 绑定确认响应:', responseData);
            return responseData;
            
        } catch (error) {
            console.error('❌ 确认钱包绑定失败:', error);
            throw error;
        }
    }

    /**
     * 完整的钱包绑定流程
     */
    async completeWalletBinding(walletAddress, chainId, signature, challengeId) {
        try {
            console.log('🔗 开始完整钱包绑定流程');

            // 步骤1: 启动2FA认证
            const start2FAResult = await this.startBindingChallenge2FA();
            
            if (!start2FAResult.success) {
                throw new Error(start2FAResult.message || '启动2FA认证失败');
            }

            // 检查是否需要2FA认证
            if (start2FAResult.data && start2FAResult.data.requires2FA) {
                return {
                    success: false,
                    requires2FA: true,
                    message: '需要完成2FA认证才能继续绑定钱包',
                    data: start2FAResult.data
                };
            }

            // 步骤2: 获取绑定挑战
            const challengeResult = await this.getBindingChallenge(walletAddress, chainId);
            
            if (!challengeResult.success) {
                throw new Error(challengeResult.message || '获取绑定挑战失败');
            }

            // 步骤3: 确认钱包绑定
            const confirmResult = await this.confirmWalletBinding(
                challengeId, 
                signature, 
                walletAddress, 
                chainId
            );
            
            if (!confirmResult.success) {
                throw new Error(confirmResult.message || '确认钱包绑定失败');
            }

            console.log('✅ 钱包绑定流程完成');
            return {
                success: true,
                message: '钱包绑定成功',
                data: confirmResult.data
            };

        } catch (error) {
            console.error('❌ 钱包绑定流程失败:', error);
            throw error;
        }
    }

    /**
     * 获取用户钱包列表
     * 接口：GET /api/wallet/list
     */
    async getWalletList() {
        try {
            console.log('📊 获取用户钱包列表');
            
            const response = await api.get('/api/wallet/list');
            const responseData = response.getData();
            
            console.log('📥 钱包列表响应:', responseData);
            return responseData;
            
        } catch (error) {
            console.error('❌ 获取钱包列表失败:', error);
            throw error;
        }
    }


}

// 创建单例实例
const walletService = new WalletService();

export default walletService; 