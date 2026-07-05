import Phaser from 'phaser'

const PLAYER_SPEED = 200
const PLAYER_SIZE = 32
const PLAY_AREA = { x: 450, y: 300, width: 860, height: 560 }

type WasdKeys = {
  W: Phaser.Input.Keyboard.Key
  A: Phaser.Input.Keyboard.Key
  S: Phaser.Input.Keyboard.Key
  D: Phaser.Input.Keyboard.Key
}

import { BUILDINGS } from '../data/buildings'
import type { BuildingConfig } from '../data/buildings'

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle
  private playerBody!: Phaser.Physics.Arcade.Body
  private wasd!: WasdKeys
  private interactKey!: Phaser.Input.Keyboard.Key
  private buildingZones: Phaser.GameObjects.Zone[] = []
  private proximityHints: Phaser.GameObjects.Text[] = []
  private proximityThreshold = 100
  private currentNearbyBuilding: BuildingConfig | null = null

  constructor() {
    super({ key: 'WorldScene' })
  }

  create() {
    this.cameras.main.setBackgroundColor('#1a1a2e')

    // 添加绿色半透明草地矩形
    this.add
      .rectangle(PLAY_AREA.x, PLAY_AREA.y, PLAY_AREA.width, PLAY_AREA.height, 0x166534, 0.3)
      .setStrokeStyle(2, 0x22c55e, 0.5)

    // 绘制建筑占位符
    BUILDINGS.forEach(building => {
      // 绘制彩色矩形
      this.add.rectangle(
        building.x,
        building.y,
        building.width,
        building.height,
        building.placeholderColor,
        0.8
      )
        .setStrokeStyle(2, 0xffffff, 0.5)
        .setInteractive()
        .on('pointerdown', () => this.enterBuilding(building));

      // 绘制建筑名称
      this.add.text(
        building.x,
        building.y,
        building.name,
        {
          fontSize: '16px',
          color: '#ffffff',
          fontFamily: 'Arial'
        }
      )
        .setOrigin(0.5);

      // 创建接近检测区域
      const zone = this.add.zone(building.x, building.y, building.width + this.proximityThreshold * 2, building.height + this.proximityThreshold * 2)
      this.physics.world.enable(zone)
      this.buildingZones.push(zone)

      // 创建「按 E 进入」提示文字
      const hint = this.add.text(
        building.x,
        building.y - building.height / 2 - 30,
        '按 E 进入',
        {
          fontSize: '18px',
          color: '#ffffff',
          fontFamily: 'Arial',
          backgroundColor: '#00000088',
          padding: { x: 8, y: 4 }
        }
      )
        .setOrigin(0.5)
        .setVisible(false)
        .setDepth(10)
      this.proximityHints.push(hint)
    });

    // 设置物理世界边界
    this.physics.world.setBounds(
      PLAY_AREA.x - PLAY_AREA.width / 2,
      PLAY_AREA.y - PLAY_AREA.height / 2,
      PLAY_AREA.width,
      PLAY_AREA.height,
    )

    // 创建玩家
    this.createPlayer()
    this.setupInput()
  }

  update() {
    this.updatePlayerMovement()
    this.updateProximityHints()
    this.handleInteractKey()
  }

  private createPlayer() {
    this.player = this.add.rectangle(
      PLAY_AREA.x,
      PLAY_AREA.y + 80,
      PLAYER_SIZE,
      PLAYER_SIZE,
      0x3b82f6,
    )
    this.player.setDepth(5)
    this.physics.add.existing(this.player)
    this.playerBody = this.player.body as Phaser.Physics.Arcade.Body
    this.playerBody.setCollideWorldBounds(true)
  }

  private setupInput() {
    this.wasd = this.input.keyboard!.addKeys('W,S,A,D') as WasdKeys
    this.interactKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.E)
  }

  private updatePlayerMovement() {
    let vx = 0
    let vy = 0

    if (this.wasd.W.isDown) vy -= 1
    if (this.wasd.S.isDown) vy += 1
    if (this.wasd.A.isDown) vx -= 1
    if (this.wasd.D.isDown) vx += 1

    if (vx !== 0 && vy !== 0) {
      const scale = PLAYER_SPEED / Math.sqrt(2)
      this.playerBody.setVelocity(vx * scale, vy * scale)
    } else {
      this.playerBody.setVelocity(vx * PLAYER_SPEED, vy * PLAYER_SPEED)
    }
  }

  private updateProximityHints() {
    const playerX = this.player.x
    const playerY = this.player.y
    this.currentNearbyBuilding = null

    this.buildingZones.forEach((zone, index) => {
      const distance = Phaser.Math.Distance.Between(
        playerX,
        playerY,
        zone.x,
        zone.y
      )

      if (distance < this.proximityThreshold) {
        this.proximityHints[index].setVisible(true)
        this.currentNearbyBuilding = BUILDINGS[index]
      } else {
        this.proximityHints[index].setVisible(false)
      }
    })
  }

  private handleInteractKey() {
    if (this.interactKey && Phaser.Input.Keyboard.JustDown(this.interactKey) && this.currentNearbyBuilding) {
      this.enterBuilding(this.currentNearbyBuilding)
    }
  }

  private enterBuilding(building: BuildingConfig) {
    this.game.events.emit('enter-building', building.route)
  }
}