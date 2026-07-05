// 图鉴布局配置常量
// 所有尺寸集中在此文件，CSS 用 var(--xxx) 引用，方便 UI 后续换图

// ===== 首页（对照图鉴2）=====
export const SPIRITS_PER_PAGE = 9          // 3×3，不是 6
export const GRID_COLS = 3
export const GRID_ROWS = 3
// 以 390px 宽手机为基准（设计稿比例）
export const SIDEBAR_WIDTH = 72            // px，约 18% 内容区
export const SIDEBAR_GRID_GAP = 20         // 侧栏与网格面板间距
export const FILTER_BTN_GAP = 14           // 筛选按钮之间间距
export const CONTENT_MAX_WIDTH = 430       // 整页内容最大宽
export const CONTENT_MAX_WIDTH_MOBILE = 430
export const CONTENT_MAX_WIDTH_DESKTOP = 720
export const DESKTOP_BREAKPOINT = 768
export const CONTENT_PADDING_X = 12
export const GRID_GAP = 10                 // 格间距，设计稿约 2.5% 格宽
export const CARD_BORDER_RADIUS = 14
export const CARD_PADDING = 8
export const CARD_NUMBER_SIZE = 28         // 左上角序号圆
export const CARD_IMAGE_RATIO = '1 / 1'    // 头像区正方形
export const CARD_NAME_HEIGHT = 20         // 名称行
export const CARD_STAR_HEIGHT = 16         // 星星行
// 整卡高约 = 宽 × 1.25（图鉴2目测：图 1:1 + 文字区约 25%）
export const CARD_ASPECT_RATIO = '1 / 1.25'
// 首页主内容区（图鉴2 米色面板）
export const LIST_PANEL_WIDTH_PERCENT = 94 // 相对视口
export const LIST_PANEL_BORDER_RADIUS = 18
export const LIST_PANEL_PADDING = 12

// ===== 顶部栏（图鉴1/2）=====
export const TOPBAR_HEIGHT = 56
export const TOPBAR_BTN_SIZE = 44          // 返回圆钮
export const PROGRESS_BOX_WIDTH = 160      // 「已发现 4/9」横幅，比现有 120px 宽
export const PROGRESS_BOX_HEIGHT = 28

// ===== 详情书籍（对照图鉴3/4）=====
export const BOOK_MAX_WIDTH = 400          // 单页宽（摊开书总宽 ≈ 800，移动端见响应式）
export const BOOK_SPREAD_RATIO = '16 / 11' // 摊开书宽高比（图鉴3）
export const BOOK_PAGE_RATIO = '4 / 5.5'   // 单页高宽比
export const BOOK_SPINE_WIDTH = 20         // 中缝书脊
export const BOOK_SIDE_TAB_WIDTH = 36      // 右侧竖 Tab（信息/故事/记录/奖励）
export const BOOK_CORNER_BTN_SIZE = 44     // 翻页/返回方钮
// 左页（图鉴3 左页）
export const LEFT_ILLUSTRATION_RATIO = '3 / 4'  // 立绘区占左页约 55% 高
export const LEFT_ATTR_TABLE_HEIGHT_PERCENT = 28 // 底部属性表
// 右页区块高度比例（图鉴3 右页，自上而下）
export const RIGHT_SECTION_INTRO = 18      // %
export const RIGHT_SECTION_PLANT = 14
export const RIGHT_SECTION_FAVORITES = 22
export const RIGHT_SECTION_INTERACTION = 18
export const RIGHT_SECTION_REWARDS = 22
// 图鉴4 第二页
export const PAGE2_ATTR_GRID_COLS = 2      // 属性 2×2 卡片
export const PAGE2_CARD_GAP = 8