import React, { forwardRef, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'
import HTMLFlipBook from 'react-pageflip'
import type { Spirit } from '../../types/spirit'
import { SPIRITS } from '../../data/mock/spirits'
import { findAdjacentUnlocked } from '../../utils/findAdjacentUnlockedSpirit'
import {
  BOOK_MAX_WIDTH,
  BOOK_CORNER_BTN_SIZE,
  RIGHT_SECTION_INTRO,
  RIGHT_SECTION_PLANT,
  RIGHT_SECTION_FAVORITES,
  RIGHT_SECTION_INTERACTION,
  RIGHT_SECTION_REWARDS
} from '../../config/archiveLayout'
import './SpiritDetailFlipBook.css'

interface SpiritDetailFlipBookProps {
  spirit: Spirit
  onClose: () => void
  nextId?: string | null
  prevId?: string | null
  onNavigateSpirit: (id: string, options?: { startPage?: 0 | 1 }) => void
  unlockedSet: Set<string>
}

const Page = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(
  ({ children, className }, ref) => {
    return (
      <div ref={ref} className={`spirit-detail-page ${className || ''}`}>
        {children}
      </div>
    )
  }
)

Page.displayName = 'Page'

type FlipBookHandle = {
  pageFlip: () => {
    turnToPage: (page: number) => void
    flipNext: (corner?: 'top' | 'bottom') => void
    flipPrev: (corner?: 'top' | 'bottom') => void
  }
}

// 左页：No.+名称+星星 + 立绘 + 属性表
function SpiritDetailLeftPage({ spirit, onClose }: { spirit: Spirit; onClose: () => void }) {
  const stars = Array.from({ length: 5 }, (_, i) =>
    i < (spirit.starRating || 0) ? '★' : '☆'
  ).join('')

  const handleBackClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <div className="spirit-detail-left">
      {/* 左上角关闭按钮 */}
      <button
        className="detail-corner-btn back-btn"
        onClick={handleBackClick}
        style={{ width: BOOK_CORNER_BTN_SIZE, height: BOOK_CORNER_BTN_SIZE }}
      >
        ✕
      </button>
      <div className="spirit-detail-header">
        <div className="spirit-number">No.{String(spirit.index ?? 1).padStart(2, '0')}</div>
        <div className="spirit-name">{spirit.name}</div>
        <div className="spirit-stars">{stars}</div>
      </div>
      <div className="spirit-illustration-slot">
        {spirit.imageUrl ? (
          <img src={spirit.imageUrl} alt={spirit.name} />
        ) : (
          <div
            className="spirit-illustration-fallback"
            style={{ backgroundColor: spirit.placeholderColor }}
          >
            {spirit.emoji}
          </div>
        )}
      </div>
      <div className="spirit-attr-table">
        <div className="attr-row">
          <span className="attr-label">属性</span>
          <span className="attr-value">{spirit.attribute || '未知'}</span>
        </div>
        <div className="attr-row">
          <span className="attr-label">稀有度</span>
          <span className="attr-value">{'★'.repeat(spirit.starRating || 0)}</span>
        </div>
        <div className="attr-row">
          <span className="attr-label">生态</span>
          <span className="attr-value">{spirit.ecology?.join('、') || '未知'}</span>
        </div>
        <div className="attr-row">
          <span className="attr-label">季节</span>
          <span className="attr-value">{spirit.season || '全年'}</span>
        </div>
        <div className="attr-row">
          <span className="attr-label">天气</span>
          <span className="attr-value">{spirit.weather?.join('、') || '任意'}</span>
        </div>
        <div className="attr-row">
          <span className="attr-label">首次发现</span>
          <span className="attr-value">未知</span>
        </div>
      </div>
    </div>
  )
}

// 右页：介绍 + 植物知识 + 喜好 + 互动 + 奖励
function SpiritDetailRightPage({ spirit }: { spirit: Spirit }) {
  return (
    <div className="spirit-detail-right">
      <div className="right-section intro-section" style={{ height: `${RIGHT_SECTION_INTRO}%` }}>
        <h4 className="section-title">🌸 种种介绍</h4>
        <p className="section-content">{spirit.introduction || '暂无介绍'}</p>
      </div>
      <div className="right-section plant-section" style={{ height: `${RIGHT_SECTION_PLANT}%` }}>
        <h4 className="section-title">🌿 植物知识</h4>
        <p className="section-content">{spirit.plantKnowledge || '暂无信息'}</p>
      </div>
      <div className="right-section favorites-section" style={{ height: `${RIGHT_SECTION_FAVORITES}%` }}>
        <h4 className="section-title">💝 喜欢的东西</h4>
        <div className="favorites-grid">
          {[1, 2, 3].map(i => (
            <div key={i} className="favorite-slot">
              {spirit.favorites?.[i - 1]?.label ?? '－'}
            </div>
          ))}
        </div>
      </div>
      <div className="right-section interaction-section" style={{ height: `${RIGHT_SECTION_INTERACTION}%` }}>
        <h4 className="section-title">📝 互动记录</h4>
        <div className="interaction-stats">
          <div className="stat-item">
            <span className="stat-label">陪伴天数</span>
            <span className="stat-value">{spirit.interactionStats?.days || 0}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">互动次数</span>
            <span className="stat-value">{spirit.interactionCount || 0}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">拍照次数</span>
            <span className="stat-value">{spirit.interactionStats?.photos || 0}</span>
          </div>
        </div>
      </div>
      <div className="right-section rewards-section" style={{ height: `${RIGHT_SECTION_REWARDS}%` }}>
        <h4 className="section-title">🏆 解锁奖励</h4>
        <div className="rewards-progress">
          {[1, 2, 3, 4, 5].map(level => (
            <div key={level} className="reward-level">
              <span className="level-label">Lv.{level}</span>
              <div className="level-bar">
                <div
                  className="level-fill"
                  style={{ width: `${spirit.unlockProgress || 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SpiritDetailFlipBook({
  spirit: initialSpirit,
  onClose,
  nextId: propNextId,
  prevId: propPrevId,
  onNavigateSpirit,
  unlockedSet
}: SpiritDetailFlipBookProps) {
  const flipBookRef = useRef<FlipBookHandle | null>(null)
  const ignoreProgrammaticFlip = useRef(false)
  const lastExternalIdRef = useRef(initialSpirit.id)
  const location = useLocation()
  const [isPortrait, setIsPortrait] = useState(false)
  const [currentPage, setCurrentPage] = useState<number>(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // 本地 state 接管，隔离父 props
  const [localCurrentSpirit, setLocalCurrentSpirit] = useState<Spirit>(initialSpirit)
  const [localNextId, setLocalNextId] = useState<string | null | undefined>(propNextId)
  const [localPrevId, setLocalPrevId] = useState<string | null | undefined>(propPrevId)

  // 从 URL query 获取起始页
  const startPage = (() => {
    const params = new URLSearchParams(location.search)
    return params.get('page') === '1' ? 1 : 0
  })()

  // 当从列表点击不同精灵时（props.id 变化），重置本地 state
  // 仅在非过渡状态下更新，不打断正在进行的跨精灵翻页动画
  React.useLayoutEffect(() => {
    if (initialSpirit.id === lastExternalIdRef.current) return
    if (isTransitioning) return

    lastExternalIdRef.current = initialSpirit.id
    const targetPage = propPrevId ? 2 : startPage
    flushSync(() => {
      setLocalCurrentSpirit(initialSpirit)
      setLocalNextId(propNextId)
      setLocalPrevId(propPrevId)
      setCurrentPage(targetPage)
    })
    ignoreProgrammaticFlip.current = true
    flipBookRef.current?.pageFlip()?.turnToPage(targetPage)
  }, [initialSpirit.id, propNextId, propPrevId, isTransitioning, startPage])

  // 查找下一精灵和上一精灵（基于本地状态）
  const nextSpirit = localNextId ? SPIRITS.find(s => String(s.id) === localNextId) : null
  const prevSpirit = localPrevId ? SPIRITS.find(s => String(s.id) === localPrevId) : null

  // 始终固定渲染 4 页，保持 DOM 稳定
  const totalPages = 4

  // 初始化时处理起始页
  const handleInit = () => {
    // 如果有 prevId，初始显示 current 在 page 2（[prev左, prev右, current左, current右]）
    // 如果没有 prevId，初始显示 current 在 page 0（[current左, current右, next左, next右]）
    const initialPage = propPrevId ? 2 : startPage
    setCurrentPage(initialPage)
    if (flipBookRef.current) {
      ignoreProgrammaticFlip.current = true
      requestAnimationFrame(() => {
        flipBookRef.current?.pageFlip()?.turnToPage(initialPage)
      })
    }
  }

  // 计算单页尺寸
  const pageWidth = Math.min(window.innerWidth * 0.95, BOOK_MAX_WIDTH)
  const pageHeight = Math.round(pageWidth * 5.5 / 4) // 按 4/5.5 比例

  // 响应式：窄屏改为纵向单页
  useEffect(() => {
    const handleResize = () => {
      setIsPortrait(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 向前跨精灵：翻到 page>=2 时处理
  const handleForwardTransition = (_newPage: number, targetSpirit: Spirit) => {
    if (isTransitioning) return
    setIsTransitioning(true)

    // 提前计算新的 next/prev id
    const nextNextId = findAdjacentUnlocked(targetSpirit.id, 'next', unlockedSet, SPIRITS)
    const newPrevId = findAdjacentUnlocked(targetSpirit.id, 'prev', unlockedSet, SPIRITS)
    const targetPage = newPrevId ? 2 : 0

    // 更新 lastExternalIdRef 避免重复重置
    lastExternalIdRef.current = targetSpirit.id

    // 单个 flushSync 同时更新所有状态，避免分开更新导致一帧闪 prev
    flushSync(() => {
      setLocalCurrentSpirit(targetSpirit)
      setLocalNextId(nextNextId)
      setLocalPrevId(newPrevId)
      setCurrentPage(targetPage)
    })

    // DOM 已同步更新，现在跳转页面
    requestAnimationFrame(() => {
      ignoreProgrammaticFlip.current = true
      flipBookRef.current?.pageFlip()?.turnToPage(targetPage)
      onNavigateSpirit(targetSpirit.id, { startPage: 0 })
      setIsTransitioning(false)
    })
  }

  // 向后跨精灵：翻到 page<=0 且来自 prev 区域时处理
  const handleBackwardTransition = (_newPage: number, targetSpirit: Spirit) => {
    if (isTransitioning) return
    setIsTransitioning(true)

    // 提前计算新的 prev/next id
    const prevPrevId = findAdjacentUnlocked(targetSpirit.id, 'prev', unlockedSet, SPIRITS)
    const newNextId = findAdjacentUnlocked(targetSpirit.id, 'next', unlockedSet, SPIRITS)
    const targetPage = prevPrevId ? 2 : 1

    // 更新 lastExternalIdRef 避免重复重置
    lastExternalIdRef.current = targetSpirit.id

    // 单个 flushSync 同时更新所有状态
    flushSync(() => {
      setLocalCurrentSpirit(targetSpirit)
      setLocalPrevId(prevPrevId)
      setLocalNextId(newNextId)
      setCurrentPage(targetPage)
    })

    // DOM 已同步更新，现在跳转页面
    requestAnimationFrame(() => {
      ignoreProgrammaticFlip.current = true
      flipBookRef.current?.pageFlip()?.turnToPage(targetPage)
      onNavigateSpirit(targetSpirit.id, { startPage: targetPage === 2 ? 0 : 1 })
      setIsTransitioning(false)
    })
  }

  // 处理翻页，边界检测触发跨精灵跳转
  const handleFlip = (e: { data: number }) => {
    // 忽略程序化翻页，避免二次触发过渡
    if (ignoreProgrammaticFlip.current) {
      ignoreProgrammaticFlip.current = false
      return
    }

    const newPage = e.data
    const prevPage = currentPage
    setCurrentPage(newPage)

    // 如果翻到了第 2 页（下一精灵的第一页）且有下一精灵，执行跨精灵更新
    if (newPage >= 2 && nextSpirit && !isTransitioning) {
      handleForwardTransition(newPage, nextSpirit)
    }

    // 如果从 current 区域（prevPage >= 2）翻到 page <= 1 且有上一精灵，执行后退
    // 修复：竖屏同精灵内翻页（1→0）prevPage=1，不触发跨精灵后退
    if (newPage <= 1 && prevPage >= 2 && prevSpirit && !isTransitioning) {
      handleBackwardTransition(newPage, prevSpirit)
    }
  }

  const handleNextPage = () => {
    if (!isTransitioning && currentPage < totalPages - 1) {
      flipBookRef.current?.pageFlip()?.flipNext('bottom')
    }
  }

  const handlePrevPage = () => {
    if (!isTransitioning && currentPage > 0) {
      flipBookRef.current?.pageFlip()?.flipPrev('bottom')
    }
  }

  // 处理前进按钮点击 - 永远调用 flipNext，由边界检测处理跨精灵
  const handleNextClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    handleNextPage()
  }

  // 处理后退按钮点击 - 永远调用 flipPrev，由边界检测处理跨精灵
  const handlePrevClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    handlePrevPage()
  }

  // 计算书本容器宽度
  const bookContainerWidth = isPortrait ? pageWidth : pageWidth * 2

  // 渲染页数：始终固定渲染 4 页，保持 DOM 稳定
  // 当有 prevSpirit 时结构为：
  // Page0-1: prev精灵（左/右）
  // Page2-3: current精灵（左/右）
  // 当没有 prevSpirit 但有 nextSpirit 时结构为：
  // Page0-1: current精灵（左/右）
  // Page2-3: next精灵（左/右）
  const renderPages = () => {
    // 始终预渲染 4 页，保证 HTMLFlipBook 不会重建
    const pages = [
      <Page key="page0">
        {prevSpirit ? (
          <SpiritDetailLeftPage spirit={prevSpirit} onClose={onClose} />
        ) : (
          <SpiritDetailLeftPage spirit={localCurrentSpirit} onClose={onClose} />
        )}
      </Page>,
      <Page key="page1" className="spirit-detail-right-page">
        {prevSpirit ? (
          <SpiritDetailRightPage spirit={prevSpirit} />
        ) : (
          <SpiritDetailRightPage spirit={localCurrentSpirit} />
        )}
      </Page>,
      <Page key="page2">
        {prevSpirit ? (
          <SpiritDetailLeftPage spirit={localCurrentSpirit} onClose={onClose} />
        ) : nextSpirit ? (
          <SpiritDetailLeftPage spirit={nextSpirit} onClose={onClose} />
        ) : (
          <div className="spirit-detail-left"></div>
        )}
      </Page>,
      <Page key="page3" className="spirit-detail-right-page">
        {prevSpirit ? (
          <SpiritDetailRightPage spirit={localCurrentSpirit} />
        ) : nextSpirit ? (
          <SpiritDetailRightPage spirit={nextSpirit} />
        ) : (
          <div className="spirit-detail-right"></div>
        )}
      </Page>
    ]

    return pages
  }

  // 按钮显示规则
  const showPrevButton = (() => {
    if (isPortrait) {
      // 竖屏：有上一页可翻就显示 或 有 prevId 可跳转
      return currentPage > 0 || (currentPage === 0 && localPrevId)
    } else {
      // 横屏：有 prevId 就显示
      return !!localPrevId
    }
  })()

  const showNextButton = (() => {
    if (isPortrait) {
      // 竖屏：还有页可翻就显示 或 有 nextId 可跳转
      return currentPage < totalPages - 1 || (currentPage === totalPages - 1 && localNextId)
    } else {
      // 横屏：有 nextId 就显示
      return !!localNextId
    }
  })()

  return (
    <div className="spirit-detail-flipbook-container">
      <div
        className="spirit-detail-book-wrapper"
        style={{ width: bookContainerWidth, height: pageHeight }}
        onClick={e => e.stopPropagation()}
      >
        <HTMLFlipBook
          ref={flipBookRef}
          width={pageWidth}
          height={pageHeight}
          size="fixed"
          showCover={false}
          drawShadow={true}
          flippingTime={800}
          usePortrait={isPortrait}
          minWidth={200}
          maxWidth={BOOK_MAX_WIDTH}
          minHeight={300}
          maxHeight={pageHeight}
          mobileScrollSupport={true}
          clickEventForward={true}
          swipeDistance={30}
          onFlip={handleFlip}
          onInit={handleInit}
          startPage={propPrevId ? 2 : startPage}
          startZIndex={0}
          autoSize={false}
          maxShadowOpacity={1}
          useMouseEvents={true}
          showPageCorners={false}
          disableFlipByClick={false}
          className=""
          style={{}}
        >
          {renderPages()}
        </HTMLFlipBook>

        {/* 固定翻页控制层 - ← 在左下，→ 在右下，永远固定在书本上 */}
        <div className="detail-flip-controls">
          {showPrevButton && (
            <button
              className="detail-corner-btn prev-btn"
              onClick={handlePrevClick}
              style={{ width: BOOK_CORNER_BTN_SIZE, height: BOOK_CORNER_BTN_SIZE }}
              disabled={isTransitioning}
            >
              ←
            </button>
          )}
          {showNextButton && (
            <button
              className="detail-corner-btn next-btn"
              onClick={handleNextClick}
              style={{ width: BOOK_CORNER_BTN_SIZE, height: BOOK_CORNER_BTN_SIZE }}
              disabled={isTransitioning}
            >
              →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}