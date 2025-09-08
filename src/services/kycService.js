import { api } from '../utils/ApiClient.js'

class KYCService {
  constructor() {
    this.apiClient = api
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
      console.log('📁 开始文件上传:', {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        kycFileType: fileType,
        description: description
      })

      // 文件大小验证
      if (file.size > 50 * 1024 * 1024) { // 50MB
        throw new Error('文件大小不能超过50MB')
      }

      // 文件类型验证
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf']
      if (!allowedTypes.includes(file.type)) {
        throw new Error('不支持的文件类型，请上传图片或PDF文件')
      }

      const formData = new FormData()
      formData.append('file', file)

      // 根据API文档，似乎不需要查询参数，先尝试简单上传
      const uploadUrl = `/api/kyc/files/direct-upload`
      console.log('📤 上传URL:', uploadUrl)

      console.log('📤 开始上传文件...')
      console.log('📤 FormData内容:')
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1])
      }
      
      const response = await this.apiClient.upload(uploadUrl, formData)
      
      console.log('📥 上传响应:', response)
      
      // 确保返回正确的文件ID结构
      if (response.success && response.data) {
        const result = {
          success: true,
          data: {
            tempFileId: response.data.tempFileId || response.data.fileId,
            fileId: response.data.tempFileId || response.data.fileId,
            fileName: response.data.fileName || file.name,
            fileSize: response.data.fileSize || file.size,
            uploadTime: response.data.uploadTime || new Date().toISOString()
          }
        }
        console.log('✅ 文件上传成功:', result)
        return result
      } else {
        console.error('❌ 上传失败，服务器响应:', response)
        throw new Error(response.message || '文件上传失败')
      }
    } catch (error) {
      console.error('❌ 文件上传异常:', error)
      
      // 提供更详细的错误信息
      if (error.code === 'NETWORK_ERROR') {
        throw new Error('网络连接失败，请检查网络设置')
      } else if (error.code === 'UNAUTHORIZED') {
        throw new Error('未授权，请重新登录')
      } else if (error.code === 'BAD_REQUEST') {
        throw new Error('请求参数错误: ' + (error.message || '请检查文件格式和大小'))
      } else if (error.message.includes('413')) {
        throw new Error('文件太大，请选择较小的文件')
      } else if (error.message.includes('415')) {
        throw new Error('不支持的文件类型')
      } else {
        throw new Error('文件上传失败: ' + (error.message || '未知错误'))
      }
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
   * 获取国籍代码列表
   */
  async getNationalityCodes() {
    try {
      console.log('🌍 KYCService: 调用国籍API...')
      const response = await this.apiClient.get('/api/nationality/codes')
      console.log('🌍 KYCService: API响应:', response)
      return response
    } catch (error) {
      console.error('❌ KYCService: 获取国籍代码列表失败:', error)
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
      console.log('📤 KYCService: 开始提交申请...')
      console.log('📄 申请数据:', applicationData)
      
      const response = await this.apiClient.post('/api/kyc/application', applicationData)
      console.log('📥 KYCService: 提交响应:', response)
      
      return response
    } catch (error) {
      console.error('❌ KYCService: 申请提交失败:', error)
      
      // 提供更详细的错误信息
      if (error.message && error.message.includes('临时文件不存在或已失效')) {
        throw new Error('文件已过期，请重新上传文件后再次提交')
      } else if (error.code === 'NETWORK_ERROR') {
        throw new Error('网络连接失败，请检查网络设置')
      } else if (error.code === 'UNAUTHORIZED') {
        throw new Error('未授权，请重新登录')
      } else if (error.code === 'BAD_REQUEST') {
        throw new Error('请求参数错误: ' + (error.message || '请检查所有必填字段'))
      } else {
        throw new Error('KYC申请提交失败: ' + (error.message || '未知错误'))
      }
    }
  }

  /**
   * 构建KYC申请数据
   */
  buildApplicationData(formData, addressData, documentFiles, handheldFiles, addressFiles = [], businessLicenseFileIds = []) {
    console.log('🔍 开始构建KYC申请数据...')
    console.log('📄 表单数据:', formData)
    console.log('🏠 地址数据:', addressData)
    console.log('📁 证件文件:', documentFiles)
    console.log('🤳 手持证件文件:', handheldFiles)
    console.log('📋 地址证明文件:', addressFiles)
    console.log('🏢 营业执照临时文件ID:', businessLicenseFileIds)

    // 按文件类型分组
    const documentPhotos = documentFiles.map(f => f.fileId)
    const holdingDocumentPhoto = handheldFiles.length > 0 ? handheldFiles[0].fileId : null
    const addressProofs = addressFiles.filter(f => f.type === 'ADDRESS_PROOF').map(f => f.fileId)

    console.log('📊 文件ID统计:', {
      documentPhotos: documentPhotos.length,
      holdingDocumentPhoto: !!holdingDocumentPhoto,
      addressProofs: addressProofs.length
    })

    // 验证文件ID格式
    const validateFileId = (fileId) => {
      return fileId && typeof fileId === 'string' && fileId.length > 0
    }

    // 验证所有文件ID
    const invalidDocumentPhotos = documentPhotos.filter(id => !validateFileId(id))
    if (invalidDocumentPhotos.length > 0) {
      throw new Error('证件照片文件ID无效，请重新上传')
    }

    if (!validateFileId(holdingDocumentPhoto)) {
      throw new Error('手持证件照片文件ID无效，请重新上传')
    }

    const invalidAddressProofs = addressProofs.filter(id => !validateFileId(id))
    if (invalidAddressProofs.length > 0) {
      throw new Error('地址证明文件ID无效，请重新上传')
    }

    // 验证必填字段
    if (!formData.name) {
      throw new Error('真实姓名不能为空')
    }
    if (!formData.nationality) {
      throw new Error('国籍不能为空')
    }
    // 验证国籍代码格式（2-3位大写字母）
    if (!/^[A-Z]{2,3}$/.test(formData.nationality)) {
      throw new Error('国籍代码格式错误')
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
    // 验证国家代码格式（2-3位大写字母）
    if (!/^[A-Z]{2,3}$/.test(addressData.country)) {
      throw new Error('国家代码格式错误')
    }
    if (!addressData.province) {
      throw new Error('州/省/郡不能为空')
    }
    if (!addressData.city) {
      throw new Error('城市不能为空')
    }
    if (!addressData.street) {
      throw new Error('详细地址不能为空')
    }
    if (!addressData.postalCode) {
      throw new Error('邮政编码不能为空')
    }

    // 验证文件数量
    if (!documentPhotos.length) {
      throw new Error('证件照片不能为空，至少需要1张')
    }
    if (documentPhotos.length > 3) {
      throw new Error('证件照片最多只能上传3张')
    }

    if (!holdingDocumentPhoto) {
      throw new Error('用户手持证件人像照不能为空')
    }
    // 手持证件照片只能有1张
    if (handheldFiles.length > 1) {
      throw new Error('用户手持证件人像照只能上传1张')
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
      nationality: formData.nationality, // 现在发送的是ISO3166国家代码
      gender: formData.gender, // 直接使用下拉框的值，已经是 MALE/FEMALE/OTHER
      birthDate: formData.dateOfBirth,
      
      // 证件信息
      documentType: formData.documentType || 'ID_CARD',
      documentNumber: formData.documentNumber && formData.documentNumber.trim() 
        ? formData.documentNumber.trim() 
        : '', // 如果用户输入了证件号码就使用，否则为空
      otherDocumentDescription: formData.otherDocumentDescription,
      
      // 地址信息
      countryRegion: addressData.country, // 现在发送的是ISO3166国家代码
      stateProvince: addressData.province,
      city: addressData.city,
      postalCode: addressData.postalCode || '',
      addressLine: addressData.street,
      
      // 文件ID
      documentPhotoFileIds: documentPhotos,
      holdingDocumentPhotoFileId: holdingDocumentPhoto,
      addressProofFileIds: addressProofs,
      // 营业执照
      businessLicenseFileIds: Array.isArray(businessLicenseFileIds) ? businessLicenseFileIds : []
    }
  }
}

const kycService = new KYCService()
export default kycService 