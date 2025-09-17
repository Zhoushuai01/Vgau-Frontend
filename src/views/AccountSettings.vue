<template>
  <div class="account-settings-container">
    <!-- 顶部导航栏 -->
    <TopNavbar @account-settings="handleAccountSettings" @transaction="handleTransaction" @user-name="handleUserName"
      @logout="handleLogout" />

    <!-- 主要内容区域 -->
    <div class="main-content" :class="{ 'totp-active': activeTab === 'totp' }">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">{{ $t('accountSettings.pageTitle') }}</h1>
      </div>
      <!-- 导航标签 -->
      <div class="nav-tabs"  >
        <div class="tab" :class="{ active: activeTab === 'account' }" @click="activeTab = 'account'">
          {{ $t('accountSettings.tabs.account') }}
        </div>
        <div class="tab" :class="{ active: activeTab === 'password' }" @click="activeTab = 'password'">
          {{ $t('accountSettings.tabs.password') }}
        </div>
        <div class="tab" :class="{ active: activeTab === 'wallet' }" @click="activeTab = 'wallet'">
          {{ $t('accountSettings.tabs.wallet') }}
        </div>
        <div class="tab" :class="{ active: activeTab === 'totp' }" @click="activeTab = 'totp'">
          {{ $t('accountSettings.tabs.totp') }}
        </div>
      </div>

      <!-- 设置卡片 存在异常-->
      <div class="settings-card"   :class="{ 'totp-active': activeTab === 'totp' }">
        <div class="card-content">
          <!-- Account 标签内容 -->
          <div v-if="activeTab === 'account'" class="tab-content">
            <!-- 个人信息部分 -->
            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.account.nickname') }}</label>
                  </div>
                  <div class="input-container name-input-container">
                    <input type="text" class="form-input" v-model="userInfo.username"
                      :placeholder="userInfo.username ? '' : $t('accountSettings.account.nicknamePlaceholder')"
                      :readonly="!isEditingName" ref="nameInput" @click="startNameEdit($event)" @keydown="handleKeyDown"
                      maxlength="12">
                    <div class="action-container" @click.stop>
                      <!-- 显示保存成功消息 -->
                      <span v-if="showSavedMessage" class="saved-message">{{
                        $t('accountSettings.account.savedSuccessfully') }}</span>

                      <!-- 显示编辑/保存按钮，但仅当未保存过或正在编辑时 -->
                      <button v-else-if="!hasNameBeenSaved || isEditingName" class="edit-button"
                        @click="isEditingName ? saveNameEdit($event) : startNameEdit($event)">
                        <template v-if="!isEditingName">
                          <img src="../assets/images/Vector.png" alt="Edit" class="edit-icon">
                        </template>
                        <template v-else>
                          <span class="save-text">{{ $t('common.save') }}</span>
                        </template>
                      </button>

                      <!-- 保存成功后且消息消失后，不显示任何内容 -->
                      <span v-else></span>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.account.email') }}</label>
                  </div>
                  <div class="input-container">
                    <!-- 存在问题 -->
                    <input type="email" class="form-input" v-model="userInfo.email"
                      :placeholder="getValue('accountSettings.account.emailPlaceholder')" readonly>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.account.boundWalletAddress') }}</label>
                  </div>
                  <div class="input-container">
                    <input type="text" class="form-input" v-model="userInfo.walletAddress"
                      :placeholder="userInfo.walletAddress ? '' : $t('accountSettings.account.noWalletBound')" readonly>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.account.referrer') }}</label>
                  </div>
                  <div class="input-container referrer-input-container">
                    <input type="text" class="form-input" v-model="userInfo.referrer"
                      :placeholder="hasReferrerBeenBound ? $t('accountSettings.account.referrerBoundPlaceholder') : $t('accountSettings.account.referrerPlaceholder')"
                      maxlength="20" :readonly="hasReferrerBeenBound" :class="{ 'bound': hasReferrerBeenBound }">
                    <div class="action-container" @click.stop>
                      <!-- 显示保存成功消息 -->
                      <span v-if="showReferrerSavedMessage" class="saved-message">{{
                        $t('accountSettings.account.savedSuccessfully')
                        }}</span>

                      <!-- 显示保存按钮，仅在未绑定时显示 -->
                      <button v-else-if="!hasReferrerBeenBound" class="edit-button" @click="saveReferrer"
                        :disabled="!userInfo.referrer.trim()">
                        <span class="save-text">{{ $t('common.save') }}</span>
                      </button>

                      <!-- 已绑定时显示已绑定状态 -->
                      <span v-else class="bound-status">{{ $t('accountSettings.account.bound') }}</span>
                    </div>
                  </div>
                  <!-- 推荐人说明 -->
                  <div class="referrer-info">
                    <p v-if="!hasReferrerBeenBound" class="info-text">
                      {{ $t('accountSettings.account.referrerInfo') }}
                    </p>
                    <p v-else class="info-text">
                      {{ $t('accountSettings.account.referrerBoundInfo') }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- KYC验证部分 -->
            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.account.kycVerification') }}</label>
                  </div>
                  <div class="kyc-container">
                    <div class="kyc-status" :class="kycStatus.toLowerCase()">
                      <div class="status-icon">
                        <img :src="kycStatusIcon" :alt="kycStatusText + ' Icon'" />
                      </div>
                      <span class="status-text">{{ kycStatusText }}</span>
                    </div>
                    <button v-if="kycStatus === 'UNVERIFIED'" class="verify-button" @click="handleKYCVerification">
                      <span class="button-text">{{ $t('accountSettings.account.verifyNow') }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Change Password 标签内容 -->
          <div v-if="activeTab === 'password'" class="tab-content">
            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.password.currentPassword') }}</label>
                  </div>
                  <div class="input-container password-input-container">
                    <input :type="showCurrentPassword ? 'text' : 'password'" class="form-input"
                      v-model="passwordForm.oldPassword"
                      :placeholder="$t('accountSettings.password.currentPasswordPlaceholder')"
                      :class="{ 'error': passwordErrors.oldPassword }">
                    <button class="toggle-password" @click="toggleCurrentPassword">
                      <img :src="showCurrentPassword ? showIcon : hideIcon" alt="Toggle password" />
                    </button>
                    <div v-if="passwordErrors.oldPassword" class="error-message">
                      {{ passwordErrors.oldPassword }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.password.newPassword') }}</label>
                  </div>
                  <div class="input-container password-input-container">
                    <input :type="showNewPassword ? 'text' : 'password'" class="form-input"
                      v-model="passwordForm.newPassword"
                      :placeholder="$t('accountSettings.password.newPasswordPlaceholder')"
                      :class="{ 'error': passwordErrors.newPassword }">
                    <button class="toggle-password" @click="toggleNewPassword">
                      <img :src="showNewPassword ? showIcon : hideIcon" alt="Toggle password" />
                    </button>
                    <div v-if="passwordErrors.newPassword" class="error-message">
                      {{ passwordErrors.newPassword }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.password.confirmPassword') }}</label>
                  </div>
                  <div class="input-container password-input-container">
                    <input :type="showConfirmPassword ? 'text' : 'password'" class="form-input"
                      v-model="passwordForm.confirmPassword"
                      :placeholder="$t('accountSettings.password.confirmPasswordPlaceholder')"
                      :class="{ 'error': passwordErrors.confirmPassword }">
                    <button class="toggle-password" @click="toggleConfirmPassword">
                      <img :src="showConfirmPassword ? showIcon : hideIcon" alt="Toggle password" />
                    </button>
                    <div v-if="passwordErrors.confirmPassword" class="error-message">
                      {{ passwordErrors.confirmPassword }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- 密码更改成功消息 -->
              <div v-if="showPasswordSuccessMessage" class="success-message">
                {{ $t('accountSettings.password.passwordChangedSuccessfully') }}
              </div>
            </div>
          </div>

          <!-- Bind Wallet 标签内容 -->
          <div v-if="activeTab === 'wallet'" class="tab-content">
            <div class="form-section">
              <!-- 当前钱包地址显示 -->
              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.wallet.currentWalletAddress') }}</label>

                  </div>
                  <div class="input-container">
                    <input type="text" class="form-input" :value="walletAddressDisplay"
                      :placeholder="$t('accountSettings.wallet.noWalletBound')" readonly
                      :title="$t('accountSettings.wallet.currentWalletAddress') + ': ' + (walletAddressDisplay || $t('accountSettings.wallet.noWalletBound'))">
                  </div>
                </div>
              </div>

              <!-- 钱包绑定说明 -->
              <div class="form-row">
                <div class="form-group">
                  <div class="wallet-info">
                    <p v-if="!userInfo.walletAddress" class="info-text">
                      {{ $t('accountSettings.wallet.bindWalletInfo') }}
                    </p>
                    <p v-if="!userInfo.walletAddress" class="info-text">
                      {{ $t('accountSettings.wallet.bindWalletInfo2') }}
                    </p>
                    <p v-else class="info-text">
                      {{ $t('accountSettings.wallet.walletBoundInfo') }}
                    </p>

                  </div>
                </div>
              </div>

              <!-- 绑定按钮 -->
              <div class="form-row">
                <div class="form-group">
                  <div class="bind-button-container">
                    <button class="bind-button" @click="bindWallet"
                      :disabled="isBindingWallet || Boolean(userInfo.walletAddress && userInfo.walletAddress.trim())"
                      :class="{ 'bound': Boolean(userInfo.walletAddress && userInfo.walletAddress.trim()) }">
                      <span class="button-text">
                        {{ isBindingWallet ? $t('accountSettings.wallet.binding') : (Boolean(userInfo.walletAddress &&
                          userInfo.walletAddress.trim()) ? $t('accountSettings.wallet.bound') :
                        $t('accountSettings.wallet.bindWallet')) }}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- 钱包绑定成功消息 -->
              <div v-if="showWalletSuccessMessage" class="success-message">
                {{ $t('accountSettings.wallet.walletBoundSuccessfully') }}
              </div>


            </div>
          </div>

          <!-- TOTP Authentication 标签内容 -->
          <div v-if="activeTab === 'totp'" class="tab-content">
            <div class="form-section">
              <div class="form-row">
                <div class="form-group">
                  <div class="label-container">
                    <label class="form-label">{{ $t('accountSettings.totp.twoFactorAuthentication') }}</label>
                  </div>
                  <div class="totp-container">
                    <!-- TOTP身份验证应用框 -->
                    <div class="totp-app-card" :class="{ 'expanded': isTotpExpanded }">
                      <div class="totp-app-content">
                        <div class="totp-app-info">
                          <h3 class="totp-app-title">{{ $t('accountSettings.totp.totpAuthenticationApp') }}</h3>
                        </div>
                        <button v-if="!isTotpEnabled" class="totp-add-button" @click="addTotpApp">
                          <span class="button-text">{{ $t('accountSettings.totp.add') }}</span>
                        </button>
                        <button v-else class="totp-remove-button" @click="removeTotpApp">
                          <span class="button-text">{{ $t('accountSettings.totp.remove') }}</span>
                        </button>
                      </div>

                      <!-- 展开后的内容 -->
                      <div v-if="isTotpExpanded" class="totp-expanded-content">
                        <!-- 说明文字 -->
                        <div class="totp-instructions">
                          <p class="instruction-text">
                            {{ $t('accountSettings.totp.instructions') }}
                          </p>
                          <p class="instruction-text">
                            {{ $t('accountSettings.totp.commonApps') }}
                          </p>
                        </div>

                        <!-- 二维码区域 -->
                        <div class="qr-code-section">
                          <h4 class="qr-code-title">{{ $t('accountSettings.totp.scanQRCode') }}</h4>
                          <div class="qr-code-wrapper">
                            <img v-if="totpQrCode" :src="totpQrCode" alt="TOTP QR Code" class="qr-code-image" />
                            <div v-else class="qr-code-placeholder">
                              <span>{{ $t('accountSettings.totp.qrCodePlaceholder') }}</span>
                            </div>
                          </div>
                          <div class="totp-secret-container">
                            <label class="totp-secret-label">{{ $t('accountSettings.totp.totpSecretKey') }}</label>
                            <div class="totp-secret-input-container">
                              <input type="text" class="totp-secret-input" v-model="totpSecretKey"
                                :placeholder="$t('accountSettings.totp.totpSecretPlaceholder')" readonly>
                              <button class="copy-secret-button" @click="copyTotpSecret" :disabled="!totpSecretKey">
                                <span class="copy-text">{{ $t('accountSettings.totp.copy') }}</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <!-- 验证码输入区域 -->
                        <div class="verification-section">
                          <h4 class="verification-title">{{ $t('accountSettings.totp.oneTimePasswordVerification') }}
                          </h4>
                          <div class="verification-input-container">
                            <input type="text" class="verification-input" v-model="totpForm.verificationCode"
                              :placeholder="$t('accountSettings.totp.enterVerificationCode')" maxlength="6"
                              :class="{ 'error': totpErrors.verificationCode }">
                            <div v-if="totpErrors.verificationCode" class="error-message">
                              {{ totpErrors.verificationCode }}
                            </div>
                          </div>
                        </div>

                        <!-- 操作按钮 -->
                        <div class="totp-action-buttons">
                          <button class="save-totp-button" @click="saveTotp" :disabled="isTotpLoading">
                            <span class="button-text">{{ $t('accountSettings.totp.save') }}</span>
                          </button>
                          <button class="cancel-totp-button" @click="cancelTotp">
                            <span class="button-text">{{ $t('accountSettings.totp.cancel') }}</span>
                          </button>
                        </div>
                      </div>
                    </div>



                    <!-- 成功消息 -->
                    <div v-if="showTotpSuccessMessage" class="success-message">
                      {{ totpSuccessMessage }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 保存按钮 - 只在Password标签页显示 -->
          <div v-if="activeTab === 'password'" class="actions-section">
            <button class="save-button" @click="changePassword()" :disabled="isSaving">
              <span class="button-text">
                {{ isSaving ? $t('accountSettings.password.saving') : $t('accountSettings.password.changePassword') }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航 -->
    <BottomNavbar />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import TopNavbar from '../components/TopNavbar.vue'
import BottomNavbar from '../components/BottomNavbar.vue'
import { useScrollMemory } from '../utils/scrollMemory'
import hideIcon from '../assets/hide-icon.svg'
import showIcon from '../assets/show-icon.svg'
import constants from '../constants.js'
import authService from '../services/authService.js'

const { t: $t } = useI18n()
 const getValue=(item)=>{
  console.log(12312111111111);
  
   return '111'
 }
// 组件挂载时加载数据和添加事件监听器
onMounted(async () => {
  // 初始化语言设置
  initializeLanguage()
   
  // 初始化接口请求
  await initializeApiCalls()

  // // 初始化监听器
  initializeListeners()
})

// 使用滚动记忆功能
useScrollMemory('account-settings')

// 获取路由实例
const router = useRouter()

// 计算属性：监控钱包地址变化
const walletAddressDisplay = computed(() => {
  console.log('🔄 计算属性触发 - 当前钱包地址:', userInfo.value.walletAddress)
  return userInfo.value.walletAddress || ''
})

// 响应式数据
const isSaving = ref(false)
const isEditingName = ref(false)
const nameInput = ref(null)
const showSavedMessage = ref(false)
const showReferrerSavedMessage = ref(false)
const hasNameBeenSaved = ref(false) // 跟踪昵称是否已保存过
const hasReferrerBeenBound = ref(false) // 跟踪是否已绑定推荐人
let originalUsername = '' // 保存原始用户名，用于取消编辑
let savedMessageTimeout = null // 用于控制成功消息的显示时间
let referrerSavedMessageTimeout = null // 用于控制推荐人成功消息的显示时间
const activeTab = ref('account') // 当前激活的标签
const userInfo = ref({
  username: '',
  email: '',
  walletAddress: '',
  referrer: ''
})

// 密码更改相关数据
const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const passwordErrors = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const showPasswordSuccessMessage = ref(false)
let passwordSuccessTimeout = null

// 密码显示状态
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

// 钱包更改相关数据
const showWalletSuccessMessage = ref(false)
let walletSuccessTimeout = null
const isBindingWallet = ref(false)

// KYC相关数据
const kycStatus = ref('UNVERIFIED')
const kycStatusText = ref('Unverified')
const kycStatusIcon = ref('')

// TOTP相关数据
const totpQrCode = ref('')
const totpSecretKey = ref('')
const isTotpEnabled = ref(false)
const isTotpLoading = ref(false)
const isTotpExpanded = ref(false)
const showTotpSuccessMessage = ref(false)
const totpSuccessMessage = ref('')
let totpSuccessTimeout = null

const totpForm = ref({
  verificationCode: ''
})

const totpErrors = ref({
  verificationCode: ''
})

// 加载用户数据
const loadUserData = async () => {
  // 本地回退数据
  const savedEmailFallback = localStorage.getItem('userEmail') || 'email@example.com'
  const savedNicknameFallback = localStorage.getItem('userNickname') || ''
  const savedReferrerFallback = localStorage.getItem('userReferrer') || ''

  // 先渲染本地占位，避免空白
  userInfo.value = {
    username: savedNicknameFallback, // 显示昵称而不是用户名
    email: savedEmailFallback,
    walletAddress: '',
    referrer: savedReferrerFallback
  }
  if (savedReferrerFallback && savedReferrerFallback.trim()) {
    hasReferrerBeenBound.value = true
  }

  // 优先从后端实时获取
  try {
    const { default: authService } = await import('../services/authService.js')
    const currentUser = await authService.getCurrentUser()
    console.log('🔍 获取到的用户数据:', currentUser)
    console.log('🔍 用户数据中的nickname:', currentUser?.nickname)
    console.log('🔍 用户数据中的username:', currentUser?.username)
    
    if (currentUser && currentUser.nickname) {
      const data = currentUser
      const backendEmail = data.email || savedEmailFallback
      // 使用nickname作为显示名称，如果nickname不存在则使用username
      const backendNickname = data.nickname || data.username || savedNicknameFallback

      console.log('📝 设置昵称:', backendNickname)
      console.log('📝 当前userInfo.value.username:', userInfo.value.username)
      userInfo.value.username = backendNickname // 显示昵称
      userInfo.value.email = backendEmail
      console.log('📝 设置后userInfo.value.username:', userInfo.value.username)

      // 同步到本地，保存昵称信息
      authService.saveUserInfo({
        id: data.id,
        username: data.username, // 保存原始用户名
        email: backendEmail,
        nickname: backendNickname, // 保存昵称
        authorities: data.authorities || []
      })

      // 保存昵称到本地存储
      localStorage.setItem('userNickname', backendNickname)
      console.log('✅ 昵称已保存到本地存储:', backendNickname)
    } else {
      console.log('⚠️ 未获取到昵称数据，使用默认值')
    }
  } catch (e) {
    // 静默回退到本地数据
    console.log('ℹ️ 获取后端用户信息失败，使用本地缓存', e)
  }

  // 加载真实的钱包数据
  loadUserWalletData()
}

// 加载用户钱包数据
const loadUserWalletData = async () => {
  try {
    console.log('📊 开始加载用户钱包数据...')
    console.log('📊 当前 userInfo.value.walletAddress:', userInfo.value.walletAddress)

    // 导入钱包服务
    const { default: walletService } = await import('../services/walletService.js')

    // 调用钱包列表接口
    const result = await walletService.getWalletList()
    console.log('📊 API调用结果:', result)

    if (result && result.success) {
      const walletList = result.data || []
      console.log('📊 获取到钱包列表:', walletList)
      console.log('📊 钱包列表长度:', walletList.length)

      if (walletList.length > 0) {
        // 获取第一个钱包地址（最新的）
        const latestWallet = walletList[0]
        console.log('📊 最新钱包对象:', latestWallet)
        console.log('📊 最新钱包地址字段:', latestWallet.walletAddress)

        // 使用Vue的nextTick确保响应式更新
        const { nextTick } = await import('vue')

        userInfo.value.walletAddress = latestWallet.walletAddress
        console.log('📊 设置钱包地址:', latestWallet.walletAddress)
        console.log('📊 userInfo.value.walletAddress 更新后:', userInfo.value.walletAddress)

        // 强制触发响应式更新
        await nextTick()
        console.log('📊 nextTick后 userInfo.value.walletAddress:', userInfo.value.walletAddress)

        // 可以添加更多钱包信息的显示
        console.log('📊 钱包详细信息:', {
          address: latestWallet.walletAddress,
          shortAddress: latestWallet.shortAddress,
          chainName: latestWallet.chainName,
          displayName: latestWallet.displayName,
          status: latestWallet.status,
          isTestnet: latestWallet.isTestnet
        })
      } else {
        // 没有绑定钱包
        userInfo.value.walletAddress = ''
        console.log('📊 用户未绑定钱包')
        console.log('📊 userInfo.value.walletAddress 清空后:', userInfo.value.walletAddress)
      }
    } else {
      console.log('📊 获取钱包列表失败，清空钱包地址')
      console.log('📊 失败原因:', result)
      userInfo.value.walletAddress = ''
    }

    // 清除用户钱包相关的localStorage，但保留钱包连接状态
    localStorage.removeItem('userWalletAddress')
    // 注意：不清除 walletAddress, isWalletConnected, walletNetwork, walletType
    // 这些是钱包连接状态，应该保持到用户主动断开连接

    // 强制重置钱包状态，确保按钮可用
    isBindingWallet.value = false

    console.log('📊 钱包数据加载完成')

  } catch (error) {
    console.error('❌ 加载用户钱包数据失败:', error)
    // 如果加载失败，清空钱包地址
    userInfo.value.walletAddress = ''
    isBindingWallet.value = false
  }
}

// 保存设置
const saveSettings = async () => {
  isSaving.value = true

  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 显示成功消息
    console.log('设置保存成功！')

  } catch (error) {
    console.error('保存失败，请重试')
  } finally {
    isSaving.value = false
  }
}

// 绑定钱包
const bindWallet = async () => {
  // 检查是否已经绑定钱包
  if (Boolean(userInfo.value.walletAddress && userInfo.value.walletAddress.trim())) {
    alert('Wallet is already bound to this account. Wallet binding is permanent and cannot be changed.')
    return
  }

  isBindingWallet.value = true

  try {
    console.log('🔗 开始钱包绑定流程...')

    // 步骤0: 检测钱包连接状态
    console.log('🔍 检测钱包连接状态...')

    // 导入Web3服务
    const { default: web3Service } = await import('../services/web3Service.js')

    // 检查是否已连接钱包
    if (!web3Service.isConnected()) {
      console.log('❌ 钱包未连接，需要先连接钱包')

      // 显示钱包连接模态框
      window.dispatchEvent(new CustomEvent('show-wallet-connect-modal'))

      // 等待钱包连接完成
      const walletConnected = await new Promise((resolve, reject) => {
        const handleWalletConnected = (event) => {
          window.removeEventListener('wallet-connected', handleWalletConnected)
          window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
          resolve(event.detail)
        }

        const handleWalletCancelled = (event) => {
          window.removeEventListener('wallet-connected', handleWalletConnected)
          window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
          reject(new Error('Wallet connection cancelled'))
        }

        window.addEventListener('wallet-connected', handleWalletConnected)
        window.addEventListener('wallet-connect-cancelled', handleWalletCancelled)

        // 设置超时
        setTimeout(() => {
          window.removeEventListener('wallet-connected', handleWalletConnected)
          window.removeEventListener('wallet-connect-cancelled', handleWalletCancelled)
          reject(new Error('Wallet connection timeout'))
        }, 60000) // 1分钟超时
      })

      console.log('✅ 钱包连接成功:', walletConnected)
    } else {
      console.log('✅ 钱包已连接')
    }

    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 步骤1: 启动2FA认证会话
    console.log('📱 启动钱包绑定2FA认证会话...')

    // 设置钱包绑定流程标志
    window.walletBindFlow = true

    const start2faResponse = await ApiClient.post('/api/wallet/bind/start-2fa')

    if (!start2faResponse.data?.success) {
      throw new Error(start2faResponse.data?.message || 'Failed to start 2FA session')
    }

    const availableMethods = start2faResponse.data.data?.availableMethods || []

    // 根据用户的TOTP绑定状态决定验证要求
    let requiredCount = 1 // 默认只需要1种验证方式
    let remainingCount = 1

    // 检查用户是否绑定了TOTP
    if (isTotpEnabled.value) {
      // 如果用户绑定了TOTP，需要完成两种验证方式
      requiredCount = 2
      remainingCount = 2
      console.log('🔐 用户已绑定TOTP，需要完成两种验证方式')
    } else {
      // 如果用户没有绑定TOTP，只需要邮箱验证
      requiredCount = 1
      remainingCount = 1
      console.log('📧 用户未绑定TOTP，只需要邮箱验证')
    }

    console.log('✅ 钱包绑定2FA会话启动成功:', {
      availableMethods,
      requiredCount,
      remainingCount,
      isTotpEnabled: isTotpEnabled.value
    })

    // 步骤2: 显示2FA验证界面
    // 这里需要触发2FA模态框显示
    // 由于2FA模态框在TopNavbar中，我们需要通过事件通信
    window.dispatchEvent(new CustomEvent('show-2fa-modal', {
      detail: {
        availableMethods,
        requiredCount,
        remainingCount,
        verifiedMethods: [],
        forceMethods: false
      }
    }))

    // 监听2FA验证完成事件
    const waitFor2FA = () => {
      return new Promise((resolve, reject) => {
        const handle2FASuccess = (event) => {
          window.removeEventListener('2fa-verify-success', handle2FASuccess)
          window.removeEventListener('2fa-verify-failed', handle2FAFailed)
          resolve(event.detail)
        }

        const handle2FAFailed = (event) => {
          window.removeEventListener('2fa-verify-success', handle2FASuccess)
          window.removeEventListener('2fa-verify-failed', handle2FAFailed)
          reject(new Error(event.detail?.message || '2FA verification failed'))
        }

        window.addEventListener('2fa-verify-success', handle2FASuccess)
        window.addEventListener('2fa-verify-failed', handle2FAFailed)

        // 设置超时
        setTimeout(() => {
          window.removeEventListener('2fa-verify-success', handle2FASuccess)
          window.removeEventListener('2fa-verify-failed', handle2FAFailed)
          reject(new Error('2FA verification timeout'))
        }, 300000) // 5分钟超时
      })
    }

    // 等待2FA验证完成
    const twoFAResult = await waitFor2FA()
    console.log('✅ 2FA验证完成:', twoFAResult)

    // 检查2FA验证是否真的完成
    if (twoFAResult.remainingRequiredCount && twoFAResult.remainingRequiredCount > 0) {
      console.log('❌ 2FA验证未完成，还有剩余验证:', twoFAResult.remainingRequiredCount)
      throw new Error('2FA verification not completed')
    }

    console.log('✅ 2FA验证完全完成，开始钱包绑定流程...')

    try {
      // 步骤3: 获取钱包地址和链ID
      if (!window.ethereum) {
        throw new Error('MetaMask not installed. Please install MetaMask extension.')
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please unlock your wallet.')
      }

      const walletAddress = accounts[0]
      const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' })
      const chainId = parseInt(chainIdHex, 16) // 转换为10进制数字

      console.log('📊 获取钱包信息:', { walletAddress, chainIdHex, chainId })

      // 步骤4: 获取签名挑战
      console.log('🔐 获取签名挑战...')
      const challengeResponse = await ApiClient.post('/api/wallet/bind/challenge', {
        walletAddress,
        chainId
      })

      if (!challengeResponse.data?.success) {
        throw new Error(challengeResponse.data?.message || 'Failed to get signature challenge')
      }

      const challengeData = challengeResponse.data.data
      const challengeMessage = challengeData.challengeMessage
      const challengeId = challengeData.challengeId

      console.log('✅ 获取挑战成功:', { challengeId, message: challengeMessage })

      // 步骤5: 使用钱包签名挑战
      console.log('✍️ 请求钱包签名...')
      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [challengeMessage, walletAddress]
      })

      console.log('✅ 签名完成:', signature)

      // 步骤6: 确认钱包绑定
      console.log('📤 确认钱包绑定...')
      const confirmResponse = await ApiClient.post('/api/wallet/bind/confirm', {
        challengeId,
        signature,
        walletAddress,
        chainId
      })

      if (!confirmResponse.data?.success) {
        throw new Error(confirmResponse.data?.message || 'Failed to confirm wallet binding')
      }

      console.log('🎉 钱包绑定成功!')

      // 重新加载钱包数据以获取最新的钱包地址
      await loadUserWalletData()

      // 清除用户钱包相关的localStorage，但保留钱包连接状态
      localStorage.removeItem('userWalletAddress')
      // 注意：不清除 walletAddress, isWalletConnected, walletNetwork, walletType
      // 这些是钱包连接状态，应该保持到用户主动断开连接

    } catch (error) {
      console.error('❌ 钱包绑定失败:', error)
      throw error // 重新抛出错误，让外层catch处理
    }

    // 清除钱包绑定流程标志
    window.walletBindFlow = false

    // 显示成功消息
    showWalletSuccessMessage.value = true
    if (walletSuccessTimeout) {
      clearTimeout(walletSuccessTimeout)
    }
    walletSuccessTimeout = setTimeout(() => {
      showWalletSuccessMessage.value = false
    }, 5000) // 延长到5秒，让用户有更多时间看到永久绑定的提示

  } catch (error) {
    console.error('❌ 钱包绑定失败:', error)

    // 清除钱包绑定流程标志
    window.walletBindFlow = false

    // 处理不同类型的错误
    let errorMessage = 'Wallet binding failed'

    if (error.message.includes('MetaMask not installed')) {
      errorMessage = 'MetaMask not detected. Please install MetaMask extension'
    } else if (error.message.includes('No accounts found')) {
      errorMessage = 'No accounts found. Please unlock your wallet and try again'
    } else if (error.message.includes('Wallet connection cancelled')) {
      errorMessage = 'Wallet connection was cancelled. Please try again'
    } else if (error.message.includes('Wallet connection timeout')) {
      errorMessage = 'Wallet connection timeout. Please try again'
    } else if (error.message.includes('2FA verification')) {
      errorMessage = error.message
    } else if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 400:
          errorMessage = data?.message || 'Invalid request data'
          break
        case 401:
          errorMessage = 'You are not authorized to perform this action'
          break
        case 409:
          errorMessage = 'Wallet is already bound to another account'
          break
        case 422:
          errorMessage = 'Invalid signature or challenge expired'
          break
        case 500:
          errorMessage = 'Server error. Please try again later'
          break
        default:
          errorMessage = data?.message || 'Failed to bind wallet'
      }
    } else if (error.request) {
      errorMessage = 'Network error. Please check your connection and try again'
    } else {
      errorMessage = error.message || 'An unexpected error occurred'
    }

    alert(errorMessage)
  } finally {
    isBindingWallet.value = false
  }
}

// 验证密码表单
const validatePasswordForm = () => {
  // 清除之前的错误
  passwordErrors.value = {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  }

  let isValid = true

  // 验证当前密码
  if (!passwordForm.value.oldPassword.trim()) {
    passwordErrors.value.oldPassword = t('accountSettings.password.currentPasswordRequired')
    isValid = false
  }

  // 验证新密码
  if (!passwordForm.value.newPassword.trim()) {
    passwordErrors.value.newPassword = t('accountSettings.password.newPasswordRequired')
    isValid = false
  } else if (passwordForm.value.newPassword.length < 8) {
    passwordErrors.value.newPassword = t('auth.passwordLengthError')
    isValid = false
  }

  // 验证确认密码
  if (!passwordForm.value.confirmPassword.trim()) {
    passwordErrors.value.confirmPassword = t('accountSettings.password.confirmPasswordRequired')
    isValid = false
  } else if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    passwordErrors.value.confirmPassword = t('accountSettings.password.passwordsDoNotMatch')
    isValid = false
  }

  return isValid
}



// 更改密码
const changePassword = async () => {
  // 验证表单
  if (!validatePasswordForm()) {
    return
  }

  isSaving.value = true

  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 发送更改密码请求
    const response = await ApiClient.post('/api/user/change-password', {
      oldPassword: passwordForm.value.oldPassword,
      newPassword: passwordForm.value.newPassword
    })

    // 处理成功响应
    if (response.data && response.data.success) {
      // 密码更改成功
      showPasswordSuccessMessage.value = true

      // 清除表单
      passwordForm.value = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      }

      // 清除错误
      passwordErrors.value = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      }

      // 3秒后隐藏成功消息
      if (passwordSuccessTimeout) {
        clearTimeout(passwordSuccessTimeout)
      }
      passwordSuccessTimeout = setTimeout(() => {
        showPasswordSuccessMessage.value = false
      }, 3000)

      console.log('密码更改成功！')
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || 'Failed to change password'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('密码更改失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      // 服务器响应了错误状态码
      const { status, data } = error.response

      switch (status) {
        case 400:
          // 处理验证错误
          if (data && data.errors) {
            // 如果有具体的字段错误，显示在对应字段
            if (data.errors.oldPassword) {
              passwordErrors.value.oldPassword = data.errors.oldPassword
            }
            if (data.errors.newPassword) {
              passwordErrors.value.newPassword = data.errors.newPassword
            }
          } else {
            alert(data?.message || 'Invalid request data')
          }
          break
        case 401:
          alert('Current password is incorrect')
          break
        case 403:
          alert('You are not authorized to perform this action')
          break
        case 500:
          alert('Server error. Please try again later')
          break
        default:
          alert(data?.message || 'Failed to change password')
      }
    } else if (error.request) {
      // 网络错误
      alert('Network error. Please check your connection and try again')
    } else {
      // 其他错误
      alert('An unexpected error occurred. Please try again')
    }
  } finally {
    isSaving.value = false
  }
}

// 密码显示/隐藏切换方法
const toggleCurrentPassword = () => {
  showCurrentPassword.value = !showCurrentPassword.value
}

const toggleNewPassword = () => {
  showNewPassword.value = !showNewPassword.value
}

const toggleConfirmPassword = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

// 导航处理方法
const handleAccountSettings = () => {
  // 已经在Account Settings页面，无需操作
}

const handleTransaction = () => {
  router.push('/dashboard')
}

const handleKYCVerification = () => {
  router.push('/kyc-verification')
}

// 监听路由变化，当从KYC验证页面返回时刷新状态
const handleRouteChange = () => {
  // 如果当前在Account Settings页面，刷新KYC状态
  if (router.currentRoute.value.path === '/account-settings') {
    checkKYCStatus()
  }
}

const handleUserName = () => {
  // 处理用户名点击事件
}

const handleLogout = () => {
  // TopNavbar已经处理了登出逻辑，这里只需要处理UI更新
  console.log('🚪 处理登出后的UI更新...')
  
  // 清空钱包地址
  userInfo.value.walletAddress = ''
  
  // 滚动到页面顶部并跳转到首页
  window.scrollTo(0, 0)
  router.push('/home')
}

// 开始编辑名称
const startNameEdit = (event) => {
  // 防止事件冒泡，避免触发handleClickOutside
  if (event) {
    event.stopPropagation()
  }

  if (!isEditingName.value) {
    // 保存原始昵称值，以便取消时恢复
    originalUsername = userInfo.value.username
    isEditingName.value = true

    // 重置保存状态，允许再次编辑
    hasNameBeenSaved.value = false

    // 聚焦输入框并选中所有文本
    setTimeout(() => {
      nameInput.value.focus()
      if (userInfo.value.username) {
        nameInput.value.select()
      }
    }, 0)
  }
}

// 保存名称编辑
const saveNameEdit = async (event) => {
  // 防止事件冒泡，避免触发handleClickOutside
  if (event) {
    event.stopPropagation()
  }

  // 验证昵称
  if (!userInfo.value.username.trim()) {
    alert('请输入昵称')
    return
  }

  if (userInfo.value.username.length > 12) {
    alert('昵称不能超过12个字符')
    return
  }

  isEditingName.value = false

  try {
    // 调用API保存昵称
    const { default: ApiClient } = await import('../utils/ApiClient')
    
    const requestData = {
      nickname: userInfo.value.username.trim()
    }
    
    console.log('📤 发送昵称修改请求:', requestData)
    console.log('📤 请求URL: PUT /api/user/info')
    console.log('📤 请求头信息:', {
      'Content-Type': 'application/json',
      'Authorization': localStorage.getItem('authToken') ? 'Bearer ' + localStorage.getItem('authToken') : 'No token'
    })
    
    const response = await ApiClient.put('/api/user/info', requestData)
    
    console.log('📥 收到昵称修改响应:', response)
    console.log('📥 响应状态码:', response.status)
    console.log('📥 响应数据:', response.data)
    console.log('📥 完整响应对象:', JSON.stringify(response, null, 2))
    
    // 检查响应是否真的表示成功
    console.log('🔍 响应成功检查:', {
      hasData: !!response.data,
      hasSuccess: response.data && response.data.success,
      hasCode: response.data && response.data.code,
      codeValue: response.data && response.data.code,
      statusCode: response.status
    })

    // 检查响应是否成功
    if (response.data && response.data.success) {
      // 保存成功
      console.log('✅ 昵称保存成功:', userInfo.value.username)
      
      // 标记昵称已保存
      hasNameBeenSaved.value = true

      // 保存到本地存储
      localStorage.setItem('userNickname', userInfo.value.username)

      // 重新获取用户数据以确保数据同步
      try {
        console.log('🔄 重新获取用户数据以确保同步...')
        await loadUserData()
        console.log('✅ 用户数据重新加载完成')
      } catch (error) {
        console.error('❌ 重新加载用户数据失败:', error)
      }

      // 显示保存成功消息
      showSavedMessage.value = true

      // 清除之前的定时器（如果存在）
      if (savedMessageTimeout) {
        clearTimeout(savedMessageTimeout)
      }

      // 1.5秒后隐藏成功消息
      savedMessageTimeout = setTimeout(() => {
        showSavedMessage.value = false
      }, 1500)
    } else if (response.data && response.data.code === 0) {
      // 如果响应格式是 { code: 0, data: {...} } 格式
      console.log('✅ 昵称保存成功 (code=0):', userInfo.value.username)
      
      // 标记昵称已保存
      hasNameBeenSaved.value = true

      // 保存到本地存储
      localStorage.setItem('userNickname', userInfo.value.username)

      // 重新获取用户数据以确保数据同步
      try {
        console.log('🔄 重新获取用户数据以确保同步...')
        await loadUserData()
        console.log('✅ 用户数据重新加载完成')
      } catch (error) {
        console.error('❌ 重新加载用户数据失败:', error)
      }

      // 显示保存成功消息
      showSavedMessage.value = true

      // 清除之前的定时器（如果存在）
      if (savedMessageTimeout) {
        clearTimeout(savedMessageTimeout)
      }

      // 1.5秒后隐藏成功消息
      savedMessageTimeout = setTimeout(() => {
        showSavedMessage.value = false
      }, 1500)
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || response.message || '保存昵称失败'
      console.error('❌ 保存昵称失败:', errorMessage)
      alert(errorMessage)
      
      // 恢复原始昵称
      userInfo.value.username = originalUsername
    }
  } catch (error) {
    console.error('❌ 保存昵称失败:', error)
    
    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response
      
      switch (status) {
        case 400:
          alert(data?.message || '昵称格式错误')
          break
        case 401:
          alert('您没有权限修改昵称')
          break
        case 409:
          alert('昵称已被使用，请选择其他昵称')
          break
        case 500:
          alert('服务器错误，请稍后重试')
          break
        default:
          alert(data?.message || '保存昵称失败')
      }
    } else if (error.request) {
      alert('网络错误，请检查连接后重试')
    } else {
      alert('保存昵称时发生未知错误')
    }
    
    // 恢复原始昵称
    userInfo.value.username = originalUsername
  }
}

// 取消名称编辑（如果需要）
const cancelNameEdit = () => {
  isEditingName.value = false
  userInfo.value.username = originalUsername
}

// 保存推荐人
const saveReferrer = async () => {
  try {
    // 验证推荐人代码
    if (!userInfo.value.referrer.trim()) {
      alert('请输入推荐人代码')
      return
    }

    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用绑定邀请人接口
    const response = await ApiClient.post('/api/invite/bind', {
      inviteCode: userInfo.value.referrer.trim()
    })

    if (response.data && response.data.success) {
      // 绑定成功
      console.log('✅ 推荐人绑定成功:', userInfo.value.referrer)

      // 设置已绑定状态
      hasReferrerBeenBound.value = true

      // 不在本地保存推荐人信息，依赖后端实时返回

      // 显示保存成功消息
      showReferrerSavedMessage.value = true

      // 清除之前的定时器（如果存在）
      if (referrerSavedMessageTimeout) {
        clearTimeout(referrerSavedMessageTimeout)
      }

      // 1.5秒后隐藏成功消息
      referrerSavedMessageTimeout = setTimeout(() => {
        showReferrerSavedMessage.value = false
      }, 1500)

    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || '绑定推荐人失败'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('❌ 绑定推荐人失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 400:
          alert(data?.message || '推荐人代码格式错误')
          break
        case 404:
          alert('推荐人代码不存在')
          break
        case 409:
          alert('您已经绑定过推荐人，无法重复绑定')
          break
        case 422:
          alert('推荐人代码无效')
          break
        case 500:
          alert('服务器错误，请稍后重试')
          break
        default:
          alert(data?.message || '绑定推荐人失败')
      }
    } else if (error.request) {
      alert('网络错误，请检查连接后重试')
    } else {
      alert('绑定推荐人时发生未知错误')
    }
  }
}

// 验证TOTP表单
const validateTotpForm = () => {
  // 清除之前的错误
  totpErrors.value = {
    verificationCode: ''
  }

  let isValid = true

  // 验证验证码
  if (!totpForm.value.verificationCode.trim()) {
    totpErrors.value.verificationCode = 'Verification code is required'
    isValid = false
  } else if (!/^\d{6}$/.test(totpForm.value.verificationCode)) {
    totpErrors.value.verificationCode = 'Please enter a valid 6-digit code'
    isValid = false
  }

  return isValid
}

// 启用TOTP
const enableTOTP = async () => {
  // 验证表单
  if (!validateTotpForm()) {
    return
  }

  isTotpLoading.value = true

  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 发送启用TOTP请求
    const response = await ApiClient.post('/api/user/enable-totp', {
      verificationCode: totpForm.value.verificationCode
    })

    // 处理成功响应
    if (response.data && response.data.success) {
      // TOTP启用成功
      isTotpEnabled.value = true
      totpQrCode.value = '' // 隐藏二维码

      // 清除表单
      totpForm.value.verificationCode = ''

      // 显示成功消息
      totpSuccessMessage.value = $t('accountSettings.totp.totpEnabledSuccessfully')
      showTotpSuccessMessage.value = true

      // 3秒后隐藏成功消息
      if (totpSuccessTimeout) {
        clearTimeout(totpSuccessTimeout)
      }
      totpSuccessTimeout = setTimeout(() => {
        showTotpSuccessMessage.value = false
      }, 3000)

      console.log('TOTP启用成功！')
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || 'Failed to enable TOTP'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('TOTP启用失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 400:
          if (data && data.errors) {
            if (data.errors.verificationCode) {
              totpErrors.value.verificationCode = data.errors.verificationCode
            }
          } else {
            alert(data?.message || 'Invalid request data')
          }
          break
        case 401:
          totpErrors.value.verificationCode = 'Invalid verification code'
          break
        case 500:
          alert('Server error. Please try again later')
          break
        default:
          alert(data?.message || $t('accountSettings.totp.unexpectedError'))
      }
    } else if (error.request) {
      alert('Network error. Please check your connection and try again')
    } else {
      alert('An unexpected error occurred. Please try again')
    }
  } finally {
    isTotpLoading.value = false
  }
}

// 禁用TOTP
const disableTOTP = async () => {
  isTotpLoading.value = true

  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 发送禁用TOTP请求
    const response = await ApiClient.post('/api/user/disable-totp')

    // 处理成功响应
    if (response.data && response.data.success) {
      // TOTP禁用成功
      isTotpEnabled.value = false
      totpQrCode.value = '' // 隐藏二维码

      // 显示成功消息
      totpSuccessMessage.value = $t('accountSettings.totp.totpDisabledSuccessfully')
      showTotpSuccessMessage.value = true

      // 3秒后隐藏成功消息
      if (totpSuccessTimeout) {
        clearTimeout(totpSuccessTimeout)
      }
      totpSuccessTimeout = setTimeout(() => {
        showTotpSuccessMessage.value = false
      }, 3000)

      console.log('TOTP禁用成功！')
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || 'Failed to disable TOTP'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('TOTP禁用失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 401:
          alert('You are not authorized to perform this action')
          break
        case 500:
          alert('Server error. Please try again later')
          break
        default:
          alert(data?.message || $t('accountSettings.totp.unexpectedError'))
      }
    } else if (error.request) {
      alert('Network error. Please check your connection and try again')
    } else {
      alert('An unexpected error occurred. Please try again')
    }
  } finally {
    isTotpLoading.value = false
  }
}

// 获取TOTP二维码
const getTotpQrCode = async () => {
  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用TOTP设置接口
    const response = await ApiClient.post('/api/auth/2fa/totp/setup')

    if (response.data && response.data.success && response.data.data) {
      // 从响应中获取二维码图片和密钥
      const setupData = response.data.data
      if (setupData.qrCodeImage) {
        totpQrCode.value = setupData.qrCodeImage
        console.log('TOTP二维码生成成功！')
      } else {
        console.warn('TOTP设置成功但未返回二维码图片')
        totpQrCode.value = ''
      }

      // 获取TOTP密钥
      if (setupData.secretKey) {
        totpSecretKey.value = setupData.secretKey
        console.log('TOTP密钥获取成功！')
      } else {
        console.warn('TOTP设置成功但未返回密钥')
        totpSecretKey.value = ''
      }
    } else {
      console.error('TOTP设置失败:', response.data?.message || '未知错误')
      totpQrCode.value = ''
      totpSecretKey.value = ''
    }

  } catch (error) {
    console.error('获取TOTP二维码失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 409:
          alert($t('accountSettings.totp.totpAlreadyEnabled2'))
          break
        case 500:
          alert($t('accountSettings.totp.serverError'))
          break
        default:
          alert(data?.message || $t('accountSettings.totp.unexpectedError'))
      }
    } else if (error.request) {
      alert($t('accountSettings.totp.networkError'))
    } else {
      alert($t('accountSettings.totp.unexpectedError'))
    }

    // 如果获取失败，保持二维码隐藏状态
    totpQrCode.value = ''
  }
}

// 检查KYC状态
const checkKYCStatus = async () => {
  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用KYC状态接口
    const response = await ApiClient.get('/api/kyc/status')

    if (response.data && response.data.success) {
      const statusValue = response.data.data?.statusValue
      console.log('KYC状态:', statusValue)

      // 根据后端返回的状态值设置显示状态
      switch (statusValue) {
        case 'APPROVED':
          kycStatus.value = 'APPROVED'
          kycStatusText.value = $t('accountSettings.account.kycStatus.approved')
          kycStatusIcon.value = new URL('../assets/images/yirenzheng.png', import.meta.url).href
          break
        case 'PENDING':
          kycStatus.value = 'PENDING'
          kycStatusText.value = $t('accountSettings.account.kycStatus.pending')
          kycStatusIcon.value = new URL('../assets/images/shenhezhong.png', import.meta.url).href
          break
        case 'REJECTED':
        case 'REVOKED':
        default:
          kycStatus.value = 'UNVERIFIED'
          kycStatusText.value = $t('accountSettings.account.kycStatus.unverified')
          kycStatusIcon.value = new URL('../assets/images/Group 77.png', import.meta.url).href
          break
      }
    } else {
      // 如果接口调用失败，显示未认证
      kycStatus.value = 'UNVERIFIED'
      kycStatusText.value = $t('accountSettings.account.kycStatus.unverified')
      kycStatusIcon.value = new URL('../assets/images/Group 77.png', import.meta.url).href
    }

    console.log('KYC状态检查完成！', kycStatus.value)

  } catch (error) {
    console.error('检查KYC状态失败:', error)
    // 如果检查失败，显示未认证
    kycStatus.value = 'UNVERIFIED'
    kycStatusText.value = $t('accountSettings.account.kycStatus.unverified')
    kycStatusIcon.value = new URL('../assets/images/Group 77.png', import.meta.url).href
  }
}

// 检查TOTP状态
const checkTotpStatus = async () => {
  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用TOTP状态接口
    const response = await ApiClient.get('/api/auth/2fa/totp/status')

    if (response.data && response.data.success) {
      // 根据后端返回的数据判断TOTP是否已启用
      isTotpEnabled.value = response.data.data && response.data.data.enabled === true

      // 如果TOTP未启用，不需要获取二维码
      if (!isTotpEnabled.value) {
        totpQrCode.value = ''
      }
    } else {
      // 如果接口调用失败，默认TOTP未启用
      isTotpEnabled.value = false
    }

    console.log('TOTP状态检查完成！', isTotpEnabled.value)

  } catch (error) {
    console.error('检查TOTP状态失败:', error)
    // 如果检查失败，默认TOTP未启用
    isTotpEnabled.value = false
  }
}

// 添加TOTP应用
const addTotpApp = async () => {
  try {
    // 展开TOTP设置界面
    isTotpExpanded.value = true

    // 获取TOTP二维码
    await getTotpQrCode()

  } catch (error) {
    console.error('添加TOTP应用失败:', error)
    alert($t('accountSettings.totp.unexpectedError'))
  }
}

// 保存TOTP设置
const saveTotp = async () => {
  // 验证表单
  if (!validateTotpForm()) {
    return
  }

  isTotpLoading.value = true

  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用TOTP验证接口
    const response = await ApiClient.post('/api/auth/2fa/totp/verify', {
      code: totpForm.value.verificationCode
    })

    if (response.data && response.data.success) {
      // TOTP验证成功，启用TOTP
      isTotpEnabled.value = true
      isTotpExpanded.value = false // 收起展开界面
      totpQrCode.value = '' // 隐藏二维码

      // 清除表单和错误
      totpForm.value.verificationCode = ''
      totpErrors.value.verificationCode = ''

      // 显示成功消息
      totpSuccessMessage.value = $t('accountSettings.totp.totpEnabledSuccessfully')
      showTotpSuccessMessage.value = true

      // 3秒后隐藏成功消息
      if (totpSuccessTimeout) {
        clearTimeout(totpSuccessTimeout)
      }
      totpSuccessTimeout = setTimeout(() => {
        showTotpSuccessMessage.value = false
      }, 3000)

      console.log('TOTP启用成功！')
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || 'Failed to enable TOTP'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('TOTP启用失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 400:
          totpErrors.value.verificationCode = $t('accountSettings.totp.invalidCode')
          break
        case 404:
          alert($t('accountSettings.totp.totpNotFound'))
          break
        case 409:
          alert($t('accountSettings.totp.totpAlreadyEnabled'))
          break
        case 500:
          alert($t('accountSettings.totp.serverError'))
          break
        default:
          alert(data?.message || $t('accountSettings.totp.unexpectedError'))
      }
    } else if (error.request) {
      alert($t('accountSettings.totp.networkError'))
    } else {
      alert($t('accountSettings.totp.unexpectedError'))
    }
  } finally {
    isTotpLoading.value = false
  }
}

// 复制TOTP密钥
const copyTotpSecret = async () => {
  if (!totpSecretKey.value) {
    return
  }

  try {
    await navigator.clipboard.writeText(totpSecretKey.value)
    console.log('TOTP密钥已复制到剪贴板')
    // 可以添加一个临时的成功提示
    alert($t('accountSettings.totp.totpSecretCopied'))
  } catch (error) {
    console.error('复制失败:', error)
    alert($t('accountSettings.totp.failedToCopy'))
  }
}

// 取消TOTP设置
const cancelTotp = () => {
  isTotpExpanded.value = false
  totpQrCode.value = ''
  totpSecretKey.value = ''
  totpForm.value.verificationCode = ''
  totpErrors.value.verificationCode = ''
}

// 移除TOTP应用
const removeTotpApp = async () => {
  isTotpLoading.value = true

  try {
    // 导入API客户端
    const { default: ApiClient } = await import('../utils/ApiClient')

    // 调用TOTP解绑接口
    const response = await ApiClient.delete('/api/auth/2fa/totp/unbind')

    if (response.data && response.data.success) {
      // TOTP解绑成功
      isTotpEnabled.value = false
      isTotpExpanded.value = false // 收起展开界面
      totpQrCode.value = '' // 隐藏二维码

      // 清除表单
      totpForm.value.verificationCode = ''
      totpErrors.value.verificationCode = ''

      // 显示成功消息
      totpSuccessMessage.value = $t('accountSettings.totp.totpRemovedSuccessfully')
      showTotpSuccessMessage.value = true

      // 3秒后隐藏成功消息
      if (totpSuccessTimeout) {
        clearTimeout(totpSuccessTimeout)
      }
      totpSuccessTimeout = setTimeout(() => {
        showTotpSuccessMessage.value = false
      }, 3000)

      console.log('TOTP解绑成功！')
    } else {
      // 处理业务逻辑错误
      const errorMessage = response.data?.message || 'Failed to remove TOTP'
      alert(errorMessage)
    }

  } catch (error) {
    console.error('TOTP解绑失败:', error)

    // 处理不同类型的错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 404:
          alert($t('accountSettings.totp.totpNotConfigured'))
          break
        case 500:
          alert($t('accountSettings.totp.serverError'))
          break
        default:
          alert(data?.message || $t('accountSettings.totp.unexpectedError'))
      }
    } else if (error.request) {
      alert($t('accountSettings.totp.networkError'))
    } else {
      alert($t('accountSettings.totp.unexpectedError'))
    }
  } finally {
    isTotpLoading.value = false
  }
}

// 处理键盘事件
const handleKeyDown = (event) => {
  // 确保删除键（Backspace和Delete）正常工作
  if (event.key === 'Backspace' || event.key === 'Delete') {
    // 允许默认的删除行为
    return true
  }

  // 确保Ctrl+A（全选）正常工作
  if (event.ctrlKey && event.key === 'a') {
    // 允许默认的全选行为
    return true
  }

  // 确保Ctrl+X（剪切）正常工作
  if (event.ctrlKey && event.key === 'x') {
    return true
  }

  // 确保Ctrl+C（复制）正常工作
  if (event.ctrlKey && event.key === 'c') {
    return true
  }

  // 确保Ctrl+V（粘贴）正常工作
  if (event.ctrlKey && event.key === 'v') {
    return true
  }

  // 确保Enter键正常工作
  if (event.key === 'Enter') {
    saveNameEdit(event)
    return false // 阻止默认行为，因为我们自己处理保存
  }

  // 确保Escape键正常工作
  if (event.key === 'Escape') {
    cancelNameEdit()
    return false
  }
}

// 处理点击外部区域
const handleClickOutside = (event) => {
  // 如果正在编辑名称，且点击的不是名称输入框或其子元素
  if (isEditingName.value && nameInput.value && !nameInput.value.contains(event.target)) {
    // 如果用户没有输入任何内容，恢复到原始状态
    if (!userInfo.value.username.trim()) {
      userInfo.value.username = originalUsername
    }

    // 取消编辑状态
    isEditingName.value = false
    showSavedMessage.value = false
  }
}

// 初始化接口请求
const initializeApiCalls = async () => {
  // 加载用户数据
  await loadUserData()

  // 设置默认KYC图标
  kycStatusIcon.value = new URL('../assets/images/Group 77.png', import.meta.url).href

  // 检查KYC状态
  await checkKYCStatus()

  // 检查TOTP状态
  await checkTotpStatus()
}

// 初始化监听器
const initializeListeners = () => {
  // 添加点击事件监听器
  document.addEventListener('click', handleClickOutside)

  // 监听路由变化
  router.afterEach(handleRouteChange)
}

// 初始化语言设置
const initializeLanguage = () => {
  const savedLocale = localStorage.getItem('locale') || 'en'
  const { locale } = useI18n()
  locale.value = savedLocale

  // 设置文档语言和方向
  document.documentElement.lang = savedLocale
  if (savedLocale === 'ar') {
    document.documentElement.dir = 'rtl'
  } else {
    document.documentElement.dir = 'ltr'
  }
}


// 组件卸载时移除事件监听器
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)

  // 清除任何可能存在的定时器
  if (savedMessageTimeout) {
    clearTimeout(savedMessageTimeout)
  }
  if (referrerSavedMessageTimeout) {
    clearTimeout(referrerSavedMessageTimeout)
  }
  if (passwordSuccessTimeout) {
    clearTimeout(passwordSuccessTimeout)
  }
  if (walletSuccessTimeout) {
    clearTimeout(walletSuccessTimeout)
  }
  if (totpSuccessTimeout) {
    clearTimeout(totpSuccessTimeout)
  }
})
</script>

<style scoped>
.account-settings-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0A0A0A;
  width: 100%;
}

/* 主要内容区域 - 使用flex布局，占据剩余空间 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 160px 0 140px 0;
  /* 进一步增加顶部内边距，将内容向下移动 */
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* TOTP标签页时调整顶部间距 */
.main-content.totp-active {
  padding-top: 80px !important;
}

/* 页面标题 */
.page-header {
  display: flex;
  justify-content: center;
  margin-bottom: 32px;
  width: 100%;
}

.page-title {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 30px;
  background: linear-gradient(90deg, rgba(255, 215, 0, 0.8) 0%, rgba(0, 191, 255, 0.8) 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  text-align: center;
}

/* 导航标签 */
.nav-tabs {
  display: flex;
  justify-content: center;
  gap: 47px;
  margin-bottom: 32px;
  padding: 6px 0;
  width: 100%;
}

.tab {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 10px 16px;
  border-radius: 999px;
  position: relative;
}

.tab.active {
  color: #FFED8A;
}

.tab.active::after {
  content: '';
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 4px;
  height: 2px;
  background-color: #FFD700;
  border-radius: 1px;
}

.tab:hover:not(.active) {
  color: #FFFFFF;
}

/* 标签内容样式 */
.tab-content {
  width: 100%;
  min-height: 400px;
  /* 确保所有标签页内容有相同的最小高度 */
  animation: fadeIn 0.3s ease;
  display: flex;
  flex-direction: column;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 验证码容器样式 */
.verification-container {
  display: flex;
  gap: 12px;
  align-items: stretch;
}

.verification-input {
  flex: 1;
  min-width: 0;
}

.verification-button {
  width: 204px;
  height: 50px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  color: #000000;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.verification-button:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.6);
}

/* 设置卡片 */
.settings-card {
  width: 768px;
  height: 650px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  backdrop-filter: blur(100px);
  display: flex;
  flex-direction: column;
}

/* TOTP标签页时隐藏背景卡片 */
.settings-card.totp-active {
  background: transparent;
  border: none;
  backdrop-filter: none;
}

.card-content {
  flex: 1;
  padding: 40px 40px 100px 40px;
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
}

/* 表单部分 */
.form-section {
  margin-bottom: 16px;
  width: 100%;
  box-sizing: border-box;
  flex: 1;
  /* 让表单部分占据剩余空间 */
}

.form-row {
  margin-bottom: 24px;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  gap: 20px;
}

.form-group {
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
}

.label-container {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}



.form-label {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.refresh-button {
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.6);
  transition: all 0.3s ease;
  margin-left: 8px;
}

.refresh-button:hover:not(:disabled) {
  color: #FFD700;
  background: rgba(255, 215, 0, 0.1);
}

.refresh-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.refresh-button svg {
  width: 16px;
  height: 16px;
}

.refresh-button:disabled svg {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.input-container {
  width: 100%;
  position: relative;
}

.name-input-container {
  display: flex;
  align-items: center;
  position: relative;
}

.referrer-input-container {
  display: flex;
  align-items: center;
  position: relative;
}

.action-container {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
}

.edit-button {
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  margin: 0;
  min-width: 20px;
  height: 20px;
  transition: all 0.3s ease;
}

.edit-button:hover .save-text {
  opacity: 0.8;
}

.edit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.edit-button:disabled .save-text {
  color: rgba(255, 237, 138, 0.5);
}

.edit-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.save-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #FFED8A;
  white-space: nowrap;
}

.saved-message {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #4CEFA8;
  white-space: nowrap;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.form-input {
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

/* 为密码输入框添加右侧内边距，为显示/隐藏按钮留出空间 */
.password-input-container .form-input {
  padding-right: 44px;
}

.form-input:focus {
  border-color: #FFD700;
  box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.1);
  background: rgba(255, 255, 255, 0.15);
}

.form-input:hover {
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.12);
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
}

.form-input[readonly] {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
}

/* 特别为name输入框设置样式，移除禁用标识符 */
.name-input-container .form-input[readonly] {
  cursor: text;
}

.form-input[readonly]:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.05);
}

/* 已绑定的推荐人输入框样式 */
.form-input.bound {
  background: rgba(76, 239, 168, 0.1);
  border-color: rgba(76, 239, 168, 0.3);
  color: rgba(76, 239, 168, 0.8);
  cursor: not-allowed;
}

.form-input.bound:hover {
  background: rgba(76, 239, 168, 0.1);
  border-color: rgba(76, 239, 168, 0.3);
}

/* 已绑定状态文字样式 */
.bound-status {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #4CEFA8;
  white-space: nowrap;
  animation: fadeIn 0.3s ease;
}

/* 错误输入框样式 */
.form-input.error {
  border-color: #FF6B6B;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

.form-input.error:focus {
  border-color: #FF6B6B;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.2);
}

/* 错误消息样式 */
.error-message {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #FF6B6B;
  margin-top: 4px;
  margin-left: 4px;
  animation: fadeIn 0.3s ease;
}


/* 成功消息样式 */
.success-message {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #4CEFA8;
  text-align: center;
  padding: 12px 16px;
  background: rgba(76, 239, 168, 0.1);
  border: 1px solid rgba(76, 239, 168, 0.3);
  border-radius: 8px;
  margin-top: 16px;
  animation: fadeIn 0.3s ease;
}

/* TOTP容器样式 */
.totp-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

/* TOTP应用卡片样式 */
.totp-app-card {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  padding: 16px;
  width: 100%;
  box-sizing: border-box;
}

.totp-app-card.expanded {
  padding: 24px;
  min-height: 120px;
}

.totp-app-content {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
}

.totp-app-info {
  flex: 1;
  min-width: 0;
}

.totp-app-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #FFFFFF;
  margin: 0;
  line-height: 1.4;
}

.totp-add-button {
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 999px;
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #000000;
  flex-shrink: 0;
  min-width: 60px;
}

.totp-add-button:hover {
  transform: translateY(-2px);
}

.totp-add-button:active {
  transform: translateY(0);
}

.totp-add-button .button-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #000000;
}

.totp-remove-button {
  background: linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%);
  border: none;
  border-radius: 999px;
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
  flex-shrink: 0;
  min-width: 60px;
}

.totp-remove-button:hover {
  transform: translateY(-2px);
}

.totp-remove-button:active {
  transform: translateY(0);
}

.totp-remove-button .button-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
}

/* 展开后的内容样式 */
.totp-expanded-content {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  animation: fadeIn 0.3s ease;
}

/* 说明文字样式 */
.totp-instructions {
  margin-bottom: 16px;
}

.instruction-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.4;
  margin: 0 0 8px 0;
}

/* 二维码区域样式 */
.qr-code-section {
  margin-bottom: 16px;
}

.qr-code-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
  margin: 0 0 12px 0;
}

.qr-code-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.qr-code-image {
  width: 200px;
  height: 200px;
  object-fit: contain;
  border-radius: 8px;
  background: #FFFFFF;
  padding: 8px;
}

.qr-code-placeholder {
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  text-align: center;
}

.manual-config-link {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: #4CEFA8;
  text-decoration: none;
  display: block;
  text-align: center;
  transition: color 0.3s ease;
}

/* TOTP密钥容器样式 */
.totp-secret-container {
  margin-top: 16px;
  width: 100%;
}

.totp-secret-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
  margin: 0 0 8px 0;
  display: block;
}

.totp-secret-input-container {
  display: flex;
  gap: 12px;
  align-items: stretch;
  width: 100%;
}

.totp-secret-input {
  flex: 1;
  min-width: 0;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  padding: 10px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.4;
  color: #FFFFFF;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.totp-secret-input:focus {
  border-color: #FFD700;
  box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.1);
  background: rgba(255, 255, 255, 0.15);
}

.totp-secret-input:hover {
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.12);
}

.totp-secret-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
}

.totp-secret-input[readonly] {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  cursor: text;
}

.copy-secret-button {
  width: 80px;
  height: 44px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #000000;
  flex-shrink: 0;
}

.copy-secret-button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.copy-secret-button:active:not(:disabled) {
  transform: translateY(0);
}

.copy-secret-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.copy-secret-button .copy-text {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #000000;
}

/* 验证区域样式 */
.verification-section {
  margin-bottom: 16px;
}

.verification-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FFFFFF;
  margin: 0 0 12px 0;
}

.verification-input-container {
  width: 100%;
}

.verification-input {
  width: 100%;
  height: 44px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  padding: 10px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.4;
  color: #FFFFFF;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.verification-input:focus {
  border-color: #FFD700;
  box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.1);
  background: rgba(255, 255, 255, 0.15);
}

.verification-input:hover {
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.12);
}

.verification-input::placeholder {
  color: rgba(255, 255, 255, 0.2);
}

.verification-input.error {
  border-color: #FF6B6B;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

/* 操作按钮样式 */
.totp-action-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.save-totp-button {
  width: 100px;
  height: 40px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #000000;
}

.save-totp-button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.save-totp-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.cancel-totp-button {
  width: 100px;
  height: 40px;
  background: transparent;
  border: 1px solid #FF6B35;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #FF6B35;
}

.cancel-totp-button:hover {
  background: rgba(255, 107, 53, 0.1);
  transform: translateY(-2px);
}

.cancel-totp-button:active {
  transform: translateY(0);
}

/* 二维码容器样式 */
.qr-code-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  width: 100%;
  box-sizing: border-box;
}

.qr-code-image {
  width: 200px;
  height: 200px;
  object-fit: contain;
  border-radius: 8px;
  background: #FFFFFF;
  padding: 8px;
}

.qr-code-instruction {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  margin: 0;
}

/* 验证区域样式 */
.verification-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

/* TOTP操作按钮样式 */
.totp-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
}

.enable-totp-button {
  width: 200px;
  height: 48px;
  background: linear-gradient(90deg, #4CEFA8 0%, #00D4FF 100%);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #000000;
}

.enable-totp-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 4px 20px 0px rgba(76, 239, 168, 0.4);
}

.enable-totp-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.disable-totp-button {
  width: 200px;
  height: 48px;
  background: linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #FFFFFF;
}

.disable-totp-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 4px 20px 0px rgba(255, 107, 107, 0.4);
}

.disable-totp-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* TOTP状态指示器样式 */
.totp-status {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
}

.status-indicator.enabled {
  background: rgba(76, 239, 168, 0.1);
  border: 1px solid rgba(76, 239, 168, 0.3);
  color: #4CEFA8;
}

.status-indicator.enabled::before {
  content: '';
  width: 8px;
  height: 8px;
  background: #4CEFA8;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }

  100% {
    opacity: 1;
  }
}

/* 密码显示/隐藏按钮样式 */
.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: opacity 0.3s ease;
}

.toggle-password:hover {
  opacity: 0.8;
}

.toggle-password img {
  width: 100%;
  height: 100%;
  filter: brightness(0) invert(1);
  opacity: 0.7;
}

.toggle-password:hover img {
  opacity: 1;
}

/* 钱包信息说明样式 */
.wallet-info {
  padding: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  margin-bottom: 16px;
}

.info-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
  margin: 0 0 8px 0;
}

.info-text:last-child {
  margin-bottom: 0;
}

/* 推荐人信息样式 */
.referrer-info {
  margin-top: 8px;
  padding: 8px 12px;
  background: rgba(255, 215, 0, 0.05);
  border: 1px solid rgba(255, 215, 0, 0.2);
  border-radius: 6px;
}

.referrer-info .info-text {
  font-size: 12px;
  color: rgba(255, 215, 0, 0.8);
  margin: 0;
  line-height: 1.4;
}

/* 绑定按钮容器 */
.bind-button-container {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
}

.bind-button {
  width: 200px;
  height: 48px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.5);
  transition: all 0.3s ease;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 1.2;
  color: #000000;
}

.bind-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 4px 20px 0px rgba(255, 215, 0, 0.7);
}

.bind-button:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0px 2px 10px 0px rgba(255, 215, 0, 0.6);
}

.bind-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.3);
}

.bind-button.bound {
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  color: #000000;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.3);
}

.bind-button.bound:hover {
  transform: none;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.3);
}

.bind-button.bound .button-text {
  color: #000000;
}





.bind-button .button-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 1.2;
  color: #000000;
}



/* KYC验证部分 */
.kyc-container {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
  box-sizing: border-box;
  max-width: 100%;
}

.kyc-status {
  height: 50px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 24px;
  min-width: 0;
  box-sizing: border-box;
  overflow: hidden;
  transition: all 0.3s ease;
}

.kyc-status.approved {
  background: rgba(76, 239, 168, 0.1);
  border-color: rgba(76, 239, 168, 0.4);
}

.kyc-status.pending {
  background: rgba(255, 237, 138, 0.1);
  border-color: rgba(255, 237, 138, 0.4);
}

.kyc-status.unverified {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.4);
}

.status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 33px;
  height: 33px;
  flex-shrink: 0;
}

.status-icon img {
  width: 33px;
  height: 33px;
  object-fit: contain;
}

.status-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #D1D5DB;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.verify-button {
  width: 200px;
  height: 50px;
  background: #FFFFFF;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  /* 计算位置：让按钮左对齐与Save Changes按钮，向左多调整25px */
  margin-left: calc(50% - 318px);
  box-sizing: border-box;
}

.verify-button:hover {
  background: #F3F4F6;
  transform: translateY(-1px);
}

.verify-button .button-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #000000;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 操作部分 */
.actions-section {
  margin-top: auto;
  /* 让保存按钮始终在底部 */
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.save-button {
  width: 250px;
  height: 48px;
  background: linear-gradient(90deg, #FFFFFF 0%, #FFED8A 100%);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.5);
  transition: all 0.3s ease;
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.2;
  color: #000000;
}

.save-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 4px 20px 0px rgba(255, 215, 0, 0.7);
}

.save-button:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0px 2px 10px 0px rgba(255, 215, 0, 0.6);
}

.save-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0px 0px 15px 0px rgba(255, 215, 0, 0.3);
}

.save-button .button-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.2;
  color: #000000;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .main-content {
    padding-left: 20px;
    padding-right: 20px;
  }

  .settings-card {
    width: 100%;
    max-width: 768px;
    height: 800px;
  }
}

@media (max-width: 768px) {
  .main-content {
    padding: 60px 20px 120px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .nav-tabs {
    gap: 24px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .tab {
    font-size: 16px;
    padding: 8px 12px;
  }

  .card-content {
    padding: 24px;
  }

  .form-row {
    flex-direction: column;
    gap: 16px;
  }

  .form-group {
    width: 100%;
  }

  .kyc-container {
    flex-direction: column;
    gap: 20px;
    align-items: stretch;
  }

  .verify-button {
    width: 100%;
    margin-left: 0;
    box-sizing: border-box;
  }

  .save-button {
    width: 100%;
  }

  .settings-card {
    height: auto;
    min-height: 800px;
  }

  /* TOTP响应式样式 */
  .qr-code-image {
    width: 150px;
    height: 150px;
  }

  .totp-actions {
    flex-direction: column;
    align-items: center;
  }

  .enable-totp-button,
  .disable-totp-button {
    width: 100%;
    max-width: 200px;
  }

  .totp-app-content {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .totp-app-title {
    font-size: 14px;
  }

  .totp-add-button,
  .totp-remove-button {
    width: 100%;
    max-width: 120px;
  }

  /* 展开内容的响应式样式 */
  .qr-code-image,
  .qr-code-placeholder {
    width: 160px;
    height: 160px;
  }

  .totp-action-buttons {
    flex-direction: column;
    align-items: center;
  }

  .save-totp-button,
  .cancel-totp-button {
    width: 100%;
    max-width: 200px;
  }

  .instruction-text {
    font-size: 13px;
  }

  .qr-code-title,
  .verification-title {
    font-size: 14px;
  }

  /* TOTP密钥响应式样式 */
  .totp-secret-input-container {
    flex-direction: column;
    gap: 8px;
  }

  .copy-secret-button {
    width: 100%;
    height: 40px;
  }

  .totp-secret-label {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .main-content {
    padding: 50px 16px 100px 16px;
  }

  .page-title {
    font-size: 20px;
  }

  .nav-tabs {
    gap: 16px;
  }

  .tab {
    font-size: 14px;
    padding: 6px 10px;
  }

  .card-content {
    padding: 20px;
  }

  .form-row {
    gap: 12px;
  }

  .form-input {
    height: 44px;
    font-size: 14px;
  }

  .kyc-status {
    height: 44px;
  }

  .verify-button {
    height: 44px;
    margin-left: 0;
  }

  .save-button {
    height: 44px;
  }

  .bind-button {
    width: 100%;
    height: 44px;
    font-size: 16px;
  }
}
</style>