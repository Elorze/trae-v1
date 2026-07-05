// 图鉴主题颜色配置 - 同事换UI主要改这个文件
// 所有颜色会注入到 CSS 变量，组件中通过 var(--xxx) 使用

export const ARCHIVE_BG_GRADIENT = 'linear-gradient(135deg, #fdf2e9 0%, #fde2e4 100%)'
export const ARCHIVE_BG_SOLID = '#fef5f1'

// 面板和卡片
export const SIDEBAR_BG = 'rgba(255, 255, 255, 0.85)'
export const CARD_BG = 'rgba(255, 255, 255, 0.9)'
export const CARD_LOCKED_BG = 'rgba(200, 200, 200, 0.3)'
export const CARD_BORDER = 'rgba(220, 180, 180, 0.5)'
export const CARD_SHADOW = '0 4px 12px rgba(180, 140, 140, 0.15)'

// 筛选按钮
export const FILTER_BTN_DEFAULT_BG = 'rgba(255, 255, 255, 0.6)'
export const FILTER_BTN_DEFAULT_TEXT = '#886666'
export const FILTER_BTN_ACTIVE_BG = '#f8b1c2'
export const FILTER_BTN_ACTIVE_TEXT = '#ffffff'

// 详情书
export const BOOK_PAGE_BG = '#fbf9f6'
export const BOOK_PAGE_BORDER = '#e8d8d0'
export const BOOK_SPINE = '#d8b8a8'
export const BOOK_SHADOW = 'rgba(120, 80, 80, 0.25)'

// 文字颜色
export const TEXT_PRIMARY = '#5a4a42'
export const TEXT_SECONDARY = '#8a7a72'

export const HEADER_TITLE = '#6b5b52'
export const SECTION_TITLE = '#a07868'
export const PAGE_NUMBER = '#b8a090'

// 状态色
export const STAR_COLOR = '#ffc857'
export const LOCKED_GRAY = '#b0a8a0'
export const UNLOCKED_BADGE = '#a8d0a0'
export const NUMBER_DOT_BG = '#f0e0d6'
export const NUMBER_DOT_TEXT = '#8a7a72'

// 按钮和进度条
export const NAV_BTN_BG = 'rgba(255, 255, 255, 0.8)'
export const NAV_BTN_HOVER = '#f8b1c2'
export const NAV_BTN_TEXT = '#6b5b52'
export const PROGRESS_BG = '#e8e0d8'
export const PROGRESS_FILL = 'linear-gradient(90deg, #b8e0a8 0%, #a0d090 100%)'

// 装饰元素
export const DIVIDER_COLOR = 'rgba(200, 180, 180, 0.3)'

// 注入 CSS 变量到根节点
export function injectArchiveTheme() {
  const root = document.documentElement
  root.style.setProperty('--archive-bg-gradient', ARCHIVE_BG_GRADIENT)
  root.style.setProperty('--archive-bg-solid', ARCHIVE_BG_SOLID)
  root.style.setProperty('--sidebar-bg', SIDEBAR_BG)
  root.style.setProperty('--card-bg', CARD_BG)
  root.style.setProperty('--card-locked-bg', CARD_LOCKED_BG)
  root.style.setProperty('--card-border', CARD_BORDER)
  root.style.setProperty('--card-shadow', CARD_SHADOW)
  root.style.setProperty('--filter-btn-default-bg', FILTER_BTN_DEFAULT_BG)
  root.style.setProperty('--filter-btn-default-text', FILTER_BTN_DEFAULT_TEXT)
  root.style.setProperty('--filter-btn-active-bg', FILTER_BTN_ACTIVE_BG)
  root.style.setProperty('--filter-btn-active-text', FILTER_BTN_ACTIVE_TEXT)
  root.style.setProperty('--book-page-bg', BOOK_PAGE_BG)
  root.style.setProperty('--book-page-border', BOOK_PAGE_BORDER)
  root.style.setProperty('--book-spine', BOOK_SPINE)
  root.style.setProperty('--book-shadow', BOOK_SHADOW)
  root.style.setProperty('--text-primary', TEXT_PRIMARY)
  root.style.setProperty('--text-secondary', TEXT_SECONDARY)
  root.style.setProperty('--header-title', HEADER_TITLE)
  root.style.setProperty('--section-title', SECTION_TITLE)
  root.style.setProperty('--page-number', PAGE_NUMBER)
  root.style.setProperty('--star-color', STAR_COLOR)
  root.style.setProperty('--locked-gray', LOCKED_GRAY)
  root.style.setProperty('--unlocked-badge', UNLOCKED_BADGE)
  root.style.setProperty('--number-dot-bg', NUMBER_DOT_BG)
  root.style.setProperty('--number-dot-text', NUMBER_DOT_TEXT)
  root.style.setProperty('--nav-btn-bg', NAV_BTN_BG)
  root.style.setProperty('--nav-btn-hover', NAV_BTN_HOVER)
  root.style.setProperty('--nav-btn-text', NAV_BTN_TEXT)
  root.style.setProperty('--progress-bg', PROGRESS_BG)
  root.style.setProperty('--progress-fill', PROGRESS_FILL)
  root.style.setProperty('--divider-color', DIVIDER_COLOR)
}