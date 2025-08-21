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
   * 获取KYC申请信息
   */
  async getKycApplication() {
    try {
      const response = await this.apiClient.get('/api/kyc/application')
      return response
    } catch (error) {
      console.error('获取KYC申请信息失败:', error)
      throw error
    }
  }

  /**
   * 检查用户是否已通过KYC认证
   */
  async checkKycVerified() {
    try {
      const response = await this.apiClient.get('/api/kyc/verified')
      return response
    } catch (error) {
      console.error('检查KYC认证状态失败:', error)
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
      
      // 确保返回正确的文件ID结构
      if (response.success && response.data) {
        return {
          success: true,
          data: {
            tempFileId: response.data.tempFileId || response.data.fileId,
            fileId: response.data.tempFileId || response.data.fileId,
            fileName: response.data.fileName || file.name,
            fileSize: response.data.fileSize || file.size,
            uploadTime: response.data.uploadTime || new Date().toISOString()
          }
        }
      }
      
      return response
    } catch (error) {
      console.error('文件上传失败:', error)
      throw error
    }
  }

  /**
   * 获取文件预览URL
   */
  async getFilePreviewUrl(tempFileId) {
    try {
      const response = await this.apiClient.get(`/api/kyc/files/preview/${tempFileId}`)
      return response
    } catch (error) {
      console.error('获取文件预览URL失败:', error)
      throw error
    }
  }

  /**
   * 删除临时文件
   */
  async deleteTemporaryFile(tempFileId) {
    try {
      const response = await this.apiClient.delete(`/api/kyc/files/temporary/${tempFileId}`)
      return response
    } catch (error) {
      console.error('删除临时文件失败:', error)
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

    // 验证必填字段
    if (!formData.name) {
      throw new Error('真实姓名不能为空')
    }
    if (!formData.nationality) {
      throw new Error('国籍不能为空')
    }
    if (!formData.gender) {
      throw new Error('性别不能为空')
    }
    if (!formData.dateOfBirth) {
      throw new Error('出生日期不能为空')
    }
    if (!addressData.country) {
      throw new Error('国家/地区不能为空')
    }
    if (!addressData.area) {
      throw new Error('州/省/郡不能为空')
    }
    if (!addressData.city) {
      throw new Error('城市不能为空')
    }
    if (!addressData.street) {
      throw new Error('详细地址不能为空')
    }

    // 验证文件ID
    if (!documentPhotos.length) {
      throw new Error('证件照片不能为空，至少需要1张')
    }
    if (documentPhotos.length > 3) {
      throw new Error('证件照片最多只能上传3张')
    }
    if (!portraitPhoto) {
      throw new Error('用户单独人像照不能为空')
    }
    if (!holdingDocumentPhoto) {
      throw new Error('用户手持证件人像照不能为空')
    }
    if (!addressProofs.length) {
      throw new Error('地址证明文件不能为空，至少需要1份')
    }
    if (addressProofs.length > 3) {
      throw new Error('地址证明文件最多只能上传3份')
    }

    return {
      // 个人信息
      realName: formData.name,
      nationality: formData.nationality,
      gender: formData.gender,
      birthDate: formData.dateOfBirth,
      
      // 证件信息
      documentType: formData.documentType || 'ID_CARD',
      documentNumber: formData.documentNumber || formData.name + '_' + Date.now(), // 如果没有证件号码，生成一个临时的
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