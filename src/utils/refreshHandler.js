/**
 * 页面刷新处理工具
 * 用于管理页面刷新后的状态恢复
 */

class RefreshHandler {
  constructor() {
    this.isInitialized = false
    this.refreshHandlers = new Map()
  }

  // 初始化刷新处理器
  init() {
    if (this.isInitialized) {
      console.log('⚠️ RefreshHandler 已经初始化')
      return
    }

    console.log('🔄 初始化页面刷新处理器...')
    
    // 监听页面刷新事件
    window.addEventListener('beforeunload', this.handleBeforeUnload.bind(this))
    
    // 检查是否是页面刷新
    this.checkIfPageRefresh()
    
    this.isInitialized = true
    console.log('✅ 页面刷新处理器初始化完成')
  }

  // 检查是否是页面刷新
  checkIfPageRefresh() {
    const navigationEntry = performance.getEntriesByType('navigation')[0]
    if (navigationEntry && navigationEntry.type === 'reload') {
      console.log('🔄 检测到页面刷新')
      this.handlePageRefresh()
    }
  }

  // 处理页面刷新前的事件
  handleBeforeUnload(event) {
    console.log('📝 页面即将刷新，保存当前状态...')
    
    // 保存当前时间戳，用于检测刷新
    sessionStorage.setItem('lastRefreshTime', Date.now().toString())
    
    // 触发所有注册的刷新前处理器
    this.refreshHandlers.forEach((handler, key) => {
      if (handler.beforeRefresh) {
        try {
          handler.beforeRefresh()
        } catch (error) {
          console.error(`❌ 执行刷新前处理器 ${key} 失败:`, error)
        }
      }
    })
  }

  // 处理页面刷新后的事件
  handlePageRefresh() {
    console.log('🔄 处理页面刷新后的状态恢复...')
    
    // 触发所有注册的刷新后处理器
    this.refreshHandlers.forEach((handler, key) => {
      if (handler.afterRefresh) {
        try {
          handler.afterRefresh()
        } catch (error) {
          console.error(`❌ 执行刷新后处理器 ${key} 失败:`, error)
        }
      }
    })
  }

  // 注册刷新处理器
  registerHandler(key, handlers) {
    if (this.refreshHandlers.has(key)) {
      console.warn(`⚠️ 刷新处理器 ${key} 已存在，将被覆盖`)
    }
    
    this.refreshHandlers.set(key, handlers)
    console.log(`📝 注册刷新处理器: ${key}`)
  }

  // 移除刷新处理器
  removeHandler(key) {
    if (this.refreshHandlers.has(key)) {
      this.refreshHandlers.delete(key)
      console.log(`🗑️ 移除刷新处理器: ${key}`)
    }
  }

  // 获取所有处理器
  getHandlers() {
    return Array.from(this.refreshHandlers.keys())
  }

  // 清理所有处理器
  clearHandlers() {
    this.refreshHandlers.clear()
    console.log('🧹 清理所有刷新处理器')
  }

  // 销毁刷新处理器
  destroy() {
    this.clearHandlers()
    window.removeEventListener('beforeunload', this.handleBeforeUnload.bind(this))
    this.isInitialized = false
    console.log('🔌 销毁页面刷新处理器')
  }
}

// 创建全局刷新处理器实例
const refreshHandler = new RefreshHandler()

// 导出刷新处理器
export default refreshHandler

// 如果在浏览器环境中，添加到全局对象
if (typeof window !== 'undefined') {
  window.RefreshHandler = refreshHandler
} 