<template>
  <div class="kyc-verification-container">
    <!-- 顶部导航栏 -->
    <header class="top-navbar">
      <div class="nav-content">
        <div class="logo-section">
          <img src="../assets/logo.png" alt="Logo" class="logo-image" />
        </div>
        <div class="nav-right">
          <div class="nav-item">
            <span class="nav-text">KYC Proof</span>
          </div>
          <div class="nav-item">
            <span class="nav-text">{{ userName || 'User name' }}</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧导航栏 -->
      <div class="left-sidebar">
        <div class="sidebar-nav">
          <div class="nav-step" :class="{ active: currentStep === 'declaration' }" @click="goToStep('declaration')">
            <div class="step-icon">
              <img src="../assets/images/KYC-Declaration.png" alt="KYC Declaration" class="step-image">
            </div>
            <span class="step-text">KYC Declaration</span>
            <div class="active-line" v-if="currentStep === 'declaration'"></div>
          </div>
          
          <div class="nav-step" :class="{ active: currentStep === 'name-chat' }" @click="goToStep('name-chat')">
            <div class="step-icon">
              <img src="../assets/images/Name.png" alt="Name and Chat Method" class="step-image">
            </div>
            <span class="step-text">Name and Chat Method</span>
            <div class="active-line" v-if="currentStep === 'name-chat'"></div>
          </div>
          
          <div class="nav-step" :class="{ active: currentStep === 'identity-proof' }" @click="goToStep('identity-proof')">
            <div class="step-icon">
              <img src="../assets/images/Identity Proof.png" alt="Identity Proof" class="step-image">
            </div>
            <span class="step-text">Identity Proof</span>
            <div class="active-line" v-if="currentStep === 'identity-proof'"></div>
          </div>
          
          <div class="nav-step" :class="{ active: currentStep === 'address' }" @click="goToStep('address')">
            <div class="step-icon">
              <img src="../assets/images/Address.png" alt="Address" class="step-image">
            </div>
            <span class="step-text">Address</span>
            <div class="active-line" v-if="currentStep === 'address'"></div>
          </div>
        </div>
        
        <!-- 联系信息 -->
        <div class="contact-info">
          <div class="contact-content">
            <div class="contact-icon">
              <img src="../assets/images/MARGIN_WRAPPER.png" alt="Contact Icon" class="icon-image">
            </div>
            <div class="contact-text">
              <p>If you have any other questions regarding the verification process, please contact us at xxxxx@DAO.com</p>
              <p class="contact-link">Contact Us</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 右侧内容区域 -->
      <div class="right-content">
        <!-- 顶部进度条 -->
        <div class="progress-section">
          <div class="progress-header">
            <div class="progress-item">
              <span class="progress-text">Verification</span>
              <div class="progress-connection" v-if="currentStep === 'declaration'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'declaration' }" v-if="currentStep === 'declaration'">KYC Declaration</span>
              <div class="progress-connection" v-if="currentStep === 'name-chat'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'name-chat' }" v-if="currentStep === 'name-chat'">Name and Chat Method</span>
              <div class="progress-connection" v-if="currentStep === 'identity-proof'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'identity-proof' }" v-if="currentStep === 'identity-proof'">Identity Proof</span>
              <div class="progress-connection" v-if="currentStep === 'address'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'address' }" v-if="currentStep === 'address'">Address</span>
            </div>
          </div>
        </div>
        
        <!-- KYC Declaration 内容 -->
        <div v-if="currentStep === 'declaration'" class="content-card declaration-card">
          <div class="card-content">
            <!-- KYC Identity Verification Declaration -->
            <div class="declaration-section">
              <h2 class="section-title">KYC Identity Verification Declaration</h2>
              <div class="declaration-text">
                <p>Dear user, thank you for using our platform. Before you continue to use our services, please carefully read the following KYC declaration to ensure your personal information meets the platform's requirements.</p>
                
                <h3>Customer Identity Verification Requirements</h3>
                <p>To ensure platform compliance and protect user security, we require all users to complete KYC identity verification before conducting transactions. The information you provide will only be used for identity verification and risk management, and will not be used for other purposes.</p>
                
                <h3>Required Documents and Information</h3>
                <p>You need to submit the following documents:</p>
                <ol>
                  <li>Valid identity documents (e.g., passport, ID card, driver's license, etc.)</li>
                  <li>Address proof (e.g., bank statements, utility bills, rental contracts, etc.)</li>
                  <li>Personal photo (for comparison verification with submitted identity documents)</li>
                </ol>
                
                <h3>Privacy and Data Protection</h3>
                <p>All information you provide will be kept strictly confidential and processed according to our Privacy Policy. The platform commits not to disclose your personal information to any unauthorized third parties.</p>
              </div>
            </div>
            
            <!-- KYC Review Process -->
            <div class="process-section">
              <h2 class="section-title">KYC Review Process</h2>
              <div class="process-text">
                <p>After submitting documents, the platform will review them as soon as possible. Review time may vary depending on the types and quantity of documents provided. We will notify you of the review results via email or platform message once the review is completed.</p>
                
                <h3>Consequences of KYC Verification Failure or Non-compliance</h3>
                <p>If your KYC verification is not approved, you will be unable to continue using certain platform functions. We may require you to provide additional information or documents to complete verification. If you fail to pass verification, you may not be able to recharge, withdraw, or trade.</p>
              </div>
            </div>
            
            <!-- Legal Declaration -->
            <div class="legal-section">
              <h2 class="section-title">Legal Declaration</h2>
              <div class="legal-text">
                <p>You declare that all information provided is true, accurate, and complete, and you agree to the platform conducting necessary reviews according to relevant regulations and policies.</p>
                <p>We highly value your privacy and security, and thank you for cooperating with our KYC process. If you have any questions, please feel free to contact our customer service team at any time.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Name and Chat Method 内容 -->
        <div v-if="currentStep === 'name-chat'" class="content-card name-chat-card">
          <div class="card-content">
            <div class="personal-info-section">
              <h2 class="section-title personal-info-title">Personal Information</h2>
              
              <div class="form-row name-row">
                <div class="form-group name-group">
                  <div class="input-wrapper">
                    <input 
                      type="text" 
                      v-model="formData.name" 
                      placeholder="Name" 
                      class="form-input name-input"
                    />
                  </div>
                </div>
              </div>
              
              <div class="form-row three-columns">
                <div class="form-group">
                  <div class="input-wrapper">
                    <input 
                      type="text" 
                      v-model="formData.dateOfBirth" 
                      placeholder="Date of Birth" 
                      class="form-input"
                      readonly
                      @click="showDatePicker = true"
                    />
                    <div class="input-icon">
                      <img src="../assets/images/h55.png" alt="Calendar" class="icon-image">
                    </div>
                  </div>
                </div>
                
                <div class="form-group">
                  <div class="input-wrapper">
                    <input 
                      type="text" 
                      v-model="formData.nationality" 
                      placeholder="Nationality" 
                      class="form-input"
                    />
                    <div class="input-icon">
                      <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                    </div>
                  </div>
                </div>
                
                <div class="form-group">
                  <div class="input-wrapper">
                    <input 
                      type="text" 
                      v-model="formData.gender" 
                      placeholder="Gender" 
                      class="form-input"
                    />
                    <div class="input-icon">
                      <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Identity Proof 内容 -->
        <div v-if="currentStep === 'identity-proof'" class="content-card identity-proof-card">
          <div class="card-content">
            <div class="identity-proof-section">
              <!-- 顶部标题和描述 -->
              <div class="section-header">
                <h2 class="section-title">Complete the file upload by selecting the following two sections</h2>
                <p class="section-description">Please provide a clear image of your passport along with another type of government-issued ID</p>
              </div>
              
              <!-- ID类型选择区域 -->
              <div class="id-options">
                <div class="id-option" :class="{ selected: selectedIdType === 'passport' }" @click="selectIdType('passport')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'passport' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'passport'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">Passport</span>
                  </div>
                </div>
                
                <div class="id-option" :class="{ selected: selectedIdType === 'national-id' }" @click="selectIdType('national-id')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'national-id' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'national-id'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">National ID Card</span>
                  </div>
                </div>
                
                <div class="id-option" :class="{ selected: selectedIdType === 'driving-license' }" @click="selectIdType('driving-license')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'driving-license' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'driving-license'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">Driving Licence</span>
                  </div>
                </div>
                
                <div class="id-option" :class="{ selected: selectedIdType === 'other' }" @click="selectIdType('other')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'other' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'other'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">Other ID</span>
                  </div>
                </div>
              </div>
              
              <!-- 要求说明区域 -->
              <div class="requirements-section">
                <h3 class="requirements-title">Please note:</h3>
                <div class="requirements-list">
                  <div class="requirement-item">
                    <span class="requirement-number">1.</span>
                    <span class="requirement-text">Carefully check the validity period</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">2.</span>
                    <span class="requirement-text">The document must be government-issued</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">3.</span>
                    <span class="requirement-text">The document must contain a clear facial photo</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">4.</span>
                    <span class="requirement-text">Documents must be high-resolution</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">5.</span>
                    <span class="requirement-text">The entire document must be fully visible, with no cropping or obstructions</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">7.</span>
                    <span class="requirement-text">You need to upload both the front and back sides of your ID card</span>
                  </div>
                </div>
              </div>
              
              <!-- 文件上传区域 -->
              <div class="upload-section">
                <div class="upload-area" @click="triggerFileUpload" @mousedown="console.log('Mouse down on upload area')" @mouseup="console.log('Mouse up on upload area')">
                  <div class="upload-icon">
                    <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                  </div>
                  <span class="upload-text">Upload Attachment</span>
                </div>
                <div class="uploaded-attachments">
                  <span class="uploaded-text">Uploaded Attachments</span>
                </div>
                <input 
                  type="file" 
                  ref="fileInput" 
                  @change="handleFileUpload" 
                  accept="image/*,.pdf" 
                  multiple 
                  style="display: none;"
                />
              </div>
              
              <!-- 已上传文件列表 -->
              <div class="uploaded-files" v-if="uploadedFiles.length > 0">
                <div class="file-list">
                  <div v-for="(file, index) in uploadedFiles" :key="index" class="file-item">
                    <span class="file-name">{{ file.name }}</span>
                    <button class="remove-file" @click="removeFile(index)">×</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Address 内容 -->
        <div v-if="currentStep === 'address'" class="content-card address-card">
          <div class="card-content">
            <div class="address-section">
              <!-- 地址表单区域 -->
              <div class="address-form-section">
                <div class="form-grid">
                  <!-- 第一行：Country 和 Area -->
                  <div class="form-row">
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input 
                          type="text" 
                          v-model="addressData.country" 
                          placeholder="Country" 
                          class="form-input"
                        />
                        <div class="input-icon">
                          <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                        </div>
                      </div>
                    </div>
                    
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input 
                          type="text" 
                          v-model="addressData.area" 
                          placeholder="Area" 
                          class="form-input"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <!-- 第二行：City/Town 和 Street Name -->
                  <div class="form-row">
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input 
                          type="text" 
                          v-model="addressData.city" 
                          placeholder="City/Town" 
                          class="form-input"
                        />
                      </div>
                    </div>
                    
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input 
                          type="text" 
                          v-model="addressData.street" 
                          placeholder="Street Name" 
                          class="form-input"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <!-- 第三行：Unit Number -->
                  <div class="form-row">
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input 
                          type="text" 
                          v-model="addressData.unitNumber" 
                          placeholder="Unit Number" 
                          class="form-input"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Proof of Residence 区域 -->
              <div class="proof-of-residence-section">
                <h3 class="proof-title">Proof of Residence</h3>
                <p class="proof-description">
                  Acceptable proof of residence includes utility bills, government correspondence, bank statements, or tax declarations issued within the last 90 days, which must clearly display your full name and residential address.
                </p>
                
                <!-- Document Type 选择 -->
                <div class="document-type-section">
                  <div class="form-group document-type-group">
                    <div class="input-wrapper">
                      <input 
                        type="text" 
                        v-model="addressData.documentType" 
                        placeholder="Document Type" 
                        class="form-input"
                      />
                      <div class="input-icon">
                        <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 文件上传区域 -->
                <div class="upload-section">
                  <div class="upload-area" @click="triggerFileUpload" @mousedown="console.log('Mouse down on upload area')" @mouseup="console.log('Mouse up on upload area')">
                    <div class="upload-icon">
                      <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                    </div>
                    <span class="upload-text">Upload Attachment</span>
                  </div>
                  <div class="uploaded-attachments">
                    <span class="uploaded-text">Uploaded Attachments</span>
                  </div>
                  <input 
                    type="file" 
                    ref="fileInput" 
                    @change="handleFileUpload" 
                    accept="image/*,.pdf" 
                    multiple 
                    style="display: none;"
                  />
                </div>
                
                <!-- 已上传文件列表 -->
                <div class="uploaded-files" v-if="uploadedFiles.length > 0">
                  <div class="file-list">
                    <div v-for="(file, index) in uploadedFiles" :key="index" class="file-item">
                      <span class="file-name">{{ file.name }}</span>
                      <button class="remove-file" @click="removeFile(index)">×</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 错误信息显示 -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
        
        <!-- 底部按钮 -->
        <div class="bottom-actions">
          <div v-if="currentStep === 'declaration'" class="agreement-section">
            <button class="agreement-button" @click="handleAgreement" :disabled="isLoading">
              {{ isLoading ? 'Loading...' : 'Read and agreed' }}
            </button>
          </div>
          <div v-if="currentStep === 'name-chat'" class="agreement-section">
            <button class="agreement-button" @click="handleNext" :disabled="isLoading">
              {{ isLoading ? 'Loading...' : 'Next' }}
            </button>
          </div>
          <div v-if="currentStep === 'identity-proof'" class="agreement-section">
            <button class="agreement-button" @click="handleNext" :disabled="isLoading || !canProceedToNext">
              {{ isLoading ? 'Loading...' : 'Next' }}
            </button>
          </div>
          <div v-if="currentStep === 'address'" class="agreement-section">
            <button class="agreement-button" @click="handleSubmit" :disabled="isLoading">
              {{ isLoading ? 'Submitting...' : 'Submit' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Submit Success Modal -->
  <div v-if="showSubmitModal" class="submit-modal-overlay" @click="closeSubmitModal">
    <div class="submit-modal" @click.stop>
      <div class="modal-header">
        <div class="success-icon">
          <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="23" cy="23" r="22.5" fill="url(#gradient1)" stroke="url(#gradient2)" stroke-width="1"/>
            <path d="M12 17.5L21.5 27L34 14.5" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
              <linearGradient id="gradient1" x1="0" y1="0.5" x2="1" y2="0.5">
                <stop stop-color="#FFFFFF"/>
                <stop offset="1" stop-color="#FFED8A"/>
              </linearGradient>
              <linearGradient id="gradient2" x1="-0.102632" y1="0.866346" x2="1.03684" y2="0.0269231">
                <stop stop-color="#6F551D"/>
                <stop offset="0.504808" stop-color="#FFED8A"/>
                <stop offset="1" stop-color="#998E53"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      <div class="modal-content">
        <h2 class="success-title">Submitted successfully. Under review...</h2>
        <p class="success-description">The review will be completed within 7 business days</p>
      </div>
      
      <div class="modal-actions">
        <button class="access-button" @click="handleAccessVGTDAO">
          Access VGTDAO
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import kycService from '../services/kycService.js'

// 获取路由实例
const router = useRouter()

// 响应式数据
const currentStep = ref('declaration')
const showDatePicker = ref(false)
const selectedIdType = ref('passport')
const uploadedFiles = ref([])
const fileInput = ref(null)
const userName = ref('')
const showSubmitModal = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const formData = ref({
  name: '',
  dateOfBirth: '',
  nationality: '',
  gender: '',
  documentType: 'ID_CARD',
  documentNumber: '',
  otherDocumentDescription: ''
})

const addressData = ref({
  country: '',
  area: '',
  city: '',
  street: '',
  unitNumber: '',
  postalCode: '000000',
  documentType: ''
})
      
// 计算属性：是否可以进入下一步
const canProceedToNext = computed(() => {
  // 始终允许进入下一步
  return true
})

// 处理同意按钮点击
const handleAgreement = () => {
  currentStep.value = 'name-chat'
}

// 处理下一步按钮点击
const handleNext = () => {
  switch (currentStep.value) {
    case 'name-chat':
      // 允许进入下一步，即使字段未完全填写
      currentStep.value = 'identity-proof'
      break
    case 'identity-proof':
      // 允许进入下一步，即使ID类型未选择或文件未上传
      currentStep.value = 'address'
      break
  }
}

// 导航到指定步骤
const goToStep = (step) => {
  currentStep.value = step
}

// 处理提交
const handleSubmit = async () => {
  try {
    // 验证地址信息
    if (!addressData.value.city || 
        !addressData.value.area || 
        !addressData.value.street || 
        !addressData.value.country) {
      errorMessage.value = '请填写所有必填的地址字段'
      return
    }
    
    isLoading.value = true
    errorMessage.value = ''
    
    // 构建申请数据
    const applicationData = kycService.buildApplicationData(formData.value, addressData.value, uploadedFiles.value)
    
    // 提交申请
    const response = await kycService.submitApplication(applicationData)
    if (response.success) {
      console.log('KYC申请提交成功:', response.data)
      showSubmitModal.value = true
    } else {
      errorMessage.value = response.message || '提交失败，请重试'
    }
  } catch (error) {
    console.error('提交KYC申请失败:', error)
    errorMessage.value = '提交失败，请重试'
  } finally {
    isLoading.value = false
  }
}

// 选择ID类型
const selectIdType = (type) => {
  selectedIdType.value = type
}

// 关闭提交成功弹窗
const closeSubmitModal = () => {
  showSubmitModal.value = false
}

// 处理访问VGTDAO按钮点击
const handleAccessVGTDAO = () => {
  // 这里可以添加跳转到VGTDAO的逻辑
  console.log('Accessing VGTDAO...')
  closeSubmitModal()
  // 可以添加路由跳转
  // router.push('/dashboard')
}

// 触发文件上传
const triggerFileUpload = () => {
  console.log('🔍 triggerFileUpload 被调用')
  console.log('🔍 fileInput.value:', fileInput.value)
  if (fileInput.value) {
    fileInput.value.click()
    console.log('✅ 文件输入框点击事件已触发')
  } else {
    console.error('❌ fileInput.value 为 null')
  }
}

// 处理文件上传
const handleFileUpload = async (event) => {
  console.log('🔍 handleFileUpload 被调用')
  console.log('🔍 event.target.files:', event.target.files)
  try {
    const files = Array.from(event.target.files)
    console.log('🔍 选择的文件数量:', files.length)
    
    for (const file of files) {
      // 检查文件大小
      if (file.size > 50 * 1024 * 1024) { // 50MB限制
        errorMessage.value = '文件大小不能超过50MB'
        continue
      }
      
      isLoading.value = true
      errorMessage.value = ''
      
      // 根据当前步骤确定文件类型
      let fileType = 'DOCUMENT_PHOTO'
      let description = '身份证件照片'
      
      if (currentStep.value === 'identity-proof') {
        if (selectedIdType.value === 'passport') {
          fileType = 'DOCUMENT_PHOTO'
          description = '护照照片'
        } else {
          fileType = 'DOCUMENT_PHOTO'
          description = '身份证照片'
        }
      } else if (currentStep.value === 'address') {
        fileType = 'ADDRESS_PROOF'
        description = '地址证明文件'
      }
      
      // 上传文件
      const response = await kycService.uploadFile(file, fileType, description)
      if (response.success) {
        uploadedFiles.value.push({
          file: file,
          fileId: response.data.tempFileId,
          type: fileType,
          name: file.name,
          size: file.size
        })
      } else {
        errorMessage.value = response.message || '文件上传失败'
      }
    }
  } catch (error) {
    console.error('文件上传失败:', error)
    errorMessage.value = '文件上传失败，请重试'
  } finally {
    isLoading.value = false
    event.target.value = '' // 清空input
  }
}

// 移除文件
const removeFile = (index) => {
  uploadedFiles.value.splice(index, 1)
}

// 加载用户名
const loadUserName = () => {
  const savedUserName = localStorage.getItem('userName')
  if (savedUserName) {
    userName.value = savedUserName
  }
}

// 监听用户名更新事件
const handleUserNameUpdate = (event) => {
  if (event.detail && event.detail.userName) {
    userName.value = event.detail.userName
  }
}

// 组件挂载时
onMounted(() => {
  loadUserName()
  
  // 监听用户名更新事件
  window.addEventListener('userNameUpdated', handleUserNameUpdate)
})
</script>

<style scoped>
.kyc-verification-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0A0A0A;
  width: 100%;
  overflow: visible;
}

/* 顶部导航栏 */
.top-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: rgba(29, 32, 41, 0.8);
  backdrop-filter: blur(200px);
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 32px;
}

.logo-section {
  display: flex;
  align-items: center;
}

.logo-image {
  width: 100px;
  height: 25px;
  object-fit: contain;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 100%;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 16px;
}

.nav-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.21;
  color: #FFFFFF;
}

.nav-item:first-child .nav-text {
  background: linear-gradient(90deg, #FFD700 0%, #00BFFF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}





/* 主要内容区域 */
.main-content {
  flex: 1;
  display: flex;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  box-sizing: border-box;
  padding-top: 70px; /* 顶部导航栏高度 */
  min-height: calc(100vh - 70px);
  overflow: visible;
}

/* 左侧导航栏 */
.left-sidebar {
  width: 22%;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(255, 255, 255, 0.02);
  min-height: 100%;
}





.sidebar-nav {
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nav-step {
  display: flex;
  align-items: center;
  height: 48px;
  position: relative;
  padding: 0 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.nav-step.active {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.nav-step:hover:not(.active) {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(5px);
}

.step-icon {
  width: 44px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.step-image {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.step-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 12px;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-step.active .step-text {
  color: #FFFFFF;
}

.active-line {
  position: absolute;
  left: -8px;
  top: 0;
  width: 4px;
  height: 48px;
  background: linear-gradient(180deg, #00BFFF 0%, #FFD700 100%);
  border-radius: 2px;
}

/* 左侧联系信息 */
.contact-info {
  margin-top: auto;
  padding: 16px 16px 24px 16px;
  transform: none;
}

.contact-content {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.contact-icon {
  width: 24px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-image {
  width: 24px;
  height: 26px;
  object-fit: contain;
}

.contact-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-info p {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.contact-info .contact-link {
  color: rgba(255, 255, 255, 0.5);
  font-weight: 400;
}

/* 右侧内容区域 */
.right-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 32px;
  min-height: 100%;
  overflow: visible;
}

.progress-section {
  margin-bottom: 32px;
}

.progress-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}

.progress-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.5);
}

.progress-text.active {
  color: #FFED8A;
}

.progress-connection {
  width: 30px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin: 0 4px;
}

.connection-bg {
  width: 100%;
  height: 100%;
  background: url('../assets/images/h55.png') no-repeat center center;
  background-size: contain;
}

/* 主要内容卡片 */
.content-card {
  flex: 1;
  background: #0A0A0A;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 32px;
  max-height: none;
  overflow-y: visible;
  height: auto;
}

.content-card:has(.personal-info-section) {
  max-height: 230px;
  padding: 25px 0 0 0;
  display: flex;
  flex-direction: column;
  overflow: visible;
  align-self: flex-start;
}

.content-card:has(.personal-info-section) .card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.content-card:has(.personal-info-section) .personal-info-section {
  flex: 1;
  overflow: visible;
  display: flex;
  flex-direction: column;
}

/* 自定义滚动条样式 */
.content-card::-webkit-scrollbar,
.declaration-card::-webkit-scrollbar {
  width: 6px;
}

.content-card::-webkit-scrollbar-track,
.declaration-card::-webkit-scrollbar-track {
  background: transparent;
}

.content-card::-webkit-scrollbar-thumb,
.declaration-card::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.content-card::-webkit-scrollbar-thumb:hover,
.declaration-card::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

.card-content {
  max-width: 1096px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.declaration-section,
.process-section,
.legal-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-title {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 1.33;
  color: #FFFFFF;
  text-align: center;
  margin: 0;
}

.declaration-text,
.process-text,
.legal-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
}

.declaration-text h3,
.process-text h3 {
  color: #FFFFFF;
  margin: 16px 0 8px 0;
  font-size: 18px;
}

.declaration-text ol {
  margin: 8px 0;
  padding-left: 20px;
}

.declaration-text li {
  margin-bottom: 4px;
}

/* 错误信息样式 */
.error-message {
  background: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px 16px;
  color: #ff6b6b;
  font-size: 14px;
  margin-bottom: 20px;
  text-align: center;
}

/* 底部按钮 */
.bottom-actions {
  display: flex;
  justify-content: flex-end;
  padding: 20px 0;
  margin-top: 20px;
}

.agreement-section {
  display: flex;
  align-items: center;
}

.agreement-button {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 20px;
  line-height: 1.4;
  color: #000000;
  background: linear-gradient(90deg, #FFED8A 0%, #FFFFFF 100%);
  border: none;
  border-radius: 999px;
  padding: 12px 20px;
  cursor: pointer;
  box-shadow: 0px 4px 6px -4px rgba(74, 107, 245, 0.2), 0px 10px 15px -3px rgba(74, 107, 245, 0.2);
  transition: all 0.3s ease;
  min-width: 200px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.agreement-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0px 6px 8px -4px rgba(74, 107, 245, 0.3), 0px 12px 17px -3px rgba(74, 107, 245, 0.3);
}

.agreement-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Name and Chat Method 表单样式 */
.personal-info-section {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.personal-info-title {
  text-align: left;
  margin: 0 0 24px 0;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 1.33;
  color: #FFFFFF;
}

.form-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.name-row {
  margin-bottom: 24px;
}

.three-columns {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: space-between;
}

.form-group {
  flex: 1;
  min-width: 300px;
}

.name-group {
  flex: 1;
  min-width: 333px;
  max-width: 333px;
}

.three-columns .form-group {
  flex: 1;
  min-width: 300px;
  max-width: 332px;
}

.input-wrapper {
  position: relative;
  width: 100%;
}

.form-input {
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 6px;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.name-input {
  width: 100%;
  height: 50px;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.form-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
}

.form-input:readonly {
  cursor: pointer;
}

.input-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.input-icon .icon-image {
  width: 16px;
  height: 16px;
  object-fit: contain;
  opacity: 0.5;
}

/* KYC Declaration 样式 */
.declaration-card {
  max-height: 500px !important;
  overflow-y: auto !important;
  padding-top: 24px !important;
  height: auto !important;
}

.declaration-card .card-content {
  max-height: none !important;
  overflow-y: visible !important;
  padding-top: 0 !important;
  height: auto !important;
}

/* Identity Proof 样式 */
.identity-proof-card {
  max-height: none !important;
  overflow-y: visible !important;
  padding-top: 0 !important;
  height: auto !important;
}

.identity-proof-card .card-content {
  max-height: none !important;
  overflow-y: visible !important;
  padding-top: 0 !important;
  height: auto !important;
}

/* Name and Chat Method 样式 */
.name-chat-card {
  max-height: none !important;
  overflow-y: visible !important;
  padding-top: 0 !important;
  height: auto !important;
}

.name-chat-card .card-content {
  max-height: none !important;
  overflow-y: visible !important;
  padding-top: 0 !important;
  height: auto !important;
}

.identity-proof-section {
  margin-top: -24px;
}

.identity-proof-section {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.section-header {
  text-align: left;
  margin-bottom: 0;
}

.section-title {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 1.33;
  color: #FFFFFF;
  margin: 0 0 8px 0;
  text-align: left;
}

.section-description {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
  text-align: left;
}

.id-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  max-width: 1096px;
  margin: 0;
}

.id-option {
  height: 56px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  padding: 16px;
  gap: 16px;
}

.id-option:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.id-option.selected {
  background: rgba(255, 255, 255, 0.1);
  border-color: #FFED8A;
  box-shadow: 0px 4px 6px -4px rgba(74, 107, 245, 0.2), 0px 10px 15px -3px rgba(74, 107, 245, 0.2);
}

.checkbox-container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.custom-checkbox {
  width: 24px;
  height: 24px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  position: relative;
}

.custom-checkbox.checked {
  border-color: #FFED8A;
  background: rgba(255, 237, 138, 0.1);
}

.checkbox-icon {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox-icon .passport-icon {
  width: 16px;
  height: 16px;
  background: linear-gradient(135deg, #FFED8A 0%, #FFFFFF 100%);
  border-radius: 50%;
  border: 1px solid #FFFFFF;
  position: relative;
}

.checkbox-icon .passport-icon::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 6px;
  height: 9px;
  border-right: 1.5px solid #0F0F19;
  border-bottom: 1.5px solid #0F0F19;
  transform: translate(-50%, -50%) rotate(45deg);
}

.id-option-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.id-option-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  text-align: left;
}

.upload-section {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-top: 0;
}

.upload-area {
  width: 248px;
  height: 48px;
  border: 1px solid #FFFFFF;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0px 4px 6px -4px rgba(74, 107, 245, 0.2), 0px 10px 15px -3px rgba(74, 107, 245, 0.2);
  gap: 8px;
  position: relative;
  z-index: 100;
  pointer-events: auto;
  user-select: none;
}

.upload-area:hover {
  border-color: #00BFFF;
  background: rgba(0, 191, 255, 0.1);
}

.upload-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}

.upload-image {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.upload-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.uploaded-attachments {
  flex: 1;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 0 16px;
}

.uploaded-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.uploaded-files {
  margin-top: 16px;
  width: 100%;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-item {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  padding: 12px 16px;
  gap: 12px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.4;
  color: #FFFFFF;
}

.file-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-file {
  background: none;
  border: none;
  color: #FF6B6B;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.remove-file:hover {
  background: rgba(255, 107, 107, 0.1);
  color: #FF0000;
}

.requirements-section {
  margin-top: 0;
  padding: 24px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: none;
}

.requirements-title {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 1.56;
  color: #FFFFFF;
  margin: 0 0 16px 0;
}

.requirements-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.requirement-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.requirement-number {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  min-width: 14px;
  flex-shrink: 0;
}

.requirement-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #D1D5DB;
  flex: 1;
}

/* Address 表单样式 */
.address-card {
  max-height: none !important;
  overflow-y: visible !important;
  padding: 32px !important;
}

.address-section {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.address-form-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.form-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.form-row:last-child {
  grid-column: 1 / -1;
}

.form-group {
  flex: 1;
  min-width: 250px;
}

.country-group {
  position: relative;
  max-width: 536px;
}

.document-type-group {
  max-width: 536px;
}

.input-wrapper {
  position: relative;
  width: 100%;
}

.form-input {
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: none;
  border-radius: 6px;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.form-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
}

.input-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.input-icon .icon-image {
  width: 16px;
  height: 16px;
  object-fit: contain;
  opacity: 0.5;
}

/* Proof of Residence 样式 */
.proof-of-residence-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 24px;
}

.proof-title {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 24px;
  line-height: 1.33;
  color: #FFFFFF;
  margin: 0;
  text-align: left;
}

.proof-description {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
  text-align: left;
  max-width: 1096px;
}

.document-type-section {
  margin-top: 16px;
}

/* 文件上传区域样式 */
.upload-section {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin-top: 16px;
}

.upload-area {
  width: 248px;
  height: 48px;
  border: 1px solid #FFFFFF;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.05);
  box-shadow: 0px 4px 6px -4px rgba(74, 107, 245, 0.2), 0px 10px 15px -3px rgba(74, 107, 245, 0.2);
  gap: 8px;
  position: relative;
  z-index: 100;
  pointer-events: auto;
  user-select: none;
}

.upload-area:hover {
  border-color: #00BFFF;
  background: rgba(0, 191, 255, 0.1);
}

.upload-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}

.upload-image {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.upload-text {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.uploaded-attachments {
  flex: 1;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  align-items: center;
  padding: 0 16px;
}

.uploaded-text {
  font-family: 'Geist', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
}

.uploaded-files {
  margin-top: 16px;
  width: 100%;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-item {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  padding: 12px 16px;
  gap: 12px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 1.4;
  color: #FFFFFF;
}

.file-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-file {
  background: none;
  border: none;
  color: #FF6B6B;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.remove-file:hover {
  background: rgba(255, 107, 107, 0.1);
  color: #FF0000;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .main-content {
    flex-direction: column;
    min-height: auto;
  }
  
  .left-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    min-height: auto;
  }
  
  .right-content {
    padding: 20px;
    min-height: auto;
  }
  
  .form-row {
    flex-direction: column;
  }
  
  .form-group {
    min-width: 100%;
  }
  
  .id-options {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
  
  .form-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .country-group,
  .document-type-group {
    max-width: none;
  }
}

@media (max-width: 768px) {
  .main-content {
    padding-top: 60px;
    min-height: auto;
  }
  
  .right-content {
    padding: 16px;
    min-height: auto;
  }
  
  .card-content {
    gap: 24px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .declaration-text,
  .process-text,
  .legal-text {
    font-size: 14px;
  }
  
  .nav-content {
    padding: 0 16px;
  }
  
  .nav-right {
    gap: 16px;
  }
  
  .form-input {
    height: 48px;
    font-size: 14px;
  }
  
  .personal-info-section {
    gap: 24px;
  }
  
  .id-options {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .upload-section {
    flex-direction: column;
    gap: 12px;
  }
  
  .upload-area {
    width: 100%;
    max-width: none;
  }
  
  .uploaded-attachments {
    width: 100%;
    height: 48px;
  }
  
  .requirements-section {
    padding: 16px;
  }
  
  .requirements-list {
    gap: 8px;
  }
  
  .requirement-item {
    gap: 8px;
  }
  
  .requirement-number {
    font-size: 14px;
    min-width: 16px;
  }
  
  .requirement-text {
    font-size: 14px;
  }
  
  /* Address 响应式样式 */
  .address-card {
    padding: 20px !important;
  }
  
  .address-section {
    gap: 24px;
  }
  
  .address-form-section {
    gap: 20px;
  }
  
  .form-grid {
    gap: 20px;
  }
  
  .form-row {
    gap: 20px;
  }
  
  .proof-of-residence-section {
    gap: 20px;
    padding-top: 20px;
  }
  
  .proof-title {
    font-size: 20px;
  }
  
  .proof-description {
    font-size: 14px;
  }
  
  .upload-section {
    margin-top: 12px;
  }
}

/* Submit Modal Styles */
.submit-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.submit-modal {
  background: #1A1A17;
  border: 1px solid;
  border-image: linear-gradient(135deg, #6F551D, #FFED8A, #998E53) 1;
  border-radius: 20px;
  width: 380px;
  height: 520px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  box-shadow: 0 0 40px rgba(255, 215, 0, 0.3);
  overflow: hidden;
}

.modal-header {
  margin-bottom: 40px;
  display: flex;
  justify-content: center;
}

.success-icon {
  width: 90px;
  height: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.success-icon svg {
  filter: drop-shadow(0 0 11px rgba(255, 215, 0, 0.5));
}

.modal-content {
  text-align: center;
  margin-bottom: 60px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.success-title {
  color: #FFFFFF;
  font-family: Inter, sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.5;
  margin: 0 0 20px 0;
  text-align: center;
  max-width: 248px;
  width: 100%;
}

.success-description {
  color: rgba(255, 255, 255, 0.5);
  font-family: Inter, sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.67;
  margin: 0;
  text-align: center;
  max-width: 372px;
}

.modal-actions {
  width: 100%;
  display: flex;
  justify-content: center;
}

.access-button {
  background: linear-gradient(135deg, #FFFFFF, #FFED8A);
  border: none;
  border-radius: 7.5px;
  width: 300px;
  height: 44px;
  color: #000000;
  font-family: Inter, sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 11px rgba(255, 215, 0, 0.5);
}

.access-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.7);
}

.access-button:active {
  transform: translateY(0);
}

/* Modal responsive styles */
@media (max-width: 768px) {
  .submit-modal {
    width: 90%;
    max-width: 380px;
    height: auto;
    min-height: 480px;
    padding: 30px 20px;
  }
  
  .success-title {
    font-size: 18px;
  }
  
  .access-button {
    width: 100%;
    max-width: 300px;
  }
}
</style> 