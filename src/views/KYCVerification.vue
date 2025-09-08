<template>
  <div class="kyc-verification-container">
    <!-- 顶部导航栏 -->
    <header class="top-navbar">
      <div class="nav-content">
        <div class="logo-section">
          <img src="../assets/logo.png" alt="Logo" class="logo-image" @click="goToHome" />
        </div>
        <div class="nav-right">
          <div class="nav-item">
            <span class="nav-text">{{ $t('kycVerification.navTitle') }}</span>
          </div>
          <div class="nav-item">
            <span class="nav-text">{{ userName || $t('kycVerification.userName') }}</span>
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
            <span class="step-text">{{ getValue('kycVerification.steps.declaration') }}</span>
            <div class="active-line" v-if="currentStep === 'declaration'"></div>
          </div>

          <div class="nav-step" :class="{ active: currentStep === 'name-chat' }" @click="goToStep('name-chat')">
            <div class="step-icon">
              <img src="../assets/images/Name.png" alt="Name and Chat Method" class="step-image">
            </div>
            <span class="step-text">{{ getValue('kycVerification.steps.nameChat') }}</span>
            <div class="active-line" v-if="currentStep === 'name-chat'"></div>
          </div>

          <div class="nav-step" :class="{ active: currentStep === 'identity-proof' }"
            @click="goToStep('identity-proof')">
            <div class="step-icon">
              <img src="../assets/images/Identity Proof.png" alt="Identity Proof" class="step-image">
            </div>
            <span class="step-text">{{ getValue('kycVerification.steps.identityProof') }}</span>
            <div class="active-line" v-if="currentStep === 'identity-proof'"></div>
          </div>

          <div class="nav-step" :class="{ active: currentStep === 'address' }" @click="goToStep('address')">
            <div class="step-icon">
              <img src="../assets/images/Address.png" alt="Address" class="step-image">
            </div>
            <span class="step-text">{{ getValue('kycVerification.steps.address') }}</span>
            <div class="active-line" v-if="currentStep === 'address'"></div>
          </div>
        </div>

      </div>

      <!-- 右侧内容区域 -->
      <div class="right-content">
        <!-- 顶部进度条 -->
        <div class="progress-section">
          <div class="progress-header">
            <div class="progress-item">
              <span class="progress-text">{{ getValue('kycVerification.progress.title') }}</span>
              <div class="progress-connection" v-if="currentStep === 'declaration'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'declaration' }"
                v-if="currentStep === 'declaration'">{{ getValue('kycVerification.steps.declaration') }}</span>
              <div class="progress-connection" v-if="currentStep === 'name-chat'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'name-chat' }"
                v-if="currentStep === 'name-chat'">{{ getValue('kycVerification.steps.nameChat') }}</span>
              <div class="progress-connection" v-if="currentStep === 'identity-proof'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'identity-proof' }"
                v-if="currentStep === 'identity-proof'">{{ getValue('kycVerification.steps.identityProof') }}</span>
              <div class="progress-connection" v-if="currentStep === 'address'">
                <div class="connection-bg"></div>
              </div>
              <span class="progress-text" :class="{ active: currentStep === 'address' }"
                v-if="currentStep === 'address'">{{ getValue('kycVerification.steps.address') }}</span>
            </div>
          </div>
        </div>

        <!-- KYC Declaration 内容 -->
        <div v-if="currentStep === 'declaration'" class="content-card declaration-card">
          <div class="card-content">
            <!-- KYC Identity Verification Declaration -->
            <div class="declaration-section">
              <h2 class="section-title">{{ getValue('kycVerification.declaration.title') }}</h2>
              <div class="declaration-text">
                <p>{{ getValue('kycVerification.declaration.intro') }}</p>

                <h3>{{ getValue('kycVerification.declaration.requirementsTitle') }}</h3>
                <p>{{ getValue('kycVerification.declaration.requirementsDesc') }}</p>

                <h3>{{ getValue('kycVerification.declaration.documentsTitle') }}</h3>
                <p>{{ getValue('kycVerification.declaration.documentsTip') }}</p>
                <ol>
                  <li>{{ getValue('kycVerification.declaration.doc1') }}</li>
                  <li>{{ getValue('kycVerification.declaration.doc2') }}</li>
                  <li>{{ getValue('kycVerification.declaration.doc3') }}</li>
                </ol>

                <h3>{{ getValue('kycVerification.declaration.privacyTitle') }}</h3>
                <p>{{ getValue('kycVerification.declaration.privacyDesc') }}</p>
              </div>
            </div>

            <!-- KYC Review Process -->
            <div class="process-section">
              <h2 class="section-title">{{ getValue('kycVerification.process.title') }}</h2>
              <div class="process-text">
                <p>{{ getValue('kycVerification.process.desc') }}</p>

                <h3>{{ getValue('kycVerification.process.failureTitle') }}</h3>
                <p>{{ getValue('kycVerification.process.failureDesc') }}</p>
              </div>
            </div>

            <!-- Legal Declaration -->
            <div class="legal-section">
              <h2 class="section-title">{{ getValue('kycVerification.legal.title') }}</h2>
              <div class="legal-text">
                <p>{{ getValue('kycVerification.legal.desc1') }}</p>
                <p>{{ getValue('kycVerification.legal.desc2') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Name and Chat Method 内容 -->
        <div v-if="currentStep === 'name-chat'" class="content-card name-chat-card">
          <div class="card-content">
            <div class="personal-info-section">
              <h2 class="section-title personal-info-title">{{ getValue('kycVerification.personalInfo.title') }}</h2>

              <div class="form-row name-row">
                <div class="form-group name-group">
                  <div class="input-wrapper">
                    <input type="text" v-model="formData.name"
                      :placeholder="getValue('kycVerification.personalInfo.namePlaceholder')"
                      class="form-input name-input" />
                  </div>
                </div>
              </div>

              <div class="form-row three-columns">
                <div class="form-group">
                  <div class="input-wrapper">
                    <input type="text" v-model="formData.dateOfBirth"
                      :placeholder="getValue('kycVerification.personalInfo.dobPlaceholder')" class="form-input"
                      @keydown="handleDateKeydown" @blur="formatDateOnBlur" maxlength="10" />
                  </div>
                </div>

                <div class="form-group nationality-group">
                  <div class="input-wrapper">
                    <input type="text" :value="getNationalityDisplayName(formData.nationality)"
                      :placeholder="getValue('kycVerification.personalInfo.nationalityPlaceholder')" class="form-input"
                      readonly @click="toggleNationalityDropdown" />
                    <div class="input-icon" @click="toggleNationalityDropdown">
                      <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                    </div>
                  </div>

                  <!-- 国籍下拉框 -->
                  <div v-if="showNationalityDropdown" class="nationality-dropdown">
                    <div class="dropdown-search">
                      <input type="text" v-model="nationalitySearch"
                        :placeholder="getValue('kycVerification.personalInfo.searchNationality')" class="search-input"
                        @input="filterNationalities" />
                    </div>
                    <div class="dropdown-list">
                      <div v-for="nationality in filteredNationalities" :key="nationality.code" class="dropdown-item"
                        @click="selectNationality(nationality)">
                        <span class="nationality-name">{{ nationality.name }}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="form-group gender-group">
                  <div class="input-wrapper">
                    <input type="text" v-model="formData.gender"
                      :placeholder="getValue('kycVerification.personalInfo.genderPlaceholder')" class="form-input"
                      readonly @click="toggleGenderDropdown" />
                    <div class="input-icon" @click="toggleGenderDropdown">
                      <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                    </div>
                  </div>

                  <!-- 性别下拉框 -->
                  <div v-if="showGenderDropdown" class="gender-dropdown">
                    <div class="dropdown-list">
                      <div v-for="gender in genderOptions" :key="gender.value" class="dropdown-item"
                        @click="selectGender(gender)">
                        <span class="gender-name">{{ gender.label }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h2 class="section-title personal-info-title">{{ getValue('kycVerification.businessLicense.title') }}</h2>
            <div class="upload-section">
              <div class="upload-area" :class="{ 'upload-disabled': businessLicenseFiles.length >= 3 }" @click="businessLicenseFiles.length < 3 ? triggerBusinessLicenseUpload() : null">
                <div class="upload-icon">
                  <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                </div>
                <span class="upload-text">{{ businessLicenseFiles.length >= 3 ? getValue('kycVerification.upload.maxFiles') : getValue('kycVerification.upload.uploadBusinessLicense') }}</span>
              </div>
              <div class="uploaded-attachments">
                <span class="uploaded-text">{{ getValue('kycVerification.upload.uploadedAttachments') }} ({{ businessLicenseFiles.length }}/3)</span>
              </div>
              <input type="file" ref="businessLicenseFileInput" @change="handleBusinessLicenseFileUpload" accept="image/*,.pdf" multiple style="display: none;" />
            </div>
            <div class="uploaded-files" v-if="businessLicenseFiles.length > 0">
              <div class="file-list">
                <div v-for="(file, index) in businessLicenseFiles" :key="index" class="file-item">
                  <span class="file-name">{{ file.name }}</span>
                  <button class="remove-file" @click="removeBusinessLicenseFile(index)">×</button>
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
                <h2 class="section-title">{{ getValue('kycVerification.identity.title') }}</h2>
                <p class="section-description">{{ getValue('kycVerification.identity.subtitle') }}</p>
              </div>

              <!-- ID类型选择区域 -->
              <div class="id-options">
                <div class="id-option" :class="{ selected: selectedIdType === 'passport' }"
                  @click="selectIdType('passport')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'passport' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'passport'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">{{ getValue('kycVerification.identity.passport') }}</span>
                  </div>
                </div>

                <div class="id-option" :class="{ selected: selectedIdType === 'national-id' }"
                  @click="selectIdType('national-id')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'national-id' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'national-id'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">{{ getValue('kycVerification.identity.nationalId') }}</span>
                  </div>
                </div>

                <div class="id-option" :class="{ selected: selectedIdType === 'driving-license' }"
                  @click="selectIdType('driving-license')">
                  <div class="checkbox-container">
                    <div class="custom-checkbox" :class="{ checked: selectedIdType === 'driving-license' }">
                      <div class="checkbox-icon" v-if="selectedIdType === 'driving-license'">
                        <div class="passport-icon"></div>
                      </div>
                    </div>
                  </div>
                  <div class="id-option-content">
                    <span class="id-option-text">{{ getValue('kycVerification.identity.drivingLicense') }}</span>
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
                    <span class="id-option-text">{{ getValue('kycVerification.identity.otherId') }}</span>
                  </div>
                </div>
              </div>

              <!-- 证件号码输入区域 -->
              <div class="document-number-section">
                <div class="form-group">
                  <div class="input-wrapper">
                    <input type="text" v-model="formData.documentNumber"
                      :placeholder="getValue('kycVerification.identity.documentNumber')"
                      class="form-input document-number-input" />
                  </div>
                </div>
              </div>

              <!-- 要求说明区域 -->
              <div class="requirements-section">
                <h3 class="requirements-title">{{ getValue('kycVerification.identity.noteTitle') }}</h3>
                <div class="requirements-list">
                  <div class="requirement-item">
                    <span class="requirement-number">1.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req1') }}</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">2.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req2') }}</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">3.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req3') }}</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">4.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req4') }}</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">5.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req5') }}</span>
                  </div>
                  <div class="requirement-item">
                    <span class="requirement-number">7.</span>
                    <span class="requirement-text">{{ getValue('kycVerification.identity.req7') }}</span>
                  </div>
                </div>
              </div>

              <!-- 文件上传区域 -->
              <div class="upload-section">
                <div class="upload-area" :class="{ 'upload-disabled': documentFiles.length >= 3 }"
                  @click="documentFiles.length < 3 ? triggerDocumentUpload() : null"
                  @mousedown="console.log('Mouse down on upload area')"
                  @mouseup="console.log('Mouse up on upload area')">
                  <div class="upload-icon">
                    <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                  </div>
                  <span class="upload-text">{{ documentFiles.length >= 3 ? getValue('kycVerification.upload.maxFiles') :
                    getValue('kycVerification.upload.attachment') }}</span>
                </div>
                <div class="uploaded-attachments">
                  <span class="uploaded-text">{{ getValue('kycVerification.upload.uploadedAttachments') }} ({{
                    documentFiles.length }}/3)</span>
                </div>
                <input type="file" ref="documentFileInput" @change="handleDocumentFileUpload" accept="image/*,.pdf"
                  multiple style="display: none;" />
              </div>

              <!-- 已上传文件列表 -->
              <div class="uploaded-files" v-if="documentFiles.length > 0">
                <div class="file-list">
                  <div v-for="(file, index) in documentFiles" :key="index" class="file-item">
                    <span class="file-name">{{ file.name }}</span>
                    <button class="remove-file" @click="removeDocumentFile(index)">×</button>
                  </div>
                </div>
              </div>

              <!-- 第二个文件上传区域 -->
              <div class="upload-section">
                <div class="upload-area" :class="{ 'upload-disabled': handheldFiles.length >= 1 }"
                  @click="handheldFiles.length < 1 ? triggerHandheldUpload() : null"
                  @mousedown="console.log('Mouse down on upload area')"
                  @mouseup="console.log('Mouse up on upload area')">
                  <div class="upload-icon">
                    <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                  </div>
                  <span class="upload-text">{{ handheldFiles.length >= 1 ? getValue('kycVerification.upload.uploaded') :
                    getValue('kycVerification.upload.uploadIdPhoto') }}</span>
                </div>
                <div class="uploaded-attachments">
                  <span class="uploaded-text">{{ getValue('kycVerification.upload.handheldTitle') }} ({{
                    handheldFiles.length }}/1)</span>
                </div>
                <input type="file" ref="handheldFileInput" @change="handleHandheldFileUpload" accept="image/*,.pdf"
                  style="display: none;" />
              </div>

              <!-- 手持证件照片文件列表 -->
              <div class="uploaded-files" v-if="handheldFiles.length > 0">
                <div class="file-list">
                  <div v-for="(file, index) in handheldFiles" :key="index" class="file-item">
                    <span class="file-name">{{ file.name }}</span>
                    <button class="remove-file" @click="removeHandheldFile(index)">×</button>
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
                  <!-- 第一行：Country 和 Province -->
                  <div class="form-row">
                    <div class="form-group country-group">
                      <div class="input-wrapper">
                        <input type="text" :value="getCountryDisplayName(addressData.country)"
                          :placeholder="getValue('kycVerification.address.country')" class="form-input" readonly
                          @click="toggleCountryDropdown" />
                        <div class="input-icon" @click="toggleCountryDropdown">
                          <img src="../assets/images/h55.png" alt="Dropdown" class="icon-image">
                        </div>
                      </div>

                      <!-- 国家下拉框 -->
                      <div v-if="showCountryDropdown" class="country-dropdown">
                        <div class="dropdown-search">
                          <input type="text" v-model="countrySearch"
                            :placeholder="getValue('kycVerification.address.searchCountry')" class="search-input"
                            @input="filterCountries" />
                        </div>
                        <div class="dropdown-list">
                          <div v-for="country in filteredCountries" :key="country.code" class="dropdown-item"
                            @click="selectCountry(country)">
                            <span class="country-name">{{ country.name }}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="form-group">
                      <div class="input-wrapper">
                        <input type="text" v-model="addressData.province"
                          :placeholder="getValue('kycVerification.address.province')" class="form-input" />
                      </div>
                    </div>
                  </div>

                  <!-- 第二行：City/Town 和 Street Name -->
                  <div class="form-row">
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input type="text" v-model="addressData.city"
                          :placeholder="getValue('kycVerification.address.city')" class="form-input" />
                      </div>
                    </div>

                    <div class="form-group">
                      <div class="input-wrapper">
                        <input type="text" v-model="addressData.street"
                          :placeholder="getValue('kycVerification.address.street')" class="form-input" />
                      </div>
                    </div>
                  </div>

                  <!-- 第三行：Postal Code -->
                  <div class="form-row">
                    <div class="form-group">
                      <div class="input-wrapper">
                        <input type="text" v-model="addressData.postalCode"
                          :placeholder="getValue('kycVerification.address.postalCode')" class="form-input" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Proof of Residence 区域 -->
              <div class="proof-of-residence-section">
                <h3 class="proof-title">{{ getValue('kycVerification.proof.title') }}</h3>
                <p class="proof-description">{{ getValue('kycVerification.proof.desc') }}</p>



                <!-- 文件上传区域 -->
                <div class="upload-section">
                  <div class="upload-area" :class="{ 'upload-disabled': addressFiles.length >= 3 }"
                    @click="addressFiles.length < 3 ? triggerAddressUpload() : null">
                    <div class="upload-icon">
                      <img src="../assets/images/upload.png" alt="Upload" class="upload-image">
                    </div>
                    <span class="upload-text">{{ addressFiles.length >= 3 ? getValue('kycVerification.upload.maxFiles')
                      : getValue('kycVerification.upload.attachment') }}</span>
                  </div>
                  <div class="uploaded-attachments">
                    <span class="uploaded-text">{{ getValue('kycVerification.upload.uploadedAttachments') }} ({{
                      addressFiles.length }}/3)</span>
                  </div>
                  <input type="file" ref="addressFileInput" @change="handleAddressFileUpload" accept="image/*,.pdf"
                    multiple style="display: none;" />
                </div>


                <!-- 已上传文件列表 -->
                <div class="uploaded-files" v-if="addressFiles.length > 0">
                  <div class="file-list">
                    <div v-for="(file, index) in addressFiles" :key="index" class="file-item">
                      <span class="file-name">{{ file.name }}</span>
                      <button class="remove-file" @click="removeAddressFile(index)">×</button>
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
              {{ isLoading ? getValue('common.loading') : getValue('kycVerification.actions.readAndAgree') }}
            </button>
          </div>
          <div v-if="currentStep === 'name-chat'" class="agreement-section">
            <button class="agreement-button" @click="handleNext" :disabled="isLoading">
              {{ isLoading ? getValue('common.loading') : getValue('common.next') }}
            </button>
          </div>
          <div v-if="currentStep === 'identity-proof'" class="agreement-section">
            <button class="agreement-button" @click="handleNext" :disabled="isLoading || !canProceedToNext">
              {{ isLoading ? getValue('common.loading') : getValue('common.next') }}
            </button>
          </div>
          <div v-if="currentStep === 'address'" class="agreement-section">
            <button class="agreement-button" @click="handleSubmit" :disabled="isLoading">
              {{ isLoading ? getValue('kycVerification.actions.submitting') : getValue('common.submit') }}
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
            <circle cx="23" cy="23" r="22.5" fill="url(#gradient1)" stroke="url(#gradient2)" stroke-width="1" />
            <path d="M12 17.5L21.5 27L34 14.5" stroke="black" stroke-width="4" stroke-linecap="round"
              stroke-linejoin="round" />
            <defs>
              <linearGradient id="gradient1" x1="0" y1="0.5" x2="1" y2="0.5">
                <stop stop-color="#FFFFFF" />
                <stop offset="1" stop-color="#FFED8A" />
              </linearGradient>
              <linearGradient id="gradient2" x1="-0.102632" y1="0.866346" x2="1.03684" y2="0.0269231">
                <stop stop-color="#6F551D" />
                <stop offset="0.504808" stop-color="#FFED8A" />
                <stop offset="1" stop-color="#998E53" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div class="modal-content">
        <h2 class="success-title">{{ getValue('kycVerification.modal.successTitle') }}</h2>
        <p class="success-description">{{ getValue('kycVerification.modal.successDesc') }}</p>
      </div>

      <div class="modal-actions">
        <button class="access-button" @click="handleAccessVGTDAO">
          {{ getValue('kycVerification.modal.returnToSettings') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import kycService from '../services/kycService.js'

// 获取路由实例
const router = useRouter()
const { t: $t, locale } = useI18n()

// 响应式数据
const currentStep = ref('declaration')
const selectedIdType = ref('passport')
const documentFiles = ref([])
const handheldFiles = ref([])
const addressFiles = ref([])
const businessLicenseFiles = ref([])
const businessLicenseFileIds = ref([])
const documentFileInput = ref(null)
const handheldFileInput = ref(null)
const addressFileInput = ref(null)
const businessLicenseFileInput = ref(null)
const userName = ref('')
const showSubmitModal = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

// 国籍相关数据
const showNationalityDropdown = ref(false)
const nationalitySearch = ref('')
const nationalityList = ref([])
const filteredNationalities = ref([])

// 性别相关数据
const showGenderDropdown = ref(false)
const genderOptions = ref([
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
  { value: 'OTHER', label: 'Other' }
])
const getValue = (item) => {
  console.log(item);
  if (['kycVerification.contact.tip'].includes(item)) {
    return '111'
  }
  return $t(item)
}
// 国家相关数据
const showCountryDropdown = ref(false)
const countrySearch = ref('')
const countryList = ref([])
const filteredCountries = ref([])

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
  province: '',
  city: '',
  street: '',
  postalCode: ''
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
    console.log('🚀 开始提交KYC申请...')

    // 验证个人信息
    if (!formData.value.name) {
      errorMessage.value = $t('kycVerification.errors.nameRequired')
      return
    }
    if (!formData.value.dateOfBirth) {
      errorMessage.value = $t('kycVerification.errors.dobRequired')
      return
    }
    if (!validateDateFormat(formData.value.dateOfBirth)) {
      errorMessage.value = $t('kycVerification.errors.invalidDobFormat')
      return
    }
    if (!formData.value.nationality) {
      errorMessage.value = $t('kycVerification.errors.nationalityRequired')
      return
    }
    if (!formData.value.gender) {
      errorMessage.value = $t('kycVerification.errors.genderRequired')
      return
    }

    // 验证地址信息
    if (!addressData.value.city ||
      !addressData.value.province ||
      !addressData.value.street ||
      !addressData.value.country ||
      !addressData.value.postalCode) {
      errorMessage.value = $t('kycVerification.errors.addressRequired')
      return
    }

    // 验证文件
    console.log('📊 文件验证:')
    console.log('📄 证件文件数量:', documentFiles.value.length)
    console.log('🤳 手持证件文件数量:', handheldFiles.value.length)
    console.log('📋 地址证明文件数量:', addressFiles.value.length)

    if (documentFiles.value.length === 0) {
      errorMessage.value = $t('kycVerification.errors.documentPhotoRequired')
      return
    }
    if (handheldFiles.value.length === 0) {
      errorMessage.value = $t('kycVerification.errors.handheldPhotoRequired')
      return
    }
    if (addressFiles.value.length === 0) {
      errorMessage.value = $t('kycVerification.errors.addressProofRequired')
      return
    }

    isLoading.value = true
    errorMessage.value = ''

    console.log('📄 表单数据:', formData.value)
    console.log('🏠 地址数据:', addressData.value)
    console.log('📁 证件文件:', documentFiles.value)
    console.log('🤳 手持证件文件:', handheldFiles.value)
    console.log('📋 地址证明文件:', addressFiles.value)

    // 构建申请数据
    const applicationData = kycService.buildApplicationData(
      formData.value,
      addressData.value,
      documentFiles.value,
      handheldFiles.value,
      addressFiles.value,
      businessLicenseFileIds.value
    )
    console.log('📤 构建的申请数据:', applicationData)

    // 提交申请
    console.log('📤 开始提交KYC申请...')
    const response = await kycService.submitApplication(applicationData)
    console.log('📥 KYC申请提交响应:', response)

    if (response.success) {
      console.log('✅ KYC申请提交成功:', response.data)
      showSubmitModal.value = true
    } else {
      console.error('❌ KYC申请提交失败:', response.message)
      errorMessage.value = response.message || $t('kycVerification.errors.submitFailed')
    }
  } catch (error) {
    console.error('❌ 提交KYC申请异常:', error)

    // 特殊处理文件过期错误
    if (error.message && error.message.includes('文件已过期')) {
      errorMessage.value = $t('kycVerification.errors.filesExpired')
      // 清空文件列表，强制用户重新上传
      documentFiles.value = []
      handheldFiles.value = []
      addressFiles.value = []
    } else {
      errorMessage.value = error.message || $t('kycVerification.errors.submitFailed')
    }
  } finally {
    isLoading.value = false
  }
}

// 选择ID类型
const selectIdType = (type) => {
  selectedIdType.value = type

  // 同时更新formData中的documentType
  switch (type) {
    case 'passport':
      formData.value.documentType = 'PASSPORT'
      break
    case 'national-id':
      formData.value.documentType = 'ID_CARD'
      break
    case 'driving-license':
      formData.value.documentType = 'DRIVER_LICENSE'
      break
    case 'other':
      formData.value.documentType = 'OTHER'
      break
    default:
      formData.value.documentType = 'ID_CARD'
  }

  console.log('📄 选择证件类型:', type, '-> documentType:', formData.value.documentType)
}

// 获取国籍列表
const loadNationalities = async () => {
  try {
    console.log('🌍 开始获取国籍列表...')
    const response = await kycService.getNationalityCodes()
    console.log('🌍 国籍API响应:', response)

    if (response.success && response.data) {
      const countryCodes = response.data.countryCodes || []
      console.log('✅ 获取到的国家代码:', countryCodes)

      // 将国家代码转换为包含name和code的对象数组
      nationalityList.value = countryCodes.map(code => {
        const translatedName = getCountryNameByCode(code)
        console.log(`🔄 代码 ${code} -> 名称 ${translatedName}`)
        return {
          code: code,
          name: translatedName
        }
      })

      filteredNationalities.value = nationalityList.value
      console.log('✅ 国籍列表已设置，共', nationalityList.value.length, '个国家')
    } else {
      console.warn('⚠️ 国籍API返回失败:', response.message)
      // 使用默认的国家列表作为fallback
      nationalityList.value = getDefaultNationalities()
      filteredNationalities.value = nationalityList.value
    }
  } catch (error) {
    console.error('❌ 获取国籍列表失败:', error)
    // 使用默认的国家列表作为fallback
    nationalityList.value = getDefaultNationalities()
    filteredNationalities.value = nationalityList.value
  }
}

// 切换国籍下拉框
const toggleNationalityDropdown = () => {
  console.log('🔽 切换国籍下拉框, 当前状态:', showNationalityDropdown.value)
  showNationalityDropdown.value = !showNationalityDropdown.value
  console.log('🔽 新状态:', showNationalityDropdown.value, '国籍列表长度:', nationalityList.value.length)

  if (showNationalityDropdown.value && nationalityList.value.length === 0) {
    console.log('🔄 开始加载国籍列表...')
    loadNationalities()
  }
}

// 过滤国籍列表
const filterNationalities = () => {
  if (!nationalitySearch.value) {
    filteredNationalities.value = nationalityList.value
  } else {
    const searchTerm = nationalitySearch.value.toLowerCase()
    filteredNationalities.value = nationalityList.value.filter(nationality =>
      nationality.name.toLowerCase().includes(searchTerm) ||
      nationality.code.toLowerCase().includes(searchTerm)
    )
  }
}

// 根据国家代码获取国家名称
const getCountryNameByCode = (code) => {
  const countryNames = {
    // 亚洲
    'CN': 'China',
    'JP': 'Japan',
    'KR': 'South Korea',
    'IN': 'India',
    'SG': 'Singapore',
    'TH': 'Thailand',
    'VN': 'Vietnam',
    'MY': 'Malaysia',
    'ID': 'Indonesia',
    'PH': 'Philippines',
    'BD': 'Bangladesh',
    'PK': 'Pakistan',
    'LK': 'Sri Lanka',
    'MM': 'Myanmar',
    'KH': 'Cambodia',
    'LA': 'Laos',
    'MN': 'Mongolia',
    'KZ': 'Kazakhstan',
    'UZ': 'Uzbekistan',
    'TJ': 'Tajikistan',
    'KG': 'Kyrgyzstan',
    'TM': 'Turkmenistan',
    'AF': 'Afghanistan',
    'NP': 'Nepal',
    'BT': 'Bhutan',
    'MV': 'Maldives',
    'HK': 'Hong Kong',
    'MO': 'Macao',
    'TW': 'Taiwan',

    // 北美洲
    'US': 'United States',
    'CA': 'Canada',
    'MX': 'Mexico',
    'GT': 'Guatemala',
    'BZ': 'Belize',
    'SV': 'El Salvador',
    'HN': 'Honduras',
    'NI': 'Nicaragua',
    'CR': 'Costa Rica',
    'PA': 'Panama',
    'CU': 'Cuba',
    'JM': 'Jamaica',
    'HT': 'Haiti',
    'DO': 'Dominican Republic',
    'TT': 'Trinidad and Tobago',
    'BB': 'Barbados',
    'BS': 'Bahamas',

    // 南美洲
    'BR': 'Brazil',
    'AR': 'Argentina',
    'CL': 'Chile',
    'CO': 'Colombia',
    'PE': 'Peru',
    'VE': 'Venezuela',
    'EC': 'Ecuador',
    'BO': 'Bolivia',
    'PY': 'Paraguay',
    'UY': 'Uruguay',
    'GY': 'Guyana',
    'SR': 'Suriname',
    'GF': 'French Guiana',

    // 欧洲
    'GB': 'United Kingdom',
    'DE': 'Germany',
    'FR': 'France',
    'IT': 'Italy',
    'ES': 'Spain',
    'NL': 'Netherlands',
    'SE': 'Sweden',
    'NO': 'Norway',
    'DK': 'Denmark',
    'FI': 'Finland',
    'CH': 'Switzerland',
    'AT': 'Austria',
    'BE': 'Belgium',
    'PL': 'Poland',
    'CZ': 'Czech Republic',
    'HU': 'Hungary',
    'RO': 'Romania',
    'BG': 'Bulgaria',
    'GR': 'Greece',
    'PT': 'Portugal',
    'IE': 'Ireland',
    'LU': 'Luxembourg',
    'MT': 'Malta',
    'CY': 'Cyprus',
    'SK': 'Slovakia',
    'SI': 'Slovenia',
    'EE': 'Estonia',
    'LV': 'Latvia',
    'LT': 'Lithuania',
    'HR': 'Croatia',
    'RS': 'Serbia',
    'BA': 'Bosnia and Herzegovina',
    'ME': 'Montenegro',
    'MK': 'North Macedonia',
    'AL': 'Albania',
    'MD': 'Moldova',
    'UA': 'Ukraine',
    'BY': 'Belarus',
    'RU': 'Russia',
    'IS': 'Iceland',

    // 非洲
    'NG': 'Nigeria',
    'EG': 'Egypt',
    'ZA': 'South Africa',
    'KE': 'Kenya',
    'GH': 'Ghana',
    'MA': 'Morocco',
    'DZ': 'Algeria',
    'TN': 'Tunisia',
    'LY': 'Libya',
    'SD': 'Sudan',
    'SS': 'South Sudan',
    'ET': 'Ethiopia',
    'UG': 'Uganda',
    'TZ': 'Tanzania',
    'RW': 'Rwanda',
    'BI': 'Burundi',
    'ZM': 'Zambia',
    'ZW': 'Zimbabwe',
    'BW': 'Botswana',
    'NA': 'Namibia',
    'MW': 'Malawi',
    'MZ': 'Mozambique',
    'MG': 'Madagascar',
    'MU': 'Mauritius',
    'SC': 'Seychelles',
    'SN': 'Senegal',
    'CI': 'Cote d\'Ivoire',
    'BF': 'Burkina Faso',
    'ML': 'Mali',
    'NE': 'Niger',
    'TD': 'Chad',
    'CF': 'Central African Republic',
    'CM': 'Cameroon',
    'GA': 'Gabon',
    'CG': 'Congo',
    'CD': 'Democratic Republic of the Congo',
    'AO': 'Angola',

    // 大洋洲
    'AU': 'Australia',
    'NZ': 'New Zealand',
    'FJ': 'Fiji',
    'PG': 'Papua New Guinea',
    'SB': 'Solomon Islands',
    'VU': 'Vanuatu',
    'NC': 'New Caledonia',
    'WS': 'Samoa',
    'TO': 'Tonga',
    'TV': 'Tuvalu',
    'KI': 'Kiribati',
    'NR': 'Nauru',
    'PW': 'Palau',
    'FM': 'Micronesia',
    'MH': 'Marshall Islands',
    'CK': 'Cook Islands',

    // 中东
    'AE': 'United Arab Emirates',
    'SA': 'Saudi Arabia',
    'IL': 'Israel',
    'TR': 'Turkey',
    'IR': 'Iran',
    'IQ': 'Iraq',
    'SY': 'Syria',
    'JO': 'Jordan',
    'LB': 'Lebanon',
    'PS': 'Palestine',
    'KW': 'Kuwait',
    'QA': 'Qatar',
    'BH': 'Bahrain',
    'OM': 'Oman',
    'YE': 'Yemen',
    'GE': 'Georgia',
    'AM': 'Armenia',
    'AZ': 'Azerbaijan',

    // 补充其他常见国家
    'LI': 'Liechtenstein',
    'MC': 'Monaco',
    'SM': 'San Marino',
    'VA': 'Vatican City',
    'AD': 'Andorra',
    'IS': 'Iceland',
    'FO': 'Faroe Islands',
    'GL': 'Greenland',
    'IM': 'Isle of Man',
    'JE': 'Jersey',
    'GG': 'Guernsey',
    'GI': 'Gibraltar',
    'FK': 'Falkland Islands',
    'GS': 'South Georgia and the South Sandwich Islands',
    'SH': 'Saint Helena',
    'PN': 'Pitcairn',
    'TC': 'Turks and Caicos Islands',
    'BM': 'Bermuda',
    'VG': 'British Virgin Islands',
    'AI': 'Anguilla',
    'MS': 'Montserrat',
    'KY': 'Cayman Islands',
    'VI': 'U.S. Virgin Islands',
    'PR': 'Puerto Rico',
    'GU': 'Guam',
    'AS': 'American Samoa',
    'MP': 'Northern Mariana Islands',
    'UM': 'United States Minor Outlying Islands',
    'BV': 'Bouvet Island',
    'HM': 'Heard Island and McDonald Islands',
    'NF': 'Norfolk Island',
    'CX': 'Christmas Island',
    'CC': 'Cocos (Keeling) Islands',
    'TF': 'French Southern Territories',
    'AQ': 'Antarctica',
    'SJ': 'Svalbard and Jan Mayen',
    'XK': 'Kosovo'
  }

  // 如果找不到对应的国家名称，返回一个格式化的名称
  if (countryNames[code]) {
    return countryNames[code]
  } else {
    console.warn(`⚠️ 未找到国家代码 ${code} 对应的国家名称，使用代码作为显示名称`)
    // 可以选择返回更友好的格式，比如 "Unknown Country (XX)"
    return `Unknown (${code})`
  }
}

// 获取默认国籍列表
const getDefaultNationalities = () => {
  return [
    // 常用国家/地区
    { code: 'CN', name: 'China' },
    { code: 'US', name: 'United States' },
    { code: 'JP', name: 'Japan' },
    { code: 'KR', name: 'South Korea' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'SG', name: 'Singapore' },
    { code: 'HK', name: 'Hong Kong' },
    { code: 'TW', name: 'Taiwan' },
    { code: 'IN', name: 'India' },
    { code: 'BR', name: 'Brazil' },
    { code: 'RU', name: 'Russia' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'TH', name: 'Thailand' },
    { code: 'VN', name: 'Vietnam' },
    { code: 'MY', name: 'Malaysia' },
    { code: 'ID', name: 'Indonesia' },
    { code: 'PH', name: 'Philippines' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'IL', name: 'Israel' },
    { code: 'TR', name: 'Turkey' },
    { code: 'MX', name: 'Mexico' },
    { code: 'AR', name: 'Argentina' },
    { code: 'CL', name: 'Chile' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'EG', name: 'Egypt' },
    { code: 'NZ', name: 'New Zealand' },
    { code: 'NO', name: 'Norway' },
    { code: 'DK', name: 'Denmark' },
    { code: 'FI', name: 'Finland' },
    { code: 'AT', name: 'Austria' },
    { code: 'BE', name: 'Belgium' },
    { code: 'PT', name: 'Portugal' },
    { code: 'GR', name: 'Greece' },
    { code: 'PL', name: 'Poland' },
    { code: 'IE', name: 'Ireland' },
    { code: 'CZ', name: 'Czech Republic' },
    { code: 'HU', name: 'Hungary' },
    { code: 'RO', name: 'Romania' },
    { code: 'BG', name: 'Bulgaria' }
  ]
}

// 处理日期输入键盘事件
const handleDateKeydown = (event) => {
  // 允许删除键、退格键、方向键等
  const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab', 'Enter', 'Home', 'End']
  if (allowedKeys.includes(event.key)) {
    return
  }

  // 只允许数字和连字符
  if (!/[\d-]/.test(event.key)) {
    event.preventDefault()
  }
}



// 失焦时格式化日期
const formatDateOnBlur = (event) => {
  const input = event.target
  let value = input.value.trim()

  // 如果为空，直接返回
  if (!value) {
    formData.value.dateOfBirth = ''
    return
  }

  // 只保留数字
  const numbers = value.replace(/[^\d]/g, '')

  // 格式化日期
  if (numbers.length >= 4) {
    const year = numbers.slice(0, 4)
    const month = numbers.slice(4, 6)
    const day = numbers.slice(6, 8)

    if (numbers.length >= 6) {
      value = `${year}-${month}`
      if (numbers.length >= 8) {
        value = `${year}-${month}-${day}`
      }
    } else {
      value = year
    }
  } else {
    // 如果数字不足4位，保持原值
    value = numbers
  }

  // 更新输入框和数据
  input.value = value
  formData.value.dateOfBirth = value

  console.log('📅 失焦格式化:', value)
}

// 验证日期格式
const validateDateFormat = (dateString) => {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(dateString)) {
    return false
  }

  const date = new Date(dateString)
  const [year, month, day] = dateString.split('-').map(Number)

  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
}

// 选择国籍
const selectNationality = (nationality) => {
  formData.value.nationality = nationality.code // 使用国家代码而不是名称
  showNationalityDropdown.value = false
  nationalitySearch.value = ''
  filteredNationalities.value = nationalityList.value
}

// 切换性别下拉框
const toggleGenderDropdown = () => {
  showGenderDropdown.value = !showGenderDropdown.value
}

// 选择性别
const selectGender = (gender) => {
  formData.value.gender = gender.value
  showGenderDropdown.value = false
}

// 切换国家下拉框
const toggleCountryDropdown = () => {
  console.log('🔽 切换国家下拉框, 当前状态:', showCountryDropdown.value)
  showCountryDropdown.value = !showCountryDropdown.value
  console.log('🔽 新状态:', showCountryDropdown.value, '国家列表长度:', countryList.value.length)

  if (showCountryDropdown.value && countryList.value.length === 0) {
    console.log('🔄 开始加载国家列表...')
    loadCountries()
  }
}

// 过滤国家列表
const filterCountries = () => {
  if (!countrySearch.value) {
    filteredCountries.value = countryList.value
  } else {
    const searchTerm = countrySearch.value.toLowerCase()
    filteredCountries.value = countryList.value.filter(country =>
      country.name.toLowerCase().includes(searchTerm) ||
      country.code.toLowerCase().includes(searchTerm)
    )
  }
}

// 获取国家列表
const loadCountries = async () => {
  try {
    console.log('🌍 开始获取国家列表...')
    const response = await kycService.getNationalityCodes()
    console.log('🌍 国家API响应:', response)

    if (response.success && response.data) {
      const countryCodes = response.data.countryCodes || []
      console.log('✅ 获取到的国家代码:', countryCodes)

      // 将国家代码转换为包含name和code的对象数组
      countryList.value = countryCodes.map(code => {
        const translatedName = getCountryNameByCode(code)
        console.log(`🔄 代码 ${code} -> 名称 ${translatedName}`)
        return {
          code: code,
          name: translatedName
        }
      })

      filteredCountries.value = countryList.value
      console.log('✅ 国家列表已设置，共', countryList.value.length, '个国家')
    } else {
      console.warn('⚠️ 国家API返回失败:', response.message)
      // 使用默认的国家列表作为fallback
      countryList.value = getDefaultCountries()
      filteredCountries.value = countryList.value
    }
  } catch (error) {
    console.error('❌ 获取国家列表失败:', error)
    // 使用默认的国家列表作为fallback
    countryList.value = getDefaultCountries()
    filteredCountries.value = countryList.value
  }
}

// 获取默认国家列表
const getDefaultCountries = () => {
  return [
    // 常用国家/地区
    { code: 'CN', name: 'China' },
    { code: 'US', name: 'United States' },
    { code: 'JP', name: 'Japan' },
    { code: 'KR', name: 'South Korea' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'CA', name: 'Canada' },
    { code: 'AU', name: 'Australia' },
    { code: 'SG', name: 'Singapore' },
    { code: 'HK', name: 'Hong Kong' },
    { code: 'TW', name: 'Taiwan' },
    { code: 'IN', name: 'India' },
    { code: 'BR', name: 'Brazil' },
    { code: 'RU', name: 'Russia' },
    { code: 'IT', name: 'Italy' },
    { code: 'ES', name: 'Spain' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'CH', name: 'Switzerland' },
    { code: 'TH', name: 'Thailand' },
    { code: 'VN', name: 'Vietnam' },
    { code: 'MY', name: 'Malaysia' },
    { code: 'ID', name: 'Indonesia' },
    { code: 'PH', name: 'Philippines' },
    { code: 'AE', name: 'United Arab Emirates' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'IL', name: 'Israel' },
    { code: 'TR', name: 'Turkey' },
    { code: 'MX', name: 'Mexico' },
    { code: 'AR', name: 'Argentina' },
    { code: 'CL', name: 'Chile' },
    { code: 'ZA', name: 'South Africa' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'EG', name: 'Egypt' },
    { code: 'NZ', name: 'New Zealand' },
    { code: 'NO', name: 'Norway' },
    { code: 'DK', name: 'Denmark' },
    { code: 'FI', name: 'Finland' },
    { code: 'AT', name: 'Austria' },
    { code: 'BE', name: 'Belgium' },
    { code: 'PT', name: 'Portugal' },
    { code: 'GR', name: 'Greece' },
    { code: 'PL', name: 'Poland' },
    { code: 'IE', name: 'Ireland' },
    { code: 'CZ', name: 'Czech Republic' },
    { code: 'HU', name: 'Hungary' },
    { code: 'RO', name: 'Romania' },
    { code: 'BG', name: 'Bulgaria' }
  ]
}

// 选择国家
const selectCountry = (country) => {
  addressData.value.country = country.code // 使用国家代码而不是名称
  showCountryDropdown.value = false
  countrySearch.value = ''
  filteredCountries.value = countryList.value
}

// 获取国籍显示名称
const getNationalityDisplayName = (code) => {
  if (!code) return ''
  const nationality = nationalityList.value.find(n => n.code === code)
  return nationality ? nationality.name : code
}

// 获取国家显示名称
const getCountryDisplayName = (code) => {
  if (!code) return ''
  const country = countryList.value.find(c => c.code === code)
  return country ? country.name : code
}

// 关闭提交成功弹窗
const closeSubmitModal = () => {
  showSubmitModal.value = false
}

// 处理访问VGTDAO按钮点击
const handleAccessVGTDAO = () => {
  // 返回到用户设置界面
  console.log('Returning to Account Settings...')
  closeSubmitModal()
  router.push('/account-settings')
}

// 跳转到首页
const goToHome = () => {
  console.log('🏠 跳转到首页')
  router.push('/home')
}

// 触发证件文件上传
const triggerDocumentUpload = () => {
  if (documentFileInput.value) {
    documentFileInput.value.click()
  }
}

// 触发手持证件文件上传
const triggerHandheldUpload = () => {
  if (handheldFileInput.value) {
    handheldFileInput.value.click()
  }
}

// 触发地址文件上传
const triggerAddressUpload = () => {
  if (addressFileInput.value) {
    addressFileInput.value.click()
  }
}

// 触发营业执照文件上传
const triggerBusinessLicenseUpload = () => {
  if (businessLicenseFileInput.value) {
    businessLicenseFileInput.value.click()
  }
}

// 处理证件文件上传
const handleDocumentFileUpload = async (event) => {
  try {
    const files = Array.from(event.target.files)
    console.log('📁 开始上传证件文件，文件数量:', files.length)

    // 检查文件数量限制
    if (documentFiles.value.length + files.length > 3) {
      errorMessage.value = '证件照片最多只能上传3张，当前已有' + documentFiles.value.length + '张'
      event.target.value = '' // 清空input
      return
    }

    for (const file of files) {
      console.log('📄 处理文件:', file.name, '大小:', file.size)

      // 检查文件大小
      if (file.size > 50 * 1024 * 1024) { // 50MB限制
        errorMessage.value = '文件大小不能超过50MB'
        continue
      }

      isLoading.value = true
      errorMessage.value = ''

      // 根据选择的证件类型设置描述
      let description = '身份证件照片'
      switch (selectedIdType.value) {
        case 'passport':
          description = '护照照片'
          break
        case 'national-id':
          description = '身份证照片'
          break
        case 'driving-license':
          description = '驾驶证照片'
          break
        case 'other':
          description = '其他证件照片'
          break
        default:
          description = '身份证件照片'
      }

      console.log('📤 上传文件:', file.name, '类型:', selectedIdType.value, '描述:', description)

      // 上传文件
      const response = await kycService.uploadFile(file, 'DOCUMENT_PHOTO', description)
      console.log('📥 文件上传响应:', response)

      if (response.success) {
        const fileInfo = {
          file: file,
          fileId: response.data.tempFileId,
          type: 'DOCUMENT_PHOTO',
          name: file.name,
          size: file.size
        }
        documentFiles.value.push(fileInfo)
        console.log('✅ 证件文件上传成功，文件ID:', response.data.tempFileId)
        console.log('📊 当前证件文件列表:', documentFiles.value)
      } else {
        console.error('❌ 文件上传失败:', response.message)
        errorMessage.value = response.message || '文件上传失败'
      }
    }
  } catch (error) {
    console.error('❌ 文件上传异常:', error)
    errorMessage.value = '文件上传失败，请重试'
  } finally {
    isLoading.value = false
    event.target.value = '' // 清空input
  }
}

// 处理手持证件文件上传
const handleHandheldFileUpload = async (event) => {
  try {
    const files = Array.from(event.target.files)
    console.log('📁 开始上传手持证件文件，文件数量:', files.length)

    // 检查文件数量限制 - 手持证件照片只能上传1张
    if (handheldFiles.value.length > 0) {
      errorMessage.value = '手持证件照片只能上传1张，请先删除现有文件'
      event.target.value = '' // 清空input
      return
    }

    if (files.length > 1) {
      errorMessage.value = '手持证件照片只能上传1张文件'
      event.target.value = '' // 清空input
      return
    }

    for (const file of files) {
      console.log('📄 处理手持证件文件:', file.name, '大小:', file.size)

      // 检查文件大小
      if (file.size > 50 * 1024 * 1024) { // 50MB限制
        errorMessage.value = '文件大小不能超过50MB'
        continue
      }

      isLoading.value = true
      errorMessage.value = ''

      console.log('📤 上传手持证件文件:', file.name)

      // 上传手持证件照片
      const response = await kycService.uploadFile(file, 'HOLDING_DOCUMENT_PHOTO', '手持证件照片')
      console.log('📥 手持证件文件上传响应:', response)

      if (response.success) {
        const fileInfo = {
          file: file,
          fileId: response.data.tempFileId,
          type: 'HOLDING_DOCUMENT_PHOTO',
          name: file.name,
          size: file.size
        }
        handheldFiles.value.push(fileInfo)
        console.log('✅ 手持证件文件上传成功，文件ID:', response.data.tempFileId)
        console.log('📊 当前手持证件文件列表:', handheldFiles.value)
      } else {
        console.error('❌ 手持证件文件上传失败:', response.message)
        errorMessage.value = response.message || '文件上传失败'
      }
    }
  } catch (error) {
    console.error('❌ 手持证件文件上传异常:', error)
    errorMessage.value = '文件上传失败，请重试'
  } finally {
    isLoading.value = false
    event.target.value = '' // 清空input
  }
}

// 移除证件文件
const removeDocumentFile = (index) => {
  documentFiles.value.splice(index, 1)
}

// 移除手持证件文件
const removeHandheldFile = (index) => {
  handheldFiles.value.splice(index, 1)
}

// 处理地址文件上传
const handleAddressFileUpload = async (event) => {
  try {
    const files = Array.from(event.target.files)
    console.log('📁 开始上传地址证明文件，文件数量:', files.length)

    // 检查文件数量限制
    if (addressFiles.value.length + files.length > 3) {
      errorMessage.value = '地址证明文件最多只能上传3份，当前已有' + addressFiles.value.length + '份'
      event.target.value = '' // 清空input
      return
    }

    for (const file of files) {
      console.log('📄 处理地址证明文件:', file.name, '大小:', file.size)

      // 检查文件大小
      if (file.size > 50 * 1024 * 1024) { // 50MB限制
        errorMessage.value = '文件大小不能超过50MB'
        continue
      }

      isLoading.value = true
      errorMessage.value = ''

      console.log('📤 上传地址证明文件:', file.name)

      // 上传地址证明文件
      const response = await kycService.uploadFile(file, 'ADDRESS_PROOF', '地址证明文件')
      console.log('📥 地址证明文件上传响应:', response)

      if (response.success) {
        const fileInfo = {
          file: file,
          fileId: response.data.tempFileId,
          type: 'ADDRESS_PROOF',
          name: file.name,
          size: file.size
        }
        addressFiles.value.push(fileInfo)
        console.log('✅ 地址证明文件上传成功，文件ID:', response.data.tempFileId)
        console.log('📊 当前地址证明文件列表:', addressFiles.value)
      } else {
        console.error('❌ 地址证明文件上传失败:', response.message)
        errorMessage.value = response.message || '文件上传失败'
      }
    }
  } catch (error) {
    console.error('❌ 地址证明文件上传异常:', error)
    errorMessage.value = '文件上传失败，请重试'
  } finally {
    isLoading.value = false
    event.target.value = '' // 清空input
  }
}

// 处理营业执照文件上传（前端限制最多3张）
const handleBusinessLicenseFileUpload = async (event) => {
  try {
    const files = Array.from(event.target.files)
    if (businessLicenseFiles.value.length + files.length > 3) {
      errorMessage.value = getValue('kycVerification.upload.maxFiles')
      event.target.value = ''
      return
    }

    isLoading.value = true
    errorMessage.value = ''

    // 动态引入上传API
    const { api } = await import('../utils/ApiClient')

    for (const file of files) {
      if (file.size > 50 * 1024 * 1024) {
        errorMessage.value = '文件大小不能超过50MB'
        continue
      }

      const formData = new FormData()
      formData.append('file', file)
      // 如后端需要类别，可追加：formData.append('category', 'BUSINESS_LICENSE')

      try {
        const res = await api.upload('/api/kyc/files/direct-upload', formData)
        const returned = res?.data || {}
        // 兼容顶层与 data 嵌套、多种字段名
        const nested = returned?.data || {}
        const tempId =
          returned.tempFileId || returned.fileId || returned.id || returned.temp_file_id || returned.file_id ||
          nested.tempFileId || nested.fileId || nested.id || nested.temp_file_id || nested.file_id
        businessLicenseFiles.value.push({
          file,
          fileId: tempId,
          type: 'BUSINESS_LICENSE',
          name: file.name,
          size: file.size
        })
        if (tempId) {
          businessLicenseFileIds.value.push(tempId)
        }
      } catch (e) {
        console.error('❌ 营业执照上传失败:', e)
        errorMessage.value = e.message || '文件上传失败，请重试'
      }
    }
  } catch (error) {
    console.error('❌ 营业执照文件处理异常:', error)
    errorMessage.value = '文件上传失败，请重试'
  } finally {
    isLoading.value = false
    event.target.value = ''
  }
}

// 移除营业执照文件
const removeBusinessLicenseFile = (index) => {
  businessLicenseFiles.value.splice(index, 1)
  if (businessLicenseFileIds.value.length > index) {
    businessLicenseFileIds.value.splice(index, 1)
  }
}

// 移除地址文件
const removeAddressFile = (index) => {
  addressFiles.value.splice(index, 1)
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
  // 初始化語言與方向
  const savedLocale = localStorage.getItem('locale') || 'en'
  locale.value = savedLocale
  document.documentElement.lang = savedLocale
  document.documentElement.dir = savedLocale === 'ar' ? 'rtl' : 'ltr'
  loadUserName()

  // 监听用户名更新事件
  window.addEventListener('userNameUpdated', handleUserNameUpdate)

  // 监听点击外部关闭国籍下拉框
  document.addEventListener('click', handleClickOutside)
})

// 组件卸载时
onUnmounted(() => {
  window.removeEventListener('userNameUpdated', handleUserNameUpdate)
  document.removeEventListener('click', handleClickOutside)
})

// 处理点击外部关闭下拉框
const handleClickOutside = (event) => {
  const nationalityInput = event.target.closest('.nationality-group')
  const genderInput = event.target.closest('.gender-group')
  const countryInput = event.target.closest('.country-group')

  if (!nationalityInput && showNationalityDropdown.value) {
    showNationalityDropdown.value = false
    nationalitySearch.value = ''
    filteredNationalities.value = nationalityList.value
  }

  if (!genderInput && showGenderDropdown.value) {
    showGenderDropdown.value = false
  }

  if (!countryInput && showCountryDropdown.value) {
    showCountryDropdown.value = false
    countrySearch.value = ''
    filteredCountries.value = countryList.value
  }
}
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
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo-image:hover {
  transform: scale(1.05);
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
  padding-top: 70px;
  /* 顶部导航栏高度 */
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

/* 证件号码输入区域样式 */
.document-number-section {
  margin: 24px 0;
  max-width: 1096px;
}

.document-number-section .form-group {
  max-width: 536px;
}

.document-number-input {
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.5;
  color: #FFFFFF;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.document-number-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.document-number-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.08);
  border-color: #FFED8A;
  box-shadow: 0 0 0 2px rgba(255, 237, 138, 0.1);
}

/* 日期输入框样式增强 */
.form-input[placeholder*="Date of Birth"] {
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.5px;
}

.form-input[placeholder*="Date of Birth"]:focus {
  border-color: #FFED8A;
  box-shadow: 0 0 0 2px rgba(255, 237, 138, 0.1);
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

  .document-number-section .form-group {
    max-width: none;
  }

  .document-number-input {
    height: 48px;
    font-size: 14px;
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

/* 国籍下拉框样式 */
.nationality-group {
  position: relative;
}

.nationality-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #1A1A1A;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  max-height: 400px;
  overflow: hidden;
  margin-top: 4px;
  min-width: 400px;
  width: 100%;
}

/* 国家下拉框样式 */
.country-group {
  position: relative;
}

.country-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #1A1A1A;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  max-height: 400px;
  overflow: hidden;
  margin-top: 4px;
  min-width: 400px;
  width: 100%;
}

/* 性别下拉框样式 */
.gender-group {
  position: relative;
}

.gender-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #1A1A1A;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  margin-top: 4px;
  width: 100%;
}

.gender-dropdown .dropdown-list {
  max-height: 200px;
  overflow-y: auto;
}

.gender-dropdown .dropdown-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  min-height: 48px;
}

.gender-dropdown .dropdown-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.gender-dropdown .dropdown-item:last-child {
  border-bottom: none;
}

.gender-name {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: #FFFFFF;
  width: 100%;
  text-align: left;
}

.dropdown-search {
  padding: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.search-input {
  width: 100%;
  height: 36px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  padding: 8px 12px;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: #FFFFFF;
  outline: none;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.search-input:focus {
  border-color: #FFD700;
  box-shadow: 0 0 0 2px rgba(255, 215, 0, 0.1);
}

.dropdown-list {
  max-height: 350px;
  overflow-y: auto;
  min-height: 200px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  min-height: 48px;
}

.dropdown-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.dropdown-item:last-child {
  border-bottom: none;
}

.nationality-name {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: #FFFFFF;
  width: 100%;
  text-align: left;
}

.country-name {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  color: #FFFFFF;
  width: 100%;
  text-align: left;
}

/* 自定义滚动条 */
.dropdown-list::-webkit-scrollbar {
  width: 6px;
}

.dropdown-list::-webkit-scrollbar-track {
  background: transparent;
}

.dropdown-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.dropdown-list::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 响应式样式 */
@media (max-width: 768px) {
  .nationality-dropdown {
    min-width: 300px;
    max-height: 350px;
  }

  .country-dropdown {
    min-width: 300px;
    max-height: 350px;
  }

  .gender-dropdown {
    min-width: 200px;
  }

  .dropdown-list {
    max-height: 300px;
  }

  .dropdown-item {
    padding: 10px 12px;
    min-height: 44px;
  }

  .nationality-name,
  .country-name,
  .gender-name {
    font-size: 13px;
  }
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

/* 上传区域禁用状态样式 */
.upload-area.upload-disabled {
  opacity: 0.5;
  cursor: not-allowed;
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.02);
}

.upload-area.upload-disabled:hover {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.02);
}

.upload-area:hover:not(.upload-disabled) {
  border-color: #00BFFF;
  background: rgba(0, 191, 255, 0.1);
}
</style>