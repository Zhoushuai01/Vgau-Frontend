import { onMounted, onBeforeUnmount } from 'vue'

/**
 * 滚动位置记忆功能
 * @param {string} pageKey - 页面唯一标识键，用于区分不同页面的滚动位置
 * @param {boolean} autoRestore - 是否自动恢复滚动位置，默认为true
 * @returns {Object} 包含保存和恢复滚动位置方法的对象
 */
export function useScrollMemory(pageKey, autoRestore = true) {
  // 保存滚动位置
  const saveScrollPosition = () => {
    sessionStorage.setItem(`${pageKey}-scroll-position`, window.scrollY.toString())
  }

  // 恢复滚动位置
  const restoreScrollPosition = () => {
    const savedPosition = sessionStorage.getItem(`${pageKey}-scroll-position`)
    if (savedPosition) {
      window.scrollTo(0, parseInt(savedPosition))
    }
  }

  // 清除滚动位置
  const clearScrollPosition = () => {
    sessionStorage.removeItem(`${pageKey}-scroll-position`)
  }

  // 滚动到顶部
  const scrollToTop = () => {
    window.scrollTo(0, 0)
    clearScrollPosition()
  }

  // 滚动到底部
  const scrollToBottom = () => {
    window.scrollTo(0, document.body.scrollHeight)
  }

  // 滚动到指定位置
  const scrollToPosition = (position) => {
    window.scrollTo(0, position)
  }

  // 获取当前滚动位置
  const getCurrentScrollPosition = () => {
    return window.scrollY
  }

  // 设置滚动位置
  const setScrollPosition = (position) => {
    sessionStorage.setItem(`${pageKey}-scroll-position`, position.toString())
  }

  // 自动设置生命周期钩子
  if (autoRestore) {
    onMounted(() => {
      restoreScrollPosition()
      window.addEventListener('scroll', saveScrollPosition)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', saveScrollPosition)
    })
  }

  return {
    saveScrollPosition,
    restoreScrollPosition,
    clearScrollPosition,
    scrollToTop,
    scrollToBottom,
    scrollToPosition,
    getCurrentScrollPosition,
    setScrollPosition
  }
}

/**
 * 手动设置滚动记忆的生命周期钩子
 * @param {string} pageKey - 页面唯一标识键
 * @param {Function} onSave - 保存滚动位置时的回调函数
 * @param {Function} onRestore - 恢复滚动位置时的回调函数
 */
export function setupScrollMemory(pageKey, onSave, onRestore) {
  const saveScrollPosition = () => {
    const position = window.scrollY
    sessionStorage.setItem(`${pageKey}-scroll-position`, position.toString())
    if (onSave) onSave(position)
  }

  const restoreScrollPosition = () => {
    const savedPosition = sessionStorage.getItem(`${pageKey}-scroll-position`)
    if (savedPosition) {
      const position = parseInt(savedPosition)
      window.scrollTo(0, position)
      if (onRestore) onRestore(position)
    }
  }

  onMounted(() => {
    restoreScrollPosition()
    window.addEventListener('scroll', saveScrollPosition)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', saveScrollPosition)
  })

  return {
    saveScrollPosition,
    restoreScrollPosition
  }
} 