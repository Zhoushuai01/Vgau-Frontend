import ApiClient from '../utils/ApiClient.js'

class KYCService {
  constructor() {
    this.apiClient = new ApiClient()
  }

  /**
   * 获取KYC状态
   */
  async getKycStatus() {
    try {
      const response = await this.apiClient.get('/api/kyc/status')
      return response
    } catch (error) {
      console.error('获取KYC状态失败:', error)
      throw error
    }
  }

  /**
   * 获取文件上传配置
   */
  async getUploadConfig() {
    try {
      const response = await this.apiClient.get('/api/kyc/files/upload-config')
      return response
    } catch (error) {
      console.error('获取上传配置失败:', error)
      throw error
    }
  }

  /**
   * 直接上传KYC文件
   */
  async uploadFile(file, fileType, description, tag = null) {
    try {
      const formData = new FormData()
      formData.append('file', file)

      const params = new URLSearchParams({
        fileType,
        description
      })

      if (tag) {
        params.append('tag', tag)
      }

      const response = await this.apiClient.post(
        `/api/kyc/files/direct-upload?${params.toString()}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      return response
    } catch (error) {
      console.error('文件上传失败:', error)
      throw error
    }
  }

  /**
   * 标准化国籍
   */
  async normalizeNationality(nationality) {
    try {
      const response = await this.apiClient.post('/api/nationality/normalize', {
        nationality
      })
      return response
    } catch (error) {
      console.error('国籍标准化失败:', error)
      throw error
    }
  }

  /**
   * 提交KYC申请
   */
  async submitApplication(applicationData) {
    try {
      const response = await this.apiClient.post('/api/kyc/application', applicationData)
      return response
    } catch (error) {
      console.error('KYC申请提交失败:', error)
      throw error
    }
  }

  /**
   * 构建KYC申请数据
   */
  buildApplicationData(formData, addressData, uploadedFiles) {
    // 按文件类型分组
    const documentPhotos = uploadedFiles.filter(f => f.type === 'DOCUMENT_PHOTO').map(f => f.fileId)
    const portraitPhoto = uploadedFiles.find(f => f.type === 'PORTRAIT_PHOTO')?.fileId
    const holdingDocumentPhoto = uploadedFiles.find(f => f.type === 'HOLDING_DOCUMENT_PHOTO')?.fileId
    const addressProofs = uploadedFiles.filter(f => f.type === 'ADDRESS_PROOF').map(f => f.fileId)

    return {
      // 个人信息
      realName: formData.name,
      nationality: formData.nationality,
      gender: formData.gender,
      birthDate: formData.dateOfBirth,
      
      // 证件信息
      documentType: formData.documentType || 'ID_CARD',
      documentNumber: formData.documentNumber,
      otherDocumentDescription: formData.otherDocumentDescription,
      
      // 地址信息
      countryRegion: addressData.country,
      stateProvince: addressData.area,
      city: addressData.city,
      postalCode: addressData.postalCode || '000000',
      addressLine: addressData.street + (addressData.unitNumber ? ` ${addressData.unitNumber}` : ''),
      
      // 文件ID
      documentPhotoFileIds: documentPhotos,
      portraitPhotoFileId: portraitPhoto,
      holdingDocumentPhotoFileId: holdingDocumentPhoto,
      addressProofFileIds: addressProofs
    }
  }
}

const kycService = new KYCService()
export default kycService 