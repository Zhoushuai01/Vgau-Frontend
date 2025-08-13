<template>
  <div class="bottom-nav">
    <div class="nav-content">
      <div class="nav-left">
        <div class="nav-description">
          <h3 class="description-title">Smart Contract-Powered Digitization, Tokenization & Global Circulation of Gold Assets</h3>
        </div>
        
        <div class="nav-logo">
          <img src="../assets/dashboard/logo.png" alt="VeriGold" class="logo" />
        </div>
        
        <div class="copyright">
          <span class="copyright-text">版权所有版权 © 2024 GOLD Pegout. All rights reserved.</span>
        </div>
      </div>
      
      <div class="nav-right">
        <div class="nav-links">
          <div class="link-group">
            <h4 class="group-title">About Us</h4>
            <a href="#" class="nav-link">Transparency</a>
            <a href="#" class="nav-link">Review and Custody Institution</a>
          </div>
          
          <div class="link-group">
            <h4 class="group-title">Legal Terms</h4>
            <a href="#" class="nav-link">Report Reserve</a>
            
          </div>
          
          <div class="link-group">
            <h4 class="group-title">Whitepaper</h4>
            <a href="#" class="nav-link">Related Documents</a>
          </div>
          
          <div class="link-group">
            <h4 class="group-title">Contact Us</h4>
            <a href="#" class="nav-link">Media Assets</a>
          </div>
        </div>
        
        <div class="social-links">
          <a href="#" class="social-link">
            <img src="../assets/dashboard/twitter-icon.svg" alt="Twitter" />
          </a>
          <a href="#" class="social-link">
            <img src="../assets/dashboard/telegram-icon.svg" alt="Telegram" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 底部导航栏组件
</script>

<style scoped>
/* 底部导航 */
.bottom-nav {
  width: 100%;
  height: 358px;
  background: #050505;
  flex-shrink: 0;
}



.nav-content {
  max-width: 1440px;
  margin: 0 auto;
  padding: 64px 72px 0;
  height: 100%;
  display: flex;
  justify-content: space-between;
}

.nav-left {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 400px;
}

.nav-logo {
  margin-bottom: 16px;
}

.nav-logo .logo {
  width: 100px;
  height: 25px;
  object-fit: contain;
}

.nav-description {
  margin-bottom: 24px;
}

.description-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1.625;
  color: #FFFFFF;
}

.copyright {
  margin-top: 0;
}

.copyright-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: rgba(255, 255, 255, 0.2);
}

.nav-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.nav-links {
  display: flex;
  gap: 38px;
}

.link-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.group-title {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  margin-bottom: 8px;
}

.nav-link {
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 14px;
  line-height: 1.43;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #FFFFFF;
}

.social-links {
  display: flex;
  gap: 24px;
  justify-content: flex-end;
  align-self: flex-end;
  margin-bottom: 60px;
}

.social-link {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-link img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-content {
    padding: 40px 20px 0;
    flex-direction: column;
    gap: 40px;
  }
  
  .nav-links {
    flex-direction: column;
    gap: 24px;
  }
}
</style> 