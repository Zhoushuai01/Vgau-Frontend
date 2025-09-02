<template>
  <div class="bottom-nav">
    <div class="nav-content">
      <div class="nav-left">
        <div class="nav-description">
          <h3 class="description-title">{{ $t('footer.description') }}</h3>
        </div>
        
        <div class="nav-logo">
          <img src="../assets/dashboard/logo.png" alt="VeriGold" class="logo" />
        </div>
        
        <div class="copyright">
          <span class="copyright-text">{{ $t('footer.copyright') }}</span>
        </div>
      </div>
      
      <div class="nav-right">
        <div class="nav-links">
          <div class="link-group">
            <h4 class="group-title">{{ $t('footer.aboutUs') }}</h4>
            <a href="#" class="nav-link">{{ $t('footer.transparency') }}</a>
            <a href="#" class="nav-link">{{ $t('footer.reviewAndCustody') }}</a>
          </div>
          
          <div class="link-group">
            <h4 class="group-title">{{ $t('footer.legalTerms') }}</h4>
            <a href="#" class="nav-link">{{ $t('footer.reportReserve') }}</a>
            
          </div>
          
          <div class="link-group">
            <h4 class="group-title">{{ $t('footer.whitepaper') }}</h4>
            <a href="#" class="nav-link">{{ $t('footer.relatedDocuments') }}</a>
          </div>
          
          <div class="link-group">
            <h4 class="group-title">{{ $t('footer.contactUs') }}</h4>
            <a href="#" class="nav-link">{{ $t('footer.mediaAssets') }}</a>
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
import { useI18n } from 'vue-i18n'

// 底部导航栏组件
const { t: $t } = useI18n()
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