<template>
  <div class="twofa-demo">
    <div class="demo-header">
      <h1>VGAU 2FA 验证模态框演示</h1>
      <p>点击下面的按钮查看2FA验证流程</p>
    </div>
    
    <div class="demo-content">
      <button @click="showTwoFactorAuth" class="demo-btn">
        启动2FA验证
      </button>
      
      <div class="demo-info">
        <h3>功能说明</h3>
        <ul>
          <li><strong>选择验证方法</strong>：用户可以选择邮箱验证或TOTP验证</li>
          <li><strong>邮箱验证</strong>：发送验证码到邮箱，用户输入6位数字验证码</li>
          <li><strong>TOTP验证</strong>：用户输入Google Authenticator等应用的6位验证码</li>
          <li><strong>响应式设计</strong>：完美适配桌面端和移动端</li>
          <li><strong>深色主题</strong>：符合VGAU官网设计风格</li>
        </ul>
      </div>
    </div>

    <!-- 2FA验证模态框 -->
    <TwoFactorAuthModal
      :visible="modalVisible"
      @close="closeModal"
      @verify-success="handleVerifySuccess"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TwoFactorAuthModal from './TwoFactorAuthModal.vue'

const modalVisible = ref(false)

// 显示2FA验证模态框
const showTwoFactorAuth = () => {
  modalVisible.value = true
}

// 关闭模态框
const closeModal = () => {
  modalVisible.value = false
}

// 处理验证成功
const handleVerifySuccess = (result) => {
  console.log('2FA验证成功:', result)
  
  // 显示成功消息
  alert(`2FA验证成功！\n验证方法: ${result.method}\n验证码: ${result.code}`)
  
  // 关闭模态框
  closeModal()
}
</script>

<style scoped>
.twofa-demo {
  min-height: 100vh;
  background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%);
  padding: 40px 20px;
  color: white;
}

.demo-header {
  text-align: center;
  margin-bottom: 60px;
}

.demo-header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 16px;
  background: linear-gradient(45deg, #FFD700, #FFED8A);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.demo-header p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
}

.demo-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.demo-btn {
  padding: 20px 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 16px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 60px;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.demo-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
}

.demo-info {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 32px;
  text-align: left;
  backdrop-filter: blur(10px);
}

.demo-info h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 20px;
  color: #FFD700;
}

.demo-info ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.demo-info li {
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  font-size: 16px;
  line-height: 1.6;
}

.demo-info li:last-child {
  border-bottom: none;
}

.demo-info strong {
  color: #FFD700;
  font-weight: 600;
}

@media (max-width: 768px) {
  .twofa-demo {
    padding: 20px 16px;
  }
  
  .demo-header h1 {
    font-size: 2rem;
  }
  
  .demo-btn {
    padding: 16px 32px;
    font-size: 16px;
  }
  
  .demo-info {
    padding: 24px;
  }
  
  .demo-info h3 {
    font-size: 1.3rem;
  }
  
  .demo-info li {
    font-size: 14px;
  }
}
</style> 