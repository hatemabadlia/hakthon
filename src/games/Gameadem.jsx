// games/PhaserGame.jsx
import { useEffect, useRef, useState } from 'react';

export default function PhaserGame() {
  const gameRef = useRef(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [playerName, setPlayerName] = useState('');
  const [difficulty, setDifficulty] = useState('pro');

  useEffect(() => {
    if (showWelcome) return;

    // Dynamic import of Phaser
    import('phaser').then((PhaserModule) => {
      const Phaser = PhaserModule.default;

      // ============================================================
      // SOUND FX - Procedural Audio
      // ============================================================
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const playTone = (frequency, type, duration, vol = 0.2) => {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      };

      const SoundFX = {
        ambientInterval: null,
        ambient: (baseVol = 0.4) => {
          if (SoundFX.ambientInterval) clearInterval(SoundFX.ambientInterval);
          SoundFX.ambientInterval = setInterval(() => {
            playTone(Math.random() * 40 + 40, 'sawtooth', 3.0 + Math.random() * 2, baseVol * 0.15);
            if (Math.random() > 0.6) {
              setTimeout(() => playTone(30 + Math.random() * 20, 'square', 1.5, baseVol * 0.2), Math.random() * 2000);
            }
          }, 4500);
        },
        stopAmbient: () => { if (SoundFX.ambientInterval) { clearInterval(SoundFX.ambientInterval); SoundFX.ambientInterval = null; } },
        alert: () => { playTone(400, 'square', 0.1, 0.3); setTimeout(() => playTone(600, 'square', 0.1, 0.3), 100); },
        collect: () => { playTone(600, 'sine', 0.2, 0.3); setTimeout(() => playTone(800, 'sine', 0.3, 0.3), 100); setTimeout(() => playTone(1200, 'sine', 0.4, 0.3), 200); },
        death: () => { playTone(150, 'sawtooth', 0.2, 0.4); setTimeout(() => playTone(120, 'square', 0.2, 0.45), 150); setTimeout(() => playTone(80, 'sawtooth', 0.6, 0.5), 300); },
        victory: () => { [440, 554, 659, 880].forEach((f, i) => { setTimeout(() => playTone(f, 'sine', 0.4, 0.3), i * 200); }); setTimeout(() => playTone(880, 'sine', 1.0, 0.4), 800); },
        storyOpen: () => { playTone(350, 'sine', 0.5, 0.2); setTimeout(() => playTone(500, 'sine', 1.0, 0.2), 200); }
      };

      // ============================================================
      // HISTORICAL DATA
      // ============================================================
      const HISTORICAL_MESSAGES = [
        { title: "1 / 6", text: "في الثامن من ماي عام 1945، وبينما كانت شعوب الأرض تحتفل... يُتبع لكشف القصة", color: "#d2a03c" },
        { title: "2 / 6", text: "خرج أبناء الجزائر في حشود سلمية تملأ الشوارع، حاملين آمالهم... يُتبع لكشف القصة", color: "#d2a03c" },
        { title: "3 / 6", text: "كانت حناجرهم تصدح بحب الوطن، وأياديهم ترفع العلم الجزائري... يُتبع لكشف القصة", color: "#d2a03c" },
        { title: "4 / 6", text: "لكن الرد الاستعماري كان مروعاً وخالياً من أي رحمة... يُتبع لكشف القصة", color: "#d2a03c" },
        { title: "5 / 6", text: "تحولت شوارع سطيف وقالمة وخراطة إلى أنهار من الدماء البريئة... يُتبع لكشف القصة", color: "#d2a03c" },
        { title: "6 / 6", text: "من رحم ذلك الألم، ولدت شرارة الوعي المطلق... اقرأ القصة الكاملة بالنهاية!", color: "#d2a03c" }
      ];

      const FULL_STORY = `في الثامن من ماي عام 1945، وبينما كانت شعوب الأرض تحتفل بانقشاع غبار الحرب العالمية الثانية وتهلل للحرية، خرج أبناء الجزائر في حشود سلمية تملأ الشوارع، حاملين آمالهم وأحلامهم باستقلال طال انتظاره.

كانت حناجرهم تصدح بحب الوطن، وأياديهم ترفع العلم الجزائري عالياً للمرة الأولى. لكن الرد الاستعماري كان مروعاً وخالياً من أي رحمة؛ فقد واجهوا تلك الصدور العارية بوابل من الرصاص الذي أطفأ نور الحياة في عيون الآلاف.

تحولت شوارع سطيف وقالمة وخراطة إلى أنهار من الدماء البريئة. لم تكن مجرد أحداث عابرة، بل كانت إبادة جماعية حفرت جرحاً غائراً في قلب الأمة، وسلبت أرواح عشرات الآلاف من الشهداء الذين ارتقوا دفاعاً عن كرامتهم.

من رحم ذلك الألم، ومن وسط الرماد والدماء، ولدت شرارة الوعي المطلق. أدرك الشعب الجزائري أن الحرية لا تُوهب بل تُنتزع، لتكون تلك الدماء الطاهرة هي الوقود الأول الذي أشعل لهيب ثورة التحرير المجيدة.

لن تُنسى هذه المأساة… وستبقى الحقيقة حية في ذاكرة الأجيال.`;

      // ============================================================
      // MAZE LAYOUT
      // ============================================================
      const MAZE = [
        "111111111111111111111111111111",
        "100000100000000010000000000001",
        "101110101111111010111110111101",
        "101000000000001000000010100001",
        "101011111011101111101010101101",
        "100010000010000000101000001001",
        "111010111110111110101111111011",
        "100000000000000000100000000001",
        "101111101111111110111111111011",
        "101000101000000000000010000001",
        "101010101011111011111010111101",
        "100010001000001010001010100001",
        "111111101111101010101010101111",
        "100000000000101000100010000001",
        "101111111110101111111111111011",
        "101000000010100000000000001001",
        "101011111010111111101111101101",
        "100010000010000000100000100001",
        "111111111111111111111111111111"
      ];
      
      const TSIZE = 40;
      const ROWS = MAZE.length;
      const COLS = MAZE[0].length;
      const WW = COLS * TSIZE;
      const WH = ROWS * TSIZE;
      const CW = 1200, CH = 600;
      const MM_W = 200, MM_H = 126;
      const MM_X = 975, MM_Y = 50;
      const MM_SX = MM_W / WW, MM_SY = MM_H / WH;
      
      const MSG_POS = [
        { x: 3 * TSIZE + 20, y: 1 * TSIZE + 20 },
        { x: 13 * TSIZE + 20, y: 3 * TSIZE + 20 },
        { x: 27 * TSIZE + 20, y: 7 * TSIZE + 20 },
        { x: 1 * TSIZE + 20, y: 17 * TSIZE + 20 },
        { x: 27 * TSIZE + 20, y: 15 * TSIZE + 20 },
        { x: 2 * TSIZE + 20, y: 11 * TSIZE + 20 },
      ];
      const SH_POS = { x: 28 * TSIZE, y: 1 * TSIZE + 20 };
      
      const PATROLS = [
        [{ x: 100, y: 220 }, { x: 300, y: 220 }],
        [{ x: 620, y: 140 }, { x: 620, y: 300 }],
        [{ x: 380, y: 380 }, { x: 740, y: 380 }],
        [{ x: 1100, y: 100 }, { x: 1100, y: 380 }],
        [{ x: 380, y: 540 }, { x: 700, y: 540 }],
        [{ x: 700, y: 620 }, { x: 1020, y: 620 }],
        [{ x: 140, y: 620 }, { x: 340, y: 620 }],
        [{ x: 940, y: 380 }, { x: 940, y: 620 }]
      ];

      // ============================================================
      // TEXTURE GENERATION
      // ============================================================
      const generateTextures = (scene) => {
        // Wall
        let g = scene.make.graphics({ add: false });
        g.fillStyle(0x2d1e13); g.fillRect(0, 0, 40, 40);
        g.lineStyle(2, 0x0a0503, 0.8); g.strokeRect(0, 0, 40, 40);
        g.lineStyle(1, 0x5c3d1e, 0.5);
        g.beginPath(); g.moveTo(0, 20); g.lineTo(40, 20); g.strokePath();
        g.beginPath(); g.moveTo(20, 0); g.lineTo(20, 20); g.strokePath();
        g.generateTexture('wall', 40, 40); g.destroy();

        // Player
        g = scene.make.graphics({ add: false });
        g.fillStyle(0x00ccff); g.fillCircle(18, 18, 16);
        g.fillStyle(0xffffff); g.fillCircle(18, 12, 8);
        g.fillStyle(0xc8956c); g.fillCircle(18, 12, 6);
        g.fillStyle(0x8b6914); g.fillRect(26, 16, 6, 10);
        g.generateTexture('player', 36, 36); g.destroy();

        // Enemy
        g = scene.make.graphics({ add: false });
        g.fillStyle(0xff2222); g.fillCircle(16, 16, 14);
        g.fillStyle(0x990000); g.fillCircle(16, 10, 7);
        g.fillStyle(0xc8956c); g.fillCircle(16, 10, 4);
        g.fillStyle(0x222222); g.fillRect(23, 8, 3, 16);
        g.generateTexture('enemy', 32, 32); g.destroy();

        // Message
        g = scene.make.graphics({ add: false });
        g.fillStyle(0xf5e6c8); g.fillRoundedRect(4, 2, 20, 24, 2);
        g.fillStyle(0xe0c98a); g.fillEllipse(14, 2, 20, 8);
        g.fillStyle(0xe0c98a); g.fillEllipse(14, 26, 20, 8);
        g.fillStyle(0x8b6914);
        g.fillRect(7, 8, 14, 2); g.fillRect(7, 13, 14, 2); g.fillRect(7, 18, 10, 2);
        g.lineStyle(1, 0xd2a03c, 1); g.strokeRoundedRect(4, 2, 20, 24, 2);
        g.generateTexture('message', 28, 28); g.destroy();

        // Safehouse locked
        g = scene.make.graphics({ add: false });
        g.fillStyle(0x5c3d1e); g.fillRect(0, 20, 72, 52);
        g.fillStyle(0x8b6914); g.fillTriangle(0, 20, 36, 0, 72, 20);
        g.fillStyle(0x3d2b1f); g.fillRect(28, 36, 16, 20);
        g.fillStyle(0x888888); g.fillRect(33, 42, 6, 8);
        g.fillStyle(0x666666); g.fillRect(32, 40, 8, 4);
        g.generateTexture('safehouse_locked', 72, 72); g.destroy();

        // Safehouse open
        g = scene.make.graphics({ add: false });
        g.fillStyle(0x2a6e3e); g.fillRect(0, 20, 72, 52);
        g.fillStyle(0x3da85e); g.fillTriangle(0, 20, 36, 0, 72, 20);
        g.fillStyle(0x1a3d25); g.fillRect(28, 36, 16, 20);
        g.fillStyle(0xd2a03c); g.fillRect(34, 44, 4, 4);
        g.generateTexture('safehouse_open', 72, 72); g.destroy();

        // Ground
        g = scene.make.graphics({ add: false });
        g.fillStyle(0xc8a96e); g.fillRect(0, 0, 64, 64);
        g.lineStyle(1, 0xb8955a, 0.3);
        g.strokeRect(0, 0, 32, 32); g.strokeRect(32, 0, 32, 32);
        g.strokeRect(0, 32, 32, 32); g.strokeRect(32, 32, 32, 32);
        g.generateTexture('ground', 64, 64); g.destroy();

        // Building
        g = scene.make.graphics({ add: false });
        g.fillStyle(0x9a7a4a); g.fillRect(0, 0, 80, 60);
        g.fillStyle(0x7a5c2a); g.fillRect(4, 4, 72, 52);
        g.fillStyle(0x5c3d1e); g.fillRect(30, 30, 20, 26);
        g.fillStyle(0x2c5f8a); g.fillRect(8, 10, 20, 16);
        g.fillStyle(0x2c5f8a); g.fillRect(52, 10, 20, 16);
        g.generateTexture('building', 80, 60); g.destroy();

        // Particle
        g = scene.make.graphics({ add: false });
        g.fillStyle(0xd2a03c); g.fillCircle(4, 4, 4);
        g.generateTexture('particle', 8, 8); g.destroy();
      };

      // ============================================================
      // BOOT SCENE
      // ============================================================
      class BootScene extends Phaser.Scene {
        constructor() { super({ key: 'BootScene' }); }
        preload() { generateTextures(this); }
        create() {
          this.scene.start('GameScene', window.gameData || { playerName: playerName || 'Messenger', difficulty: difficulty || 'pro' });
        }
      }

      // ============================================================
      // GAME SCENE
      // ============================================================
      class GameScene extends Phaser.Scene {
        constructor() { super({ key: 'GameScene' }); }

        init(data) {
          this.playerName = data.playerName || 'Player';
          this.difficulty = data.difficulty || 'pro';
          this.collected = 0;
          this.total = HISTORICAL_MESSAGES.length;
          this.dead = false;
          this.won = false;
          this.popupOpen = false;
          this.shUnlocked = false;
          this.timeElapsed = 0;

          if (this.difficulty === 'easy') {
            this.playerMaxV = 160; this.patrolSpeed = 50; this.chaseSpeed = 80; this.detectRad = 120;
          } else if (this.difficulty === 'expert') {
            this.playerMaxV = 160; this.patrolSpeed = 90; this.chaseSpeed = 140; this.detectRad = 220;
          } else {
            this.playerMaxV = 160; this.patrolSpeed = 70; this.chaseSpeed = 110; this.detectRad = 180;
          }
          SoundFX.ambient(0.2);
        }

        create() {
          this.physics.world.setBounds(0, 0, WW, WH);
          this.add.tileSprite(WW / 2, WH / 2, WW, WH, 'ground').setDepth(0);
          this.walls = this.physics.add.staticGroup();

          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              if (MAZE[r][c] === '1') {
                this.walls.create(c * TSIZE + TSIZE / 2, r * TSIZE + TSIZE / 2, 'wall').setDepth(2);
              }
            }
          }

          this.safeSprite = this.add.image(SH_POS.x, SH_POS.y, 'safehouse_locked').setDepth(1);
          this.messages = this.physics.add.staticGroup();
          
          MSG_POS.forEach((pos, i) => {
            const glow = this.add.image(pos.x, pos.y, 'message').setDepth(1).setTint(0xffee88).setAlpha(0.6);
            this.tweens.add({ targets: glow, scale: 1.8, alpha: 0, duration: 800, repeat: -1 });
            const m = this.messages.create(pos.x, pos.y, 'message').setDepth(3);
            m.setData('idx', i);
            m.setData('glow', glow);
            this.tweens.add({ targets: m, y: pos.y - 8, duration: 800 + i * 100, yoyo: true, repeat: -1 });
          });

          this.player = this.physics.add.sprite(60, 60, 'player');
          this.player.setDepth(4).setCollideWorldBounds(true);
          this.player.body.setSize(20, 20);
          this.player.setDrag(800);
          this.player.setMaxVelocity(this.playerMaxV);

          this.playerScaleTween = this.tweens.add({
            targets: this.player, scaleX: 1.1, scaleY: 0.9, duration: 150, yoyo: true, repeat: -1, paused: true
          });

          this.enemies = this.physics.add.group();
          PATROLS.forEach((pts, idx) => {
            if (this.difficulty === 'easy' && idx % 2 === 1) return;
            const e = this.enemies.create(pts[0].x, pts[0].y, 'enemy');
            e.setDepth(4).setCollideWorldBounds(true);
            e.body.setSize(20, 20);
            e.ai = { state: 'patrol', pts: pts, ptIdx: 0, lastKnownX: 0, lastKnownY: 0, searchTimer: 0 };
          });

          this.physics.add.collider(this.player, this.walls);
          this.physics.add.collider(this.enemies, this.walls);
          this.physics.add.overlap(this.player, this.messages, this._collectMessage, null, this);
          this.physics.add.overlap(this.player, this.enemies, this._hitEnemy, null, this);

          this.cameras.main.setViewport(250, 0, 700, 600);
          this.cameras.main.setBounds(0, 0, WW, WH);
          this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

          this.cursors = this.input.keyboard.createCursorKeys();
          this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.Z, left: Phaser.Input.Keyboard.KeyCodes.Q,
            down: Phaser.Input.Keyboard.KeyCodes.S, right: Phaser.Input.Keyboard.KeyCodes.D,
            W: Phaser.Input.Keyboard.KeyCodes.W, A: Phaser.Input.Keyboard.KeyCodes.A,
            S: Phaser.Input.Keyboard.KeyCodes.S, D: Phaser.Input.Keyboard.KeyCodes.D
          });

          this.uiCam = this.cameras.add(0, 0, 1200, 600);
          this._buildUI();
          this.uiCam.ignore(this.children.list.filter(c => !c.isUI));
          this.cameras.main.ignore(this.children.list.filter(c => c.isUI));
          this.uiCam.setBackgroundColor('rgba(0,0,0,0)');

          // Intro fade
          this.physics.pause();
          const sf = obj => { obj.setScrollFactor(0).setDepth(200); obj.isUI = true; return obj; };
          const fadeBg = sf(this.add.rectangle(600, 300, 1200, 600, 0x0a0508, 1));
          const fadeText = sf(this.add.text(600, 300, 'هذه لعبة رسالة 8 ماي 1945', { fontFamily: 'Arial', fontSize: '36px', color: '#d2a03c', fontStyle: 'bold', rtl: true }).setOrigin(0.5));
          this.time.delayedCall(1800, () => {
            this.tweens.add({ targets: [fadeBg, fadeText], alpha: 0, duration: 800, onComplete: () => { fadeBg.destroy(); fadeText.destroy(); this.physics.resume(); } });
          });
        }

        update(time, delta) {
          this._drawMinimap();
          if (this.dead || this.won || this.popupOpen) return;
          this.timeElapsed += delta;
          const secs = Math.floor(this.timeElapsed / 1000);
          const m = String(Math.floor(secs / 60)).padStart(2, '0');
          const s = String(secs % 60).padStart(2, '0');
          this.hudTime.setText(`الوقت: ${m}:${s}`);
          this._updatePlayer();
          this._updateEnemies(time);
          this._checkSafehouse();
        }

        _updatePlayer() {
          const speed = this.playerMaxV || 160;
          let vx = 0, vy = 0;
          if (this.cursors.left.isDown || this.keys.A.isDown || this.keys.left.isDown) vx = -speed;
          else if (this.cursors.right.isDown || this.keys.D.isDown || this.keys.right.isDown) vx = speed;
          if (this.cursors.up.isDown || this.keys.W.isDown || this.keys.up.isDown) vy = -speed;
          else if (this.cursors.down.isDown || this.keys.S.isDown || this.keys.down.isDown) vy = speed;
          if (vx !== 0 && vy !== 0) { const len = Math.sqrt(vx * vx + vy * vy); vx = (vx / len) * speed; vy = (vy / len) * speed; }
          this.player.setVelocity(vx, vy);
          if (vx !== 0 || vy !== 0) { this.playerScaleTween.resume(); if (vx !== 0) this.player.setFlipX(vx < 0); }
          else { this.playerScaleTween.pause(); this.player.setScale(1); }
        }

        _updateEnemies(time) {
          const detectRadSq = this.detectRad * this.detectRad;
          const px = this.player.x, py = this.player.y;
          this.enemies.getChildren().forEach(e => {
            const data = e.ai;
            const dx = e.x - px, dy = e.y - py;
            const distSq = (dx * dx) + (dy * dy);
            const canSee = distSq < detectRadSq;
            if (canSee && data.state !== 'chase') { data.state = 'chase'; SoundFX.alert(); e.setTint(0xffaa22); this.tweens.add({ targets: e, alpha: 0.5, yoyo: true, repeat: -1, duration: 150 }); }
            else if (!canSee && data.state === 'chase') { data.state = 'search'; data.searchTimer = time + 2000; e.clearTint(); this.tweens.killTweensOf(e); e.setAlpha(1); }
            else if (data.state === 'search' && time > data.searchTimer) { data.state = 'patrol'; }
            if (data.state === 'chase') { this.physics.moveToObject(e, this.player, this.chaseSpeed); data.lastKnownX = this.player.x; data.lastKnownY = this.player.y; }
            else if (data.state === 'search') { const sdx = e.x - data.lastKnownX, sdy = e.y - data.lastKnownY; if ((sdx * sdx + sdy * sdy) > 100) this.physics.moveTo(e, data.lastKnownX, data.lastKnownY, this.patrolSpeed); else e.setVelocity(0); }
            else { const target = data.pts[data.ptIdx]; const tdx = e.x - target.x, tdy = e.y - target.y; if ((tdx * tdx + tdy * tdy) < 100) data.ptIdx = (data.ptIdx + 1) % data.pts.length; else this.physics.moveTo(e, target.x, target.y, this.patrolSpeed); }
            if (e.body.velocity.x !== 0) e.setFlipX(e.body.velocity.x < 0);
          });
        }

        _collectMessage(player, msgSprite) {
          if (this.popupOpen) return;
          SoundFX.collect();
          this._burst(player.x, player.y);
          const idx = msgSprite.getData('idx');
          msgSprite.getData('glow').destroy();
          msgSprite.destroy();
          this.collected++;
          this.hudText.setText(`أجزاء الحقيقة: ${this.collected} / ${this.total}`);
          if (this.collected >= this.total) { this.shUnlocked = true; this.safeSprite.setTexture('safehouse_open'); this.hudStatus.setText('الملجأ: مفتوح').setColor('#2aff7a'); }
          const data = HISTORICAL_MESSAGES[idx];
          this._showPopup(data.title, data.text, data.color);
        }

        _checkSafehouse() {
          const dx = this.player.x - SH_POS.x, dy = this.player.y - SH_POS.y;
          if ((dx * dx + dy * dy) < 1600) {
            if (this.shUnlocked) this._showVictory();
            else if (!this._lockFlashing) { this._lockFlashing = true; this.safeSprite.setTint(0xff4444); this.time.delayedCall(300, () => { this.safeSprite.clearTint(); this._lockFlashing = false; }); }
          }
        }

        _buildUI() {
          const sf = obj => { obj.setScrollFactor(0).setDepth(80); obj.isUI = true; return obj; };
          sf(this.add.rectangle(125, 300, 250, 600, 0x0a0508, 1));
          sf(this.add.rectangle(249, 300, 2, 600, 0xd2a03c, 0.4));
          const diffMap = { 'easy': 'سهل', 'pro': 'متوسط', 'expert': 'خبير' };
          sf(this.add.text(125, 60, 'المناضل', { fontFamily: 'Cinzel, Arial', fontSize: '32px', color: '#d2a03c', fontStyle: 'bold' }).setOrigin(0.5));
          sf(this.add.text(125, 120, `مرحبًا أيها المناضل\n${this.playerName}`, { fontFamily: 'Arial', fontSize: '20px', color: '#ffffff', align: 'center', lineSpacing: 8 }).setOrigin(0.5));
          sf(this.add.text(125, 180, `المستوى: ${diffMap[this.difficulty]}`, { fontFamily: 'Arial', fontSize: '18px', color: '#aaaaaa', rtl: true }).setOrigin(0.5));
          this.hudTime = sf(this.add.text(125, 230, `الوقت: 00:00`, { fontFamily: 'Arial', fontSize: '18px', color: '#ffffff', rtl: true }).setOrigin(0.5));
          this.hudText = sf(this.add.text(125, 280, `أجزاء الحقيقة: 0 / ${this.total}`, { fontFamily: 'Arial', fontSize: '18px', color: '#d2a03c', rtl: true }).setOrigin(0.5));
          this.hudStatus = sf(this.add.text(125, 330, 'الملجأ: مغلق', { fontFamily: 'Arial', fontSize: '18px', color: '#ff6060', rtl: true }).setOrigin(0.5));
          sf(this.add.text(125, 520, 'التحكم', { fontFamily: 'Arial', fontSize: '18px', color: '#d2a03c', rtl: true }).setOrigin(0.5));
          sf(this.add.text(125, 550, 'الأسهم / WASD / ZQSD', { fontFamily: 'Arial', fontSize: '14px', color: '#aaaaaa' }).setOrigin(0.5));
          sf(this.add.rectangle(1075, 300, 250, 600, 0x0a0508, 1));
          sf(this.add.rectangle(951, 300, 2, 600, 0xd2a03c, 0.4));
          sf(this.add.text(1075, 30, 'الخريطة التكتيكية', { fontFamily: 'Arial', fontSize: '18px', color: '#d2a03c', fontStyle: 'bold' }).setOrigin(0.5));
          sf(this.add.text(1075, 200, 'الدليل', { fontFamily: 'Arial', fontSize: '16px', color: '#d2a03c' }).setOrigin(0.5));
          sf(this.add.circle(1000, 230, 4, 0x2aff7a)); sf(this.add.text(1015, 230, 'اللاعب', { fontFamily: 'Arial', fontSize: '14px', color: '#fff', rtl: true }).setOrigin(0, 0.5));
          sf(this.add.circle(1000, 250, 4, 0xff4444)); sf(this.add.text(1015, 250, 'دورية', { fontFamily: 'Arial', fontSize: '14px', color: '#fff', rtl: true }).setOrigin(0, 0.5));
          sf(this.add.circle(1000, 270, 4, 0xffd700)); sf(this.add.text(1015, 270, 'رسالة', { fontFamily: 'Arial', fontSize: '14px', color: '#fff', rtl: true }).setOrigin(0, 0.5));
          sf(this.add.rectangle(1000, 290, 8, 8, 0x0066ff)); sf(this.add.text(1015, 290, 'الملجأ', { fontFamily: 'Arial', fontSize: '14px', color: '#fff', rtl: true }).setOrigin(0, 0.5));
          this.mmGfx = this.add.graphics().setDepth(81).setScrollFactor(0);
          this.mmGfx.isUI = true;
        }

        _drawMinimap() {
          const g = this.mmGfx; g.clear();
          g.fillStyle(0x111116, 1); g.fillRect(MM_X, MM_Y, MM_W, MM_H);
          g.lineStyle(2, 0xd2a03c, 0.8); g.strokeRect(MM_X, MM_Y, MM_W, MM_H);
          g.fillStyle(0x3d2b1f, 0.5);
          this.walls.getChildren().forEach(w => g.fillRect(MM_X + (w.x - 20) * MM_SX, MM_Y + (w.y - 20) * MM_SY, 40 * MM_SX, 40 * MM_SY));
          g.fillStyle(0xff4444, 1);
          this.enemies.getChildren().forEach(e => g.fillCircle(MM_X + e.x * MM_SX, MM_Y + e.y * MM_SY, 3));
          g.fillStyle(0xffd700, 1);
          this.messages.getChildren().forEach(m => g.fillCircle(MM_X + m.x * MM_SX, MM_Y + m.y * MM_SY, 3));
          g.fillStyle(this.shUnlocked ? 0x2aff7a : 0x0066ff, 1);
          g.fillRect(MM_X + SH_POS.x * MM_SX - 4, MM_Y + SH_POS.y * MM_SY - 4, 8, 8);
          g.fillStyle(0x2aff7a, 1);
          g.fillCircle(MM_X + this.player.x * MM_SX, MM_Y + this.player.y * MM_SY, 3.5);
        }

        _showPopup(title, body, color) {
          this.popupOpen = true; this.physics.pause(); this.playerScaleTween.pause();
          const sf = obj => { obj.setScrollFactor(0).setDepth(100); obj.isUI = true; return obj; };
          const elems = [
            sf(this.add.rectangle(CW / 2, CH / 2, CW, CH, 0x000000, 0.85)),
            sf(this.add.rectangle(CW / 2, CH / 2, 640, 350, 0x0d0d18, 0.95).setStrokeStyle(2, Phaser.Display.Color.HexStringToColor(color).color)),
            sf(this.add.text(CW / 2, CH / 2 - 150, `جزء مُكتشف (${this.collected}/${this.total})`, { fontFamily: 'Arial', fontSize: '20px', color: '#d2a03c', fontStyle: 'bold', rtl: true }).setOrigin(0.5)),
            sf(this.add.text(CW / 2, CH / 2 - 110, title, { fontFamily: 'Arial', fontSize: '30px', color: color, stroke: '#000', strokeThickness: 3, rtl: true, align: 'center' }).setOrigin(0.5)),
            sf(this.add.rectangle(CW / 2, CH / 2 - 70, 540, 1, 0xd2a03c, 0.4)),
            sf(this.add.text(CW / 2, CH / 2 + 10, body, { fontFamily: 'Arial', fontSize: '28px', color: '#ffffff', align: 'center', rtl: true, wordWrap: { width: 580 }, lineSpacing: 18 }).setOrigin(0.5))
          ];
          const btn = sf(this.add.text(CW / 2, CH / 2 + 140, '[ اضغط أي زر للمتابعة ]', { fontFamily: 'Arial', fontSize: '18px', color: '#d2a03c', rtl: true }).setOrigin(0.5));
          elems.push(btn);
          elems.forEach(e => { e.alpha = 0; this.tweens.add({ targets: e, alpha: 1, duration: 250 }); });
          const close = () => { this.input.keyboard.off('keydown', close); this.input.off('pointerdown', close); elems.forEach(e => e.destroy()); this.popupOpen = false; if (this.physics && this.physics.world) this.physics.resume(); };
          this.time.delayedCall(300, () => { this.input.keyboard.on('keydown', close); this.input.on('pointerdown', close); });
        }

        _hitEnemy() {
          if (this.dead || this.popupOpen) return;
          this.dead = true; this.physics.pause(); SoundFX.death();
          this.cameras.main.shake(400, 0.02);
          this.cameras.main.flash(300, 180, 0, 0);
          this.time.delayedCall(500, () => {
            const sf = obj => { obj.setScrollFactor(0).setDepth(110); obj.isUI = true; return obj; };
            const bg = sf(this.add.rectangle(CW / 2, CH / 2, CW, CH, 0x000000, 0));
            this.tweens.add({ targets: bg, fillAlpha: 0.9, duration: 1000 });
            this.time.delayedCall(800, () => {
              sf(this.add.text(CW / 2, CH / 2 - 100, 'تم القبض عليك', { fontFamily: 'Arial', fontSize: '42px', color: '#c44a2a', stroke: '#000', strokeThickness: 6, rtl: true }).setOrigin(0.5));
              sf(this.add.text(CW / 2, CH / 2, "لكن حتى في الفشل، تبقى الحقيقة:\nفي 8 ماي 1945، قُتل عشرات الآلاف خلال قمع المظاهرات السلمية.", { fontFamily: 'Arial', fontSize: '20px', color: '#ffffff', align: 'center', rtl: true, lineSpacing: 14 }).setOrigin(0.5));
              const btn = sf(this.add.text(CW / 2, CH / 2 + 100, '[ العب مرة أخرى ]', { fontFamily: 'Arial', fontSize: '20px', color: '#d2a03c', rtl: true }).setOrigin(0.5).setInteractive({ useHandCursor: true }));
              btn.on('pointerdown', () => this.scene.restart());
              this.tweens.add({ targets: btn, alpha: 0.3, duration: 600, yoyo: true, repeat: -1 });
            });
          });
        }

        _showVictory() {
          if (this.won) return;
          this.won = true; this.physics.pause(); SoundFX.victory();
          const sf = obj => { obj.setScrollFactor(0).setDepth(110); obj.isUI = true; return obj; };
          const bg = sf(this.add.rectangle(CW / 2, CH / 2, CW, CH, 0x000000, 0));
          this.tweens.add({ targets: bg, fillAlpha: 0.95, duration: 1000 });
          this.time.delayedCall(800, () => {
            const title = sf(this.add.text(CW / 2, CH / 2 - 120, 'اكتملت المهمة', { fontFamily: 'Arial', fontSize: '48px', color: '#d2a03c', stroke: '#000', strokeThickness: 4, fontStyle: 'bold', rtl: true }).setOrigin(0.5));
            const sub = sf(this.add.text(CW / 2, CH / 2 - 60, 'لقد كشفت حقيقة 8 ماي 1945', { fontFamily: 'Arial', fontSize: '22px', color: '#2aff7a', rtl: true }).setOrigin(0.5));
            const readBtn = sf(this.add.text(CW / 2, CH / 2 + 40, '👉 اقرأ القصة كاملة', { fontFamily: 'Arial', fontSize: '24px', color: '#f5e6c8', rtl: true }).setOrigin(0.5).setInteractive({ useHandCursor: true }));
            this.tweens.add({ targets: readBtn, alpha: 0.5, duration: 600, yoyo: true, repeat: -1 });
            readBtn.on('pointerdown', () => {
              this.sound.stopAll();
              SoundFX.stopAmbient();
              SoundFX.storyOpen();
              title.setVisible(false); sub.setVisible(false); readBtn.setVisible(false);
              const storyTitle = sf(this.add.text(CW / 2, CH / 2 - 250, 'الحقيقة الكاملة', { fontFamily: 'Arial', fontSize: '36px', color: '#d2a03c', stroke: '#000', strokeThickness: 4, fontStyle: 'bold', rtl: true }).setOrigin(0.5));
              storyTitle.setAlpha(0); this.tweens.add({ targets: storyTitle, alpha: 1, duration: 800 });
              const storyHtml = `<div style="width:850px;height:440px;overflow-y:auto;color:white;text-align:justify;direction:rtl;font-family:Arial;font-size:26px;line-height:2.2;padding:40px;background:rgba(10,10,15,0.85);backdrop-filter:blur(8px);border:2px solid rgba(210,160,60,0.8);border-radius:12px;"><div id="story-content"></div></div>`;
              const domEl = this.add.dom(CW / 2, CH / 2 - 10).createFromHTML(storyHtml).setDepth(111).setScrollFactor(0);
              domEl.isUI = true; domEl.setAlpha(0); domEl.setScale(0.95);
              this.tweens.add({ targets: domEl, alpha: 1, scale: 1, duration: 600, ease: 'Back.out' });
              const continueBtn = sf(this.add.text(CW / 2, CH / 2 + 250, '[ متابعة ]', { fontFamily: 'Arial', fontSize: '24px', color: '#2aff7a', rtl: true }).setOrigin(0.5).setInteractive({ useHandCursor: true }));
              continueBtn.setAlpha(0);
              let currentText = "";
              const runTypewriter = (text, idx) => {
                if (idx >= text.length) { this.tweens.add({ targets: continueBtn, alpha: 1, duration: 800 }); return; }
                const char = text[idx];
                currentText += (char === '\n') ? '<br/>' : char;
                const contentDiv = domEl.node.querySelector('#story-content');
                if (contentDiv) contentDiv.innerHTML = currentText;
                this.time.delayedCall(char === '\n' ? 150 : 20, () => runTypewriter(text, idx + 1));
              };
              runTypewriter(FULL_STORY, 0);
              continueBtn.on('pointerdown', () => { domEl.destroy(); storyTitle.destroy(); continueBtn.destroy(); title.setVisible(true); sub.setVisible(true); const finalPlayBtn = sf(this.add.text(CW / 2, CH / 2 + 40, '[ العب مرة أخرى ]', { fontFamily: 'Arial', fontSize: '24px', color: '#d2a03c', rtl: true }).setOrigin(0.5).setInteractive({ useHandCursor: true })); finalPlayBtn.on('pointerdown', () => this.scene.restart()); this.tweens.add({ targets: finalPlayBtn, alpha: { from: 0.5, to: 1 }, duration: 600, yoyo: true, repeat: -1 }); });
            });
          });
        }

        _burst(x, y) {
          for (let i = 0; i < 12; i++) {
            const p = this.add.image(x, y, 'particle').setDepth(10);
            this.tweens.add({ targets: p, x: x + Phaser.Math.Between(-40, 40), y: y + Phaser.Math.Between(-40, 40), alpha: 0, scale: 0, duration: Phaser.Math.Between(400, 800), onComplete: () => p.destroy() });
          }
        }
      }

      // ============================================================
      // START GAME
      // ============================================================
      const configGame = {
        type: Phaser.AUTO,
        width: 1200,
        height: 600,
        parent: gameRef.current,
        dom: { createContainer: true },
        backgroundColor: '#c8a96e',
        physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
        scene: [BootScene, GameScene]
      };
      
      window.gameData = { playerName: playerName || 'Messenger', difficulty: difficulty || 'pro' };
      const gameInstance = new Phaser.Game(configGame);
      
      return () => gameInstance.destroy(true);
    });
  }, [showWelcome, playerName, difficulty]);

  if (showWelcome) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-gray-900 to-gray-800 p-8" style={{ fontFamily: "'Tajawal', sans-serif", direction: 'rtl' }}>
        <div className="bg-gray-800/50 rounded-2xl p-8 max-w-md w-full text-center border border-gray-700">
          <h2 className="text-3xl font-bold text-amber-500 mb-4">🕊️ رسالة 8 ماي 1945</h2>
          <p className="text-gray-300 mb-6">The Messenger of May 8, 1945</p>
          <input
            type="text"
            placeholder="اسم المناضل / Your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 mb-4 focus:outline-none focus:border-amber-500 text-right"
          />
          <div className="mb-6">
            <p className="text-gray-300 mb-3">اختر المستوى / Difficulty:</p>
            <div className="flex gap-3">
              {[
                { id: 'easy', label: 'سهل', color: 'bg-green-600' },
                { id: 'pro', label: 'متوسط', color: 'bg-yellow-600' },
                { id: 'expert', label: 'خبير', color: 'bg-red-600' }
              ].map((diff) => (
                <button
                  key={diff.id}
                  onClick={() => setDifficulty(diff.id)}
                  className={`flex-1 py-2 rounded-lg capitalize transition-all ${difficulty === diff.id ? diff.color : 'bg-gray-700'} text-white hover:opacity-80`}
                >
                  {diff.label}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowWelcome(false)}
            className="w-full py-3 rounded-lg bg-amber-600 text-white font-bold text-lg hover:bg-amber-700 transition-all"
          >
            ابدأ المهمة ←
          </button>
          <p className="text-xs text-gray-500 mt-4">اجمع الرسائل التاريخية وتجنب الدوريات الفرنسية</p>
        </div>
      </div>
    );
  }

  return <div ref={gameRef} style={{ width: '100%', height: '100%', background: '#0a0500' }} />;
}