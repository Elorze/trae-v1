export interface BuildingConfig {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  placeholderColor: number
  route: string
}

export const BUILDINGS: BuildingConfig[] = [
  {
    id: 'garden',
    name: '花园',
    x: 150,
    y: 280,
    width: 80,
    height: 80,
    placeholderColor: 0x4ade80,
    route: '/garden',
  },
  {
    id: 'tavern',
    name: '酒馆',
    x: 350,
    y: 280,
    width: 80,
    height: 80,
    placeholderColor: 0xa16207,
    route: '/tavern',
  },
  {
    id: 'weather',
    name: '天气站',
    x: 550,
    y: 280,
    width: 80,
    height: 80,
    placeholderColor: 0x60a5fa,
    route: '/weather',
  },
  {
    id: 'archive',
    name: '图鉴',
    x: 750,
    y: 280,
    width: 80,
    height: 80,
    placeholderColor: 0x9ca3af,
    route: '/archive',
  },
]