import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  Coins,
  Gamepad2,
  Heart,
  Magnet,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { GAME_ITEMS_CATALOG } from '../data/curriculum';
import { soundEngine } from '../utils/sound';
import { ConfettiBurst } from './ConfettiBurst';

type RunnerStage = 'menu' | 'playing' | 'paused' | 'gameover';
type RunnerSpeedMode = 'santai' | 'cepat';

interface Entity {
  id: number;
  kind: 'coin' | 'software' | 'virus' | 'shield' | 'magnet';
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  sub?: string;
  icon?: string;
  bobPhase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

interface PopText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

const LOGICAL_W = 860;
const LOGICAL_H = 380;
const GROUND_Y = 312;
const PLAYER_X = 115;
const PLAYER_W = 46;
const PLAYER_H = 54;
const GRAVITY = 1950;
const JUMP_VELOCITY = -690;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function ComponentCatchGame({
  onNavigateSlide,
  gameScore,
  onUpdateGameScore,
}: {
  onNavigateSlide: (slide: number) => void;
  gameScore: number;
  onUpdateGameScore: (bestScore: number) => void;
}) {
  const [stage, setStage] = useState<RunnerStage>('menu');
  const [speedMode, setSpeedMode] = useState<RunnerSpeedMode>('santai');
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [componentsCaught, setComponentsCaught] = useState(0);
  const [distance, setDistance] = useState(0);
  const [lives, setLives] = useState(3);
  const [hasShield, setHasShield] = useState(false);
  const [magnetSec, setMagnetSec] = useState(0);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [confettiCount, setConfettiCount] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<RunnerStage>('menu');
  stageRef.current = stage;

  // Mutable simulation state for smooth 60fps canvas loop
  const simRef = useRef({
    playerY: GROUND_Y - PLAYER_H,
    playerVy: 0,
    jumpsUsed: 0,
    invulnUntil: 0,
    shieldActive: false,
    magnetUntil: 0,
    score: 0,
    coins: 0,
    compCount: 0,
    distancePx: 0,
    lives: 3,
    baseSpeed: 310,
    nextSpawnIn: 240,
    nextId: 1,
    scrollOffset: 0,
    entities: [] as Entity[],
    particles: [] as Particle[],
    popups: [] as PopText[],
    lastNotice: '',
  });

  const showToast = useCallback((msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((curr) => (curr === msg ? null : curr));
    }, 2200);
  }, []);

  const endRun = useCallback(
    (finalScore: number) => {
      stageRef.current = 'gameover';
      setStage('gameover');
      if (finalScore > gameScore) {
        onUpdateGameScore(finalScore);
      }
      if (finalScore >= 180) {
        soundEngine.playLevelUp();
        setConfettiCount((c) => c + 1);
      } else {
        soundEngine.playBeep();
      }
    },
    [gameScore, onUpdateGameScore]
  );

  const startRun = (chosenMode: RunnerSpeedMode) => {
    soundEngine.playBoot();
    setSpeedMode(chosenMode);

    const s = simRef.current;
    s.playerY = GROUND_Y - PLAYER_H;
    s.playerVy = 0;
    s.jumpsUsed = 0;
    s.invulnUntil = 0;
    s.shieldActive = false;
    s.magnetUntil = 0;
    s.score = 0;
    s.coins = 0;
    s.compCount = 0;
    s.distancePx = 0;
    s.lives = 3;
    s.baseSpeed = chosenMode === 'santai' ? 305 : 375;
    s.nextSpawnIn = 180;
    s.entities = [];
    s.particles = [];
    s.popups = [];

    setScore(0);
    setCoins(0);
    setComponentsCaught(0);
    setDistance(0);
    setLives(3);
    setHasShield(false);
    setMagnetSec(0);
    setStatusNotice('Lari! Kumpulkan koin & lompati virus!');
    window.setTimeout(() => setStatusNotice(null), 2200);

    stageRef.current = 'playing';
    setStage('playing');
  };

  const triggerJump = useCallback(() => {
    if (stageRef.current !== 'playing') return;
    const s = simRef.current;
    if (s.jumpsUsed < 2) {
      s.playerVy = s.jumpsUsed === 0 ? JUMP_VELOCITY : JUMP_VELOCITY * 0.9;
      s.jumpsUsed += 1;
      soundEngine.playClick();

      // Jump dust / boost sparks
      const sparkColor = s.jumpsUsed === 2 ? '#38bdf8' : '#fbbf24';
      for (let i = 0; i < 7; i++) {
        s.particles.push({
          x: PLAYER_X + PLAYER_W * 0.4 + (Math.random() - 0.5) * 20,
          y: s.playerY + PLAYER_H - 2,
          vx: (Math.random() - 0.5) * 140 - 40,
          vy: Math.random() * 60 + 20,
          size: 3 + Math.random() * 4,
          color: sparkColor,
          life: 1,
        });
      }
    }
  }, []);

  // Keyboard support: Space / ArrowUp / W to jump, P to pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stageRef.current !== 'playing' && stageRef.current !== 'paused') return;
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        if (stageRef.current === 'playing') triggerJump();
      } else if (e.key.toLowerCase() === 'p') {
        setStage((curr) => (curr === 'playing' ? 'paused' : curr === 'paused' ? 'playing' : curr));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump]);

  // Main 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;

    let rafId = 0;
    let lastTime = performance.now();

    const spawnBatch = () => {
      const s = simRef.current;
      const roll = Math.random();
      const spawnX = LOGICAL_W + 40;

      if (roll < 0.42) {
        // Coin line or jump arc (3 to 4 coins)
        const arc = Math.random() > 0.45;
        const count = 3 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          const arcLift = arc ? Math.sin((i / Math.max(1, count - 1)) * Math.PI) * 95 : 0;
          s.entities.push({
            id: s.nextId++,
            kind: 'coin',
            x: spawnX + i * 44,
            y: GROUND_Y - 38 - arcLift,
            w: 28,
            h: 28,
            bobPhase: i * 0.7,
          });
        }
        s.nextSpawnIn = 230 + Math.random() * 110;
      } else if (roll < 0.7) {
        // Virus obstacle + optional coin high above it!
        const tall = Math.random() > 0.6;
        s.entities.push({
          id: s.nextId++,
          kind: 'virus',
          x: spawnX,
          y: GROUND_Y - (tall ? 54 : 42),
          w: tall ? 46 : 40,
          h: tall ? 54 : 42,
          bobPhase: Math.random() * Math.PI,
        });
        if (Math.random() > 0.3) {
          s.entities.push({
            id: s.nextId++,
            kind: 'coin',
            x: spawnX + 6,
            y: GROUND_Y - 125,
            w: 28,
            h: 28,
            bobPhase: 0,
          });
        }
        s.nextSpawnIn = 280 + Math.random() * 140;
      } else if (roll < 0.9) {
        // Floating Software Component Collectible (+35 pts)
        const pick = GAME_ITEMS_CATALOG[Math.floor(Math.random() * GAME_ITEMS_CATALOG.length)];
        const high = Math.random() > 0.5;
        s.entities.push({
          id: s.nextId++,
          kind: 'software',
          x: spawnX,
          y: GROUND_Y - (high ? 132 : 76),
          w: 44,
          h: 44,
          label: pick.name,
          sub: pick.categoryLabel,
          icon: pick.icon,
          bobPhase: Math.random() * Math.PI,
        });
        s.nextSpawnIn = 240 + Math.random() * 110;
      } else {
        // Power-up (Shield or Magnet)
        const isShield = Math.random() > 0.45;
        s.entities.push({
          id: s.nextId++,
          kind: isShield ? 'shield' : 'magnet',
          x: spawnX,
          y: GROUND_Y - 110,
          w: 38,
          h: 38,
          bobPhase: 0,
        });
        s.nextSpawnIn = 260 + Math.random() * 120;
      }
    };

    const drawScene = (nowMs: number) => {
      const s = simRef.current;
      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Sky Backdrop
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      skyGrad.addColorStop(0, '#dbeafe');
      skyGrad.addColorStop(0.65, '#eff6ff');
      skyGrad.addColorStop(1, '#ffffff');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // 2. Parallax Clouds & Tech Skyline
      const cloudShift = (s.scrollOffset * 0.18) % (LOGICAL_W + 220);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      [120, 420, 720].forEach((cx, idx) => {
        const x = ((cx - cloudShift + LOGICAL_W + 220) % (LOGICAL_W + 220)) - 110;
        const y = 52 + (idx % 2) * 34;
        drawRoundedRect(ctx, x, y, 86, 26, 13);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 26, y, 16, 0, Math.PI * 2);
        ctx.arc(x + 52, y - 4, 20, 0, Math.PI * 2);
        ctx.fill();
      });

      const cityShift = (s.scrollOffset * 0.35) % 240;
      ctx.fillStyle = 'rgba(147, 197, 253, 0.25)';
      for (let i = -1; i < 6; i++) {
        const bx = i * 240 - cityShift;
        ctx.fillRect(bx + 20, GROUND_Y - 68, 44, 68);
        ctx.fillRect(bx + 80, GROUND_Y - 96, 56, 96);
        ctx.fillRect(bx + 155, GROUND_Y - 52, 40, 52);
      }

      // 3. Ground Track
      ctx.fillStyle = '#0c1d5e';
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, LOGICAL_H - GROUND_Y);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, 5);

      const dashShift = s.scrollOffset % 64;
      ctx.fillStyle = 'rgba(147, 197, 253, 0.35)';
      for (let dx = -64; dx < LOGICAL_W + 64; dx += 64) {
        drawRoundedRect(ctx, dx - dashShift, GROUND_Y + 28, 34, 6, 3);
        ctx.fill();
      }

      // 4. Entities (Coins, Software, Powerups, Viruses)
      for (const ent of s.entities) {
        const bobY = Math.sin(nowMs * 0.005 + ent.bobPhase) * 4;
        const drawY = ent.y + bobY;

        if (ent.kind === 'coin') {
          const spinScale = Math.max(0.35, Math.abs(Math.cos(nowMs * 0.006 + ent.bobPhase)));
          ctx.save();
          ctx.translate(ent.x + ent.w / 2, drawY + ent.h / 2);
          ctx.scale(spinScale, 1);

          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#d97706';
          ctx.stroke();

          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(-2.5, -7, 5, 14);
          ctx.restore();
        } else if (ent.kind === 'software') {
          // Glowing Blue-White Software Tile
          ctx.save();
          ctx.shadowColor = 'rgba(37, 99, 235, 0.25)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#2563eb';
          ctx.lineWidth = 2.5;
          drawRoundedRect(ctx, ent.x, drawY, ent.w, ent.h, 12);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          ctx.font = '22px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ent.icon || '💻', ent.x + ent.w / 2, drawY + ent.h / 2 + 1);

          if (ent.label) {
            ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = '#0c1d5e';
            ctx.fillText(ent.label, ent.x + ent.w / 2, drawY - 8);
          }
        } else if (ent.kind === 'shield' || ent.kind === 'magnet') {
          ctx.save();
          ctx.fillStyle = ent.kind === 'shield' ? '#ecfdf5' : '#fffbeb';
          ctx.strokeStyle = ent.kind === 'shield' ? '#10b981' : '#f59e0b';
          ctx.lineWidth = 2.5;
          drawRoundedRect(ctx, ent.x, drawY, ent.w, ent.h, 12);
          ctx.fill();
          ctx.stroke();
          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ent.kind === 'shield' ? '🛡️' : '🧲', ent.x + ent.w / 2, drawY + ent.h / 2 + 1);
          ctx.restore();
        } else if (ent.kind === 'virus') {
          // Red Spiky Malware Obstacle
          const cx = ent.x + ent.w / 2;
          const cy = ent.y + ent.h / 2;
          ctx.save();
          ctx.fillStyle = '#e11d48';
          ctx.strokeStyle = '#881337';
          ctx.lineWidth = 2;
          drawRoundedRect(ctx, ent.x + 2, ent.y + 4, ent.w - 4, ent.h - 4, 12);
          ctx.fill();
          ctx.stroke();

          // Angry eyes
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx - 10, cy - 4, 6, 6);
          ctx.fillRect(cx + 4, cy - 4, 6, 6);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(cx - 8, cy - 2, 3, 3);
          ctx.fillRect(cx + 5, cy - 2, 3, 3);

          // Tiny antenna spikes
          ctx.fillStyle = '#fb7185';
          ctx.fillRect(cx - 8, ent.y - 2, 4, 6);
          ctx.fillRect(cx + 4, ent.y - 2, 4, 6);
          ctx.restore();
        }
      }

      // 5. Player Cute Robot Mascot
      const blinkHide =
        s.invulnUntil > nowMs && Math.floor(nowMs / 90) % 2 === 0;

      if (!blinkHide) {
        const px = PLAYER_X;
        const py = s.playerY;
        const isOnGround = py >= GROUND_Y - PLAYER_H - 1;
        const legSwing = isOnGround ? Math.sin(nowMs * 0.022) * 5 : 4;

        ctx.save();
        // Shield Aura
        if (s.shieldActive) {
          ctx.beginPath();
          ctx.arc(px + PLAYER_W / 2, py + PLAYER_H / 2, 36, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = '#10b981';
          ctx.stroke();
        }

        // Shadow on ground
        const heightRatio = Math.max(0.35, 1 - (GROUND_Y - PLAYER_H - py) / 180);
        ctx.fillStyle = 'rgba(12, 29, 94, 0.2)';
        ctx.beginPath();
        ctx.ellipse(px + PLAYER_W / 2, GROUND_Y + 3, 20 * heightRatio, 4 * heightRatio, 0, 0, Math.PI * 2);
        ctx.fill();

        // Robot Antenna
        ctx.strokeStyle = '#1d4ed8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px + PLAYER_W / 2, py + 4);
        ctx.lineTo(px + PLAYER_W / 2, py - 6);
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(px + PLAYER_W / 2, py - 7, 4, 0, Math.PI * 2);
        ctx.fill();

        // Robot Head & Visor
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0c1d5e';
        ctx.lineWidth = 2.5;
        drawRoundedRect(ctx, px + 4, py + 4, PLAYER_W - 8, 28, 10);
        ctx.fill();
        ctx.stroke();

        // Blue Visor Screen
        ctx.fillStyle = '#0c1d5e';
        drawRoundedRect(ctx, px + 9, py + 9, PLAYER_W - 18, 16, 6);
        ctx.fill();

        // Happy Cyan Eyes
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(px + 14, py + 14, 5, 5);
        ctx.fillRect(px + PLAYER_W - 19, py + 14, 5, 5);

        // Robot Torso
        ctx.fillStyle = '#2563eb';
        drawRoundedRect(ctx, px + 8, py + 32, PLAYER_W - 16, 15, 6);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(px + PLAYER_W / 2 - 4, py + 37, 8, 5);

        // Animated Legs
        ctx.fillStyle = '#0c1d5e';
        drawRoundedRect(ctx, px + 11, py + 45 + Math.max(0, legSwing), 8, 9, 3);
        ctx.fill();
        drawRoundedRect(ctx, px + PLAYER_W - 19, py + 45 + Math.max(0, -legSwing), 8, 9, 3);
        ctx.fill();
        ctx.restore();
      }

      // 6. Particles
      for (const p of s.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 7. Floating Score Texts
      for (const pop of s.popups) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pop.life);
        ctx.font = '800 14px "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;

      if (stageRef.current === 'playing') {
        const s = simRef.current;
        const speedBoost = Math.min(210, Math.floor(s.distancePx / 450) * 14);
        const speed = s.baseSpeed + speedBoost;

        s.scrollOffset += speed * dt;
        s.distancePx += speed * dt * 0.12;
        setDistance(Math.floor(s.distancePx));

        const magRemaining = Math.max(0, Math.ceil((s.magnetUntil - now) / 1000));
        setMagnetSec(magRemaining);

        // Player jump physics
        s.playerVy += GRAVITY * dt;
        s.playerY += s.playerVy * dt;
        if (s.playerY >= GROUND_Y - PLAYER_H) {
          s.playerY = GROUND_Y - PLAYER_H;
          s.playerVy = 0;
          s.jumpsUsed = 0;
        }

        // Spawn logic
        s.nextSpawnIn -= speed * dt;
        if (s.nextSpawnIn <= 0) {
          spawnBatch();
        }

        const magnetOn = s.magnetUntil > now;
        const pBox = {
          x: PLAYER_X + 7,
          y: s.playerY + 6,
          w: PLAYER_W - 14,
          h: PLAYER_H - 10,
        };

        const kept: Entity[] = [];
        let died = false;

        for (const ent of s.entities) {
          ent.x -= speed * dt;

          // Magnet pulls coins & software toward player
          if (magnetOn && (ent.kind === 'coin' || ent.kind === 'software')) {
            const dx = PLAYER_X + PLAYER_W / 2 - (ent.x + ent.w / 2);
            const dy = s.playerY + PLAYER_H / 2 - (ent.y + ent.h / 2);
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 1) {
              ent.x += (dx / dist) * 340 * dt;
              ent.y += (dy / dist) * 340 * dt;
            }
          }

          // Collision test
          const pad = ent.kind === 'virus' ? 7 : 0;
          const hit =
            pBox.x < ent.x + ent.w - pad &&
            pBox.x + pBox.w > ent.x + pad &&
            pBox.y < ent.y + ent.h - pad &&
            pBox.y + pBox.h > ent.y + pad;

          if (hit) {
            if (ent.kind === 'coin') {
              s.coins += 1;
              s.score += 15;
              setCoins(s.coins);
              setScore(s.score);
              soundEngine.playCatch(Math.min(5, (s.coins % 5) + 1));
              s.popups.push({
                x: ent.x + 12,
                y: ent.y,
                text: '+15',
                color: '#d97706',
                life: 1,
              });
              for (let i = 0; i < 6; i++) {
                s.particles.push({
                  x: ent.x + 14,
                  y: ent.y + 14,
                  vx: (Math.random() - 0.5) * 160,
                  vy: (Math.random() - 0.5) * 160,
                  size: 3.5,
                  color: '#fbbf24',
                  life: 1,
                });
              }
              continue;
            }

            if (ent.kind === 'software') {
              s.compCount += 1;
              s.score += 35;
              setComponentsCaught(s.compCount);
              setScore(s.score);
              soundEngine.playPowerUp();
              showToast(`${ent.icon || '💻'} ${ent.label} (${ent.sub}) +35 Poin!`);
              s.popups.push({
                x: ent.x + 20,
                y: ent.y,
                text: '+35!',
                color: '#1d4ed8',
                life: 1,
              });
              for (let i = 0; i < 10; i++) {
                s.particles.push({
                  x: ent.x + 22,
                  y: ent.y + 22,
                  vx: (Math.random() - 0.5) * 200,
                  vy: (Math.random() - 0.5) * 200,
                  size: 4,
                  color: '#38bdf8',
                  life: 1,
                });
              }
              continue;
            }

            if (ent.kind === 'shield') {
              s.shieldActive = true;
              setHasShield(true);
              soundEngine.playPowerUp();
              showToast('🛡️ Perisai Firewall Aktif! Kebal 1 serangan virus!');
              continue;
            }

            if (ent.kind === 'magnet') {
              s.magnetUntil = now + 7500;
              setMagnetSec(8);
              soundEngine.playPowerUp();
              showToast('🧲 Magnet Koin Aktif selama 7 detik!');
              continue;
            }

            if (ent.kind === 'virus') {
              if (s.invulnUntil > now) {
                kept.push(ent);
                continue;
              }
              if (s.shieldActive) {
                s.shieldActive = false;
                setHasShield(false);
                s.score += 25;
                setScore(s.score);
                soundEngine.playBeep();
                showToast('🛡️ Virus dihancurkan Perisai! +25 Poin');
                for (let i = 0; i < 12; i++) {
                  s.particles.push({
                    x: ent.x + 20,
                    y: ent.y + 20,
                    vx: (Math.random() - 0.5) * 220,
                    vy: (Math.random() - 0.5) * 220,
                    size: 4.5,
                    color: '#10b981',
                    life: 1,
                  });
                }
                continue;
              }

              // Lose 1 heart
              soundEngine.playWrong();
              s.lives = Math.max(0, s.lives - 1);
              s.invulnUntil = now + 1100;
              setLives(s.lives);
              showToast('👾 Terkena Malware! -1 Nyawa');
              s.popups.push({
                x: PLAYER_X + 24,
                y: s.playerY,
                text: '-1 ❤️',
                color: '#e11d48',
                life: 1,
              });
              for (let i = 0; i < 12; i++) {
                s.particles.push({
                  x: ent.x + 20,
                  y: ent.y + 20,
                  vx: (Math.random() - 0.5) * 200,
                  vy: (Math.random() - 0.5) * 200,
                  size: 4,
                  color: '#f43f5e',
                  life: 1,
                });
              }
              if (s.lives <= 0) {
                died = true;
              }
              continue;
            }
          }

          if (ent.x + ent.w > -40) {
            kept.push(ent);
          }
        }

        s.entities = kept;

        // Update particles & popups
        s.particles = s.particles
          .map((p) => ({
            ...p,
            x: p.x + p.vx * dt,
            y: p.y + p.vy * dt,
            vy: p.vy + 260 * dt,
            life: p.life - dt * 1.9,
          }))
          .filter((p) => p.life > 0);

        s.popups = s.popups
          .map((pop) => ({
            ...pop,
            y: pop.y - 46 * dt,
            life: pop.life - dt * 1.4,
          }))
          .filter((pop) => pop.life > 0);

        if (died) {
          endRun(s.score);
        }
      }

      drawScene(now);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [endRun, showToast]);

  return (
    <div className="w-full min-h-[calc(100vh-56px)] py-6 px-4 sm:px-6 flex flex-col justify-center">
      <ConfettiBurst trigger={confettiCount} />

      <div className="w-full max-w-4xl mx-auto space-y-4">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-200/80">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              Bab 6.4 · Game Petualangan Lari &amp; Koin
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Robo-Byte Runner: Kumpulkan Koin!
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {gameScore > 0 && (
              <div className="flex items-center gap-1.5 text-xs font-mono-num font-bold text-amber-700">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Skor Terbaik: {gameScore}</span>
              </div>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateSlide(27);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Lanjut Kesimpulan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Game Surface */}
        <div className="surface-elevated p-4 sm:p-5 space-y-3">
          {/* Clean Top HUD (visible during gameplay/paused) */}
          {(stage === 'playing' || stage === 'paused') && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100 font-mono-num text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>{score}</span>
                </div>

                <div className="flex items-center gap-1.5 font-bold text-amber-700">
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span>{coins} Koin</span>
                </div>

                <div className="text-slate-600 font-semibold">{distance} m</div>

                {hasShield && (
                  <span className="inline-flex items-center gap-1 font-sans font-bold text-emerald-700">
                    <Shield className="w-4 h-4" /> Perisai
                  </span>
                )}
                {magnetSec > 0 && (
                  <span className="inline-flex items-center gap-1 font-sans font-bold text-amber-700">
                    <Magnet className="w-4 h-4" /> Magnet {magnetSec}s
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1" aria-label={`Nyawa: ${lives}`}>
                  {[1, 2, 3].map((h) => (
                    <Heart
                      key={h}
                      className={`w-4 h-4 ${
                        h <= lives ? 'text-rose-500 fill-rose-500' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setStage((s) => (s === 'playing' ? 'paused' : 'playing'));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 text-slate-800 font-sans text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  {stage === 'paused' ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Lanjut</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Jeda</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Canvas Container */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-blue-200 bg-sky-50 select-none">
            <canvas
              ref={canvasRef}
              onPointerDown={() => {
                if (stage === 'playing') triggerJump();
              }}
              className="w-full aspect-[860/380] block cursor-pointer touch-manipulation"
            />

            {/* Status Toast Banner (Top Center, Non-Blocking) */}
            {stage === 'playing' && statusNotice && (
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-xl bg-[#0c1d5e]/90 text-amber-300 font-display font-bold text-xs sm:text-sm shadow-md whitespace-nowrap max-w-[92%] truncate">
                {statusNotice}
              </div>
            )}

            {/* MENU OVERLAY */}
            {stage === 'menu' && (
              <div className="absolute inset-0 bg-gradient-to-br from-[#0c1d5e]/92 via-[#152d85]/90 to-[#1d4ed8]/90 text-white p-5 sm:p-8 flex flex-col justify-center items-center text-center">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Game Lari &amp; Kumpulkan Koin</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-balance">
                  Bantu Robot Kumpulkan Koin &amp; Software!
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-blue-100 max-w-lg leading-relaxed">
                  Klik layar atau tekan <strong>Spasi / Panah Atas</strong> untuk melompat (bisa
                  lompat 2x di udara!). Ambil koin emas, kartu komponen software, perisai, dan
                  hindari virus merah!
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startRun('santai')}
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Mode Santai</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => startRun('cepat')}
                    className="px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-display font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Gamepad2 className="w-4 h-4 text-amber-300" />
                    <span>Mode Tantangan Cepat</span>
                  </button>
                </div>
              </div>
            )}

            {/* PAUSE OVERLAY */}
            {stage === 'paused' && (
              <div className="absolute inset-0 bg-[#0c1d5e]/80 backdrop-blur-xs text-white flex flex-col items-center justify-center gap-4 p-6 text-center">
                <h3 className="font-display font-extrabold text-2xl">Permainan Dijeda</h3>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setStage('playing');
                  }}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Lanjutkan Lari</span>
                </button>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {stage === 'gameover' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-[#0c1d5e]/92 text-white p-5 sm:p-7 flex flex-col items-center justify-center text-center gap-4"
              >
                <div>
                  <div className="text-xs font-bold text-amber-300 mb-1">Petualangan Selesai</div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold">
                    Skor Akhir: {score}
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full max-w-md font-mono-num text-xs">
                  <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                    <div className="text-lg sm:text-xl font-black text-amber-300">{coins}</div>
                    <div className="font-sans text-[11px] text-blue-100">Koin Emas</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                    <div className="text-lg sm:text-xl font-black text-sky-300">
                      {componentsCaught}
                    </div>
                    <div className="font-sans text-[11px] text-blue-100">Software</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                    <div className="text-lg sm:text-xl font-black text-emerald-300">
                      {distance}m
                    </div>
                    <div className="font-sans text-[11px] text-blue-100">Jarak Lari</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startRun(speedMode)}
                    className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Main Lagi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStage('menu')}
                    className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
                  >
                    Pilih Kecepatan
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Dedicated Jump Action Bar Below Canvas (Great for Touch & Mouse) */}
          {stage === 'playing' && (
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs text-slate-500">
                Tips: Bisa tekan tombol <strong>Lompat 2x</strong> saat di udara untuk melewati virus
                tinggi!
              </span>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerJump();
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-[#0c1d5e] font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowUp className="w-4 h-4" />
                <span>LOMPAT</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
