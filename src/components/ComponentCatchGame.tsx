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

type RunnerStage = 'menu' | 'playing' | 'levelclear' | 'paused' | 'victory' | 'gameover';
type TargetCategory = 'system' | 'application' | 'programming';

interface LevelConfig {
  level: 1 | 2 | 3;
  name: string;
  category: TargetCategory;
  categoryLabel: string;
  goal: number;
  speed: number;
  spawnMin: number;
  spawnMax: number;
  cardPoints: number;
  skyTop: string;
  skyBottom: string;
  groundTop: string;
  groundBody: string;
  accent: string;
  hint: string;
}

const LEVELS: LevelConfig[] = [
  {
    level: 1,
    name: 'Level 1 · Software Sistem',
    category: 'system',
    categoryLabel: 'Software Sistem',
    goal: 6,
    speed: 295,
    spawnMin: 185,
    spawnMax: 290,
    cardPoints: 50,
    skyTop: '#bae6fd',
    skyBottom: '#f0f9ff',
    groundTop: '#0284c7',
    groundBody: '#0c1d5e',
    accent: '#0284c7',
    hint: 'Ambil kartu Software Sistem (OS, Kernel, Driver, BIOS, Antivirus) & hindari virus!',
  },
  {
    level: 2,
    name: 'Level 2 · Software Aplikasi',
    category: 'application',
    categoryLabel: 'Software Aplikasi',
    goal: 7,
    speed: 355,
    spawnMin: 165,
    spawnMax: 260,
    cardPoints: 65,
    skyTop: '#fde68a',
    skyBottom: '#fff7ed',
    groundTop: '#ea580c',
    groundBody: '#1e1b4b',
    accent: '#d97706',
    hint: 'Ambil kartu Software Aplikasi (Word, Excel, Figma, Chrome, Zoom) & hindari virus!',
  },
  {
    level: 3,
    name: 'Level 3 · Software Pemrograman',
    category: 'programming',
    categoryLabel: 'Software Pemrograman',
    goal: 8,
    speed: 415,
    spawnMin: 145,
    spawnMax: 235,
    cardPoints: 80,
    skyTop: '#1e3a8a',
    skyBottom: '#312e81',
    groundTop: '#10b981',
    groundBody: '#0f172a',
    accent: '#10b981',
    hint: 'Ambil kartu Pemrograman (VS Code, Compiler, Interpreter, Debugger, Git)!',
  },
];

interface Entity {
  id: number;
  kind: 'coin' | 'target' | 'decoy' | 'virus' | 'shield' | 'magnet';
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  catLabel?: string;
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
const GROUND_Y = 314;
const PLAYER_X = 112;
const PLAYER_W = 46;
const PLAYER_H = 54;
const GRAVITY = 2000;
const JUMP_VELOCITY = -700;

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
  const [levelIdx, setLevelIdx] = useState(0); // 0, 1, 2
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [levelCaught, setLevelCaught] = useState(0);
  const [totalCaught, setTotalCaught] = useState(0);
  const [lives, setLives] = useState(3);
  const [hasShield, setHasShield] = useState(false);
  const [magnetSec, setMagnetSec] = useState(0);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [confettiCount, setConfettiCount] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<RunnerStage>('menu');
  stageRef.current = stage;
  const levelIdxRef = useRef(0);
  levelIdxRef.current = levelIdx;
  const noticeTimerRef = useRef<number | null>(null);

  const simRef = useRef({
    playerY: GROUND_Y - PLAYER_H,
    playerVy: 0,
    jumpsUsed: 0,
    invulnUntil: 0,
    shieldActive: false,
    magnetUntil: 0,
    score: 0,
    coins: 0,
    levelCaught: 0,
    totalCaught: 0,
    lives: 3,
    nextSpawnIn: 210,
    nextId: 1,
    scrollOffset: 0,
    entities: [] as Entity[],
    particles: [] as Particle[],
    popups: [] as PopText[],
    runTime: 0,
    lastNoticeSec: 0,
  });

  const flashNotice = useCallback((msg: string) => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    setStatusNotice(msg);
    noticeTimerRef.current = window.setTimeout(() => {
      setStatusNotice(null);
    }, 1700);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const addBurst = (x: number, y: number, color: string, count = 10) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 90 + Math.random() * 190;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 60,
        size: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.25,
      });
    }
  };

  const addPop = (x: number, y: number, text: string, color: string) => {
    simRef.current.popups.push({ x, y, text, color, life: 0.9 });
  };

  const saveBest = useCallback(
    (finalScore: number) => {
      if (finalScore > gameScore) {
        onUpdateGameScore(finalScore);
      }
    },
    [gameScore, onUpdateGameScore]
  );

  const startLevel = useCallback((idx: number, resetProgress = false) => {
    const sim = simRef.current;
    sim.playerY = GROUND_Y - PLAYER_H;
    sim.playerVy = 0;
    sim.jumpsUsed = 0;
    sim.invulnUntil = performance.now() + 900;
    sim.shieldActive = false;
    sim.magnetUntil = 0;
    sim.entities = [];
    sim.particles = [];
    sim.popups = [];
    sim.nextSpawnIn = 180;
    sim.levelCaught = 0;
    sim.runTime = 0;
    if (resetProgress) {
      sim.score = 0;
      sim.coins = 0;
      sim.totalCaught = 0;
      sim.lives = 3;
      setScore(0);
      setCoins(0);
      setTotalCaught(0);
      setLives(3);
    } else {
      // Restore 1 life bonus on entering next level (max 3)
      sim.lives = Math.min(3, sim.lives + 1);
      setLives(sim.lives);
    }

    setLevelIdx(idx);
    levelIdxRef.current = idx;
    setLevelCaught(0);
    setHasShield(false);
    setMagnetSec(0);
    setStatusNotice(null);
    stageRef.current = 'playing';
    setStage('playing');
    soundEngine.playBoot();
  }, []);

  const triggerJump = useCallback(() => {
    if (stageRef.current !== 'playing') return;
    const sim = simRef.current;
    if (sim.jumpsUsed < 2) {
      sim.playerVy = sim.jumpsUsed === 0 ? JUMP_VELOCITY : JUMP_VELOCITY * 0.88;
      sim.jumpsUsed += 1;
      soundEngine.playBeep();
      addBurst(PLAYER_X + PLAYER_W / 2, sim.playerY + PLAYER_H, '#38bdf8', 7);
    }
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (stageRef.current === 'playing') {
          e.preventDefault();
          triggerJump();
        }
      } else if (e.code === 'KeyP') {
        if (stageRef.current === 'playing') {
          stageRef.current = 'paused';
          setStage('paused');
        } else if (stageRef.current === 'paused') {
          stageRef.current = 'playing';
          setStage('playing');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump]);

  // Spawn helper tailored to active level
  const spawnPattern = useCallback(() => {
    const sim = simRef.current;
    const cfg = LEVELS[levelIdxRef.current];
    const targetPool = GAME_ITEMS_CATALOG.filter((it) => it.category === cfg.category);
    const decoyPool = GAME_ITEMS_CATALOG.filter((it) => it.category !== cfg.category);
    const roll = Math.random();
    const baseX = LOGICAL_W + 40;

    if (roll < 0.34) {
      // Target component card (glowing emerald/amber!)
      const item = targetPool[Math.floor(Math.random() * targetPool.length)];
      const high = Math.random() < 0.48;
      sim.entities.push({
        id: sim.nextId++,
        kind: 'target',
        x: baseX,
        y: high ? GROUND_Y - 142 : GROUND_Y - 72,
        w: 118,
        h: 44,
        label: item.name,
        catLabel: item.categoryLabel,
        icon: item.icon,
        bobPhase: Math.random() * Math.PI * 2,
      });
    } else if (roll < 0.56) {
      // Coin arc
      const count = 3 + Math.floor(Math.random() * 2);
      const low = Math.random() < 0.5;
      for (let i = 0; i < count; i += 1) {
        const arc = Math.sin((i / Math.max(1, count - 1)) * Math.PI) * 34;
        sim.entities.push({
          id: sim.nextId++,
          kind: 'coin',
          x: baseX + i * 42,
          y: (low ? GROUND_Y - 42 : GROUND_Y - 115) - arc,
          w: 28,
          h: 28,
          bobPhase: i * 0.5,
        });
      }
    } else if (roll < 0.77) {
      // Virus obstacle on ground
      sim.entities.push({
        id: sim.nextId++,
        kind: 'virus',
        x: baseX,
        y: GROUND_Y - 44,
        w: 42,
        h: 44,
        label: levelIdxRef.current === 2 ? 'Phishing' : 'Virus',
        bobPhase: Math.random() * Math.PI * 2,
      });
    } else if (roll < 0.9) {
      // Decoy card (wrong category)
      const item = decoyPool[Math.floor(Math.random() * decoyPool.length)];
      sim.entities.push({
        id: sim.nextId++,
        kind: 'decoy',
        x: baseX,
        y: Math.random() < 0.5 ? GROUND_Y - 135 : GROUND_Y - 68,
        w: 116,
        h: 42,
        label: item.name,
        catLabel: item.categoryLabel,
        icon: item.icon,
        bobPhase: Math.random() * Math.PI * 2,
      });
    } else {
      // Power-up: Shield or Magnet
      const kind = Math.random() < 0.55 ? 'shield' : 'magnet';
      sim.entities.push({
        id: sim.nextId++,
        kind,
        x: baseX,
        y: GROUND_Y - 118,
        w: 36,
        h: 36,
        bobPhase: 0,
      });
    }

    sim.nextSpawnIn = cfg.spawnMin + Math.random() * (cfg.spawnMax - cfg.spawnMin);
  }, []);

  // Main Canvas Render + 60fps Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const sim = simRef.current;
      const cfg = LEVELS[levelIdxRef.current];
      const active = stageRef.current === 'playing';

      if (active) {
        sim.runTime += dt;
        const speed = cfg.speed;
        sim.scrollOffset += speed * dt;

        // Player jump physics
        sim.playerVy += GRAVITY * dt;
        sim.playerY += sim.playerVy * dt;
        if (sim.playerY >= GROUND_Y - PLAYER_H) {
          sim.playerY = GROUND_Y - PLAYER_H;
          sim.playerVy = 0;
          sim.jumpsUsed = 0;
        }

        // Magnet timer
        const magnetRem = Math.max(0, (sim.magnetUntil - now) / 1000);
        if (Math.ceil(magnetRem) !== sim.lastNoticeSec) {
          sim.lastNoticeSec = Math.ceil(magnetRem);
          setMagnetSec(Math.ceil(magnetRem));
        }

        // Spawn timer
        sim.nextSpawnIn -= speed * dt;
        if (sim.nextSpawnIn <= 0) {
          spawnPattern();
        }

        // Update entities & collisions
        const pCx = PLAYER_X + PLAYER_W / 2;
        const pCy = sim.playerY + PLAYER_H / 2;

        for (let i = sim.entities.length - 1; i >= 0; i -= 1) {
          const e = sim.entities[i];
          e.x -= speed * dt;

          // Magnet pulls coins & target cards gently toward player
          if (magnetRem > 0 && (e.kind === 'coin' || e.kind === 'target')) {
            const dx = pCx - (e.x + e.w / 2);
            const dy = pCy - (e.y + e.h / 2);
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 1) {
              e.x += (dx / dist) * 320 * dt;
              e.y += (dy / dist) * 320 * dt;
            }
          }

          if (e.x + e.w < -40) {
            sim.entities.splice(i, 1);
            continue;
          }

          // AABB Collision with slight forgiveness
          const pad = 6;
          const hit =
            PLAYER_X + pad < e.x + e.w - pad &&
            PLAYER_X + PLAYER_W - pad > e.x + pad &&
            sim.playerY + pad < e.y + e.h - pad &&
            sim.playerY + PLAYER_H - pad > e.y + pad;

          if (!hit) continue;

          if (e.kind === 'coin') {
            sim.entities.splice(i, 1);
            sim.coins += 1;
            sim.score += 10;
            setCoins(sim.coins);
            setScore(sim.score);
            soundEngine.playClick();
            addBurst(e.x + e.w / 2, e.y + e.h / 2, '#facc15', 6);
            addPop(e.x, e.y, '+10', '#d97706');
          } else if (e.kind === 'target') {
            sim.entities.splice(i, 1);
            sim.levelCaught += 1;
            sim.totalCaught += 1;
            sim.score += cfg.cardPoints;
            setLevelCaught(sim.levelCaught);
            setTotalCaught(sim.totalCaught);
            setScore(sim.score);
            soundEngine.playCatch(Math.min(5, sim.levelCaught));
            addBurst(e.x + e.w / 2, e.y + e.h / 2, '#10b981', 14);
            addPop(e.x, e.y, `+${cfg.cardPoints} ✓`, '#059669');
            flashNotice(`Benar! ${e.label} termasuk ${cfg.categoryLabel}`);

            // Check level completion!
            if (sim.levelCaught >= cfg.goal) {
              saveBest(sim.score);
              setConfettiCount((c) => c + 1);
              soundEngine.playLevelUp();
              if (levelIdxRef.current < LEVELS.length - 1) {
                stageRef.current = 'levelclear';
                setStage('levelclear');
              } else {
                stageRef.current = 'victory';
                setStage('victory');
              }
              break;
            }
          } else if (e.kind === 'decoy') {
            sim.entities.splice(i, 1);
            sim.score = Math.max(0, sim.score - 15);
            setScore(sim.score);
            soundEngine.playWrong();
            addBurst(e.x + e.w / 2, e.y + e.h / 2, '#94a3b8', 8);
            addPop(e.x, e.y, '-15 Salah!', '#e11d48');
            flashNotice(`Salah kategori! ${e.label} = ${e.catLabel}`);
          } else if (e.kind === 'shield') {
            sim.entities.splice(i, 1);
            sim.shieldActive = true;
            setHasShield(true);
            soundEngine.playPowerUp();
            addBurst(e.x + e.w / 2, e.y + e.h / 2, '#06b6d4', 12);
            addPop(e.x, e.y, 'Firewall Aktif!', '#0284c7');
            flashNotice('Perisai Firewall aktif — kebal 1x serangan virus!');
          } else if (e.kind === 'magnet') {
            sim.entities.splice(i, 1);
            sim.magnetUntil = now + 7000;
            setMagnetSec(7);
            soundEngine.playPowerUp();
            addBurst(e.x + e.w / 2, e.y + e.h / 2, '#f59e0b', 12);
            addPop(e.x, e.y, 'Magnet 7 dtk!', '#d97706');
            flashNotice('Magnet aktif — menarik koin & kartu target!');
          } else if (e.kind === 'virus') {
            if (now < sim.invulnUntil) continue;
            sim.entities.splice(i, 1);
            if (sim.shieldActive) {
              sim.shieldActive = false;
              setHasShield(false);
              sim.invulnUntil = now + 900;
              soundEngine.playBeep();
              addBurst(e.x + e.w / 2, e.y + e.h / 2, '#38bdf8', 14);
              addPop(e.x, e.y, 'Diblokir!', '#0284c7');
              flashNotice('Firewall memblokir serangan virus!');
            } else {
              sim.lives = Math.max(0, sim.lives - 1);
              setLives(sim.lives);
              sim.invulnUntil = now + 1300;
              soundEngine.playWrong();
              addBurst(PLAYER_X + PLAYER_W / 2, sim.playerY + PLAYER_H / 2, '#ef4444', 16);
              addPop(PLAYER_X, sim.playerY, '-1 Nyawa!', '#dc2626');
              if (sim.lives <= 0) {
                saveBest(sim.score);
                stageRef.current = 'gameover';
                setStage('gameover');
                break;
              }
            }
          }
        }

        // Particles & Popups
        for (let i = sim.particles.length - 1; i >= 0; i -= 1) {
          const p = sim.particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 420 * dt;
          p.life -= dt;
          if (p.life <= 0) sim.particles.splice(i, 1);
        }
        for (let i = sim.popups.length - 1; i >= 0; i -= 1) {
          const pop = sim.popups[i];
          pop.y -= 55 * dt;
          pop.life -= dt;
          if (pop.life <= 0) sim.popups.splice(i, 1);
        }
      }

      // Draw Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      sky.addColorStop(0, cfg.skyTop);
      sky.addColorStop(1, cfg.skyBottom);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Subtle Stars on Level 3
      if (cfg.level === 3) {
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        for (let s = 0; s < 22; s += 1) {
          const sx = ((s * 97 - sim.scrollOffset * 0.08) % LOGICAL_W + LOGICAL_W) % LOGICAL_W;
          const sy = 20 + ((s * 53) % 160);
          ctx.fillRect(sx, sy, s % 3 === 0 ? 3 : 2, s % 3 === 0 ? 3 : 2);
        }
      }

      // Parallax City / Lab Silhouettes
      const farOffset = (sim.scrollOffset * 0.18) % 180;
      ctx.fillStyle = cfg.level === 3 ? 'rgba(99,102,241,0.22)' : 'rgba(14,116,144,0.12)';
      for (let x = -farOffset; x < LOGICAL_W + 180; x += 180) {
        ctx.fillRect(x, GROUND_Y - 82, 54, 82);
        ctx.fillRect(x + 62, GROUND_Y - 122, 68, 122);
        ctx.fillRect(x + 138, GROUND_Y - 64, 34, 64);
      }

      // Ground
      ctx.fillStyle = cfg.groundBody;
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, LOGICAL_H - GROUND_Y);
      ctx.fillStyle = cfg.groundTop;
      ctx.fillRect(0, GROUND_Y, LOGICAL_W, 10);

      // Scrolling track dashes
      const dashOff = (sim.scrollOffset * 1.0) % 64;
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let x = -dashOff; x < LOGICAL_W + 64; x += 64) {
        ctx.fillRect(x, GROUND_Y + 26, 30, 5);
      }

      // Draw Entities
      for (const e of sim.entities) {
        const bob = Math.sin(sim.runTime * 5 + e.bobPhase) * 3.5;
        const ey = e.y + (e.kind === 'virus' ? 0 : bob);

        if (e.kind === 'coin') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(e.x + e.w / 2, ey + e.h / 2, 13, 0, Math.PI * 2);
          ctx.fillStyle = '#facc15';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#ca8a04';
          ctx.stroke();
          ctx.fillStyle = '#854d0e';
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('¢', e.x + e.w / 2, ey + e.h / 2 + 1);
          ctx.restore();
        } else if (e.kind === 'target') {
          ctx.save();
          ctx.shadowColor = 'rgba(16,185,129,0.45)';
          ctx.shadowBlur = 12;
          drawRoundedRect(ctx, e.x, ey, e.w, e.h, 11);
          ctx.fillStyle = '#ecfdf5';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = '#10b981';
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = '#065f46';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(`★ ${e.icon || ''}`, e.x + 8, ey + 15);
          ctx.font = 'bold 12px sans-serif';
          ctx.fillStyle = '#0f172a';
          const shortName = (e.label || '').slice(0, 14);
          ctx.fillText(shortName, e.x + 8, ey + 31);
          ctx.restore();
        } else if (e.kind === 'decoy') {
          ctx.save();
          drawRoundedRect(ctx, e.x, ey, e.w, e.h, 10);
          ctx.fillStyle = '#f1f5f9';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#94a3b8';
          ctx.stroke();

          ctx.fillStyle = '#64748b';
          ctx.font = '600 10px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(e.catLabel?.replace('Software ', '') || 'Lainnya', e.x + 8, ey + 14);
          ctx.font = 'bold 12px sans-serif';
          ctx.fillStyle = '#334155';
          ctx.fillText((e.label || '').slice(0, 14), e.x + 8, ey + 29);
          ctx.restore();
        } else if (e.kind === 'virus') {
          const cx = e.x + e.w / 2;
          const cy = ey + e.h / 2;
          ctx.save();
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(cx, cy, 17, 0, Math.PI * 2);
          ctx.fill();
          // Spikes
          for (let a = 0; a < 8; a += 1) {
            const ang = (a * Math.PI) / 4 + sim.runTime * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * 19, cy + Math.sin(ang) * 19, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(cx - 5, cy - 3, 3.5, 0, Math.PI * 2);
          ctx.arc(cx + 5, cy - 3, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(cx - 6, cy + 5, 12, 3);
          ctx.restore();
        } else if (e.kind === 'shield' || e.kind === 'magnet') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(e.x + e.w / 2, ey + e.h / 2, 18, 0, Math.PI * 2);
          ctx.fillStyle = e.kind === 'shield' ? '#e0f2fe' : '#fef3c7';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = e.kind === 'shield' ? '#0284c7' : '#d97706';
          ctx.stroke();
          ctx.font = '18px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(e.kind === 'shield' ? '🛡️' : '🧲', e.x + e.w / 2, ey + e.h / 2 + 1);
          ctx.restore();
        }
      }

      // Draw Player (Robo-Byte!)
      const blink = now < sim.invulnUntil && Math.floor(now / 90) % 2 === 0;
      if (!blink) {
        const px = PLAYER_X;
        const py = sim.playerY;
        const legSwing = Math.sin(sim.runTime * 16) * (sim.playerY < GROUND_Y - PLAYER_H - 2 ? 2 : 7);

        ctx.save();
        // Shield halo
        if (sim.shieldActive) {
          ctx.beginPath();
          ctx.arc(px + PLAYER_W / 2, py + PLAYER_H / 2, 36, 0, Math.PI * 2);
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 3.5;
          ctx.stroke();
          ctx.fillStyle = 'rgba(6,182,212,0.16)';
          ctx.fill();
        }

        // Legs
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px + 10 + legSwing, py + 42, 9, 12);
        ctx.fillRect(px + 27 - legSwing, py + 42, 9, 12);

        // Torso
        drawRoundedRect(ctx, px + 6, py + 22, 34, 24, 8);
        ctx.fillStyle = '#0c1d5e';
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(px + 15, py + 28, 16, 10);

        // Head
        drawRoundedRect(ctx, px + 8, py, 30, 23, 8);
        ctx.fillStyle = '#2563eb';
        ctx.fill();
        // Visor
        drawRoundedRect(ctx, px + 13, py + 6, 20, 10, 4);
        ctx.fillStyle = '#e0f2fe';
        ctx.fill();
        ctx.fillStyle = '#0c1d5e';
        ctx.beginPath();
        ctx.arc(px + 19, py + 11, 2.3, 0, Math.PI * 2);
        ctx.arc(px + 28, py + 11, 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Antenna
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(px + 22, py - 7, 3, 7);
        ctx.beginPath();
        ctx.arc(px + 23.5, py - 9, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Particles
      for (const p of sim.particles) {
        ctx.globalAlpha = Math.max(0, p.life * 1.6);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Floating Score Text
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      for (const pop of sim.popups) {
        ctx.globalAlpha = Math.max(0, pop.life);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x + 24, pop.y);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [flashNotice, saveBest, spawnPattern]);

  const currentCfg = LEVELS[levelIdx];
  const progressPct = Math.min(100, Math.round((levelCaught / currentCfg.goal) * 100));

  return (
    <div className="w-full min-h-[calc(100vh-56px)] py-6 px-3 sm:px-6 flex flex-col justify-center">
      <ConfettiBurst trigger={confettiCount} />

      <div className="w-full max-w-5xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono-num font-bold text-blue-700">
              06.4 Game Edukasi · Level 1–3
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
              Lari Komponen Software
            </h2>
          </div>

          {gameScore > 0 && (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              <span>Skor Terbaik: {gameScore}</span>
            </div>
          )}
        </div>

        <div className="surface-card p-4 sm:p-5 space-y-4">
          {/* HUD Bar when playing/paused */}
          {(stage === 'playing' || stage === 'paused') && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs font-bold text-white px-2.5 py-1 rounded-lg"
                    style={{ backgroundColor: currentCfg.accent }}
                  >
                    {currentCfg.name}
                  </span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Heart
                        key={i}
                        className={`w-4 h-4 ${
                          i < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  {hasShield && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
                      <Shield className="w-3 h-3" /> Firewall
                    </span>
                  )}
                  {magnetSec > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                      <Magnet className="w-3 h-3" /> {magnetSec}s
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    <Coins className="w-4 h-4 text-amber-500" /> {coins}
                  </span>
                  <span className="font-mono-num text-sm text-[#0c1d5e]">{score} poin</span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setStage(stage === 'paused' ? 'playing' : 'paused');
                    }}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    aria-label="Jeda"
                  >
                    {stage === 'paused' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Target Progress */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-700">
                    Target: Ambil kartu <strong>{currentCfg.categoryLabel}</strong> (★ hijau)
                  </span>
                  <span className="font-mono-num font-bold text-slate-800">
                    {levelCaught} / {currentCfg.goal}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Game Canvas Viewport */}
          <div className="relative rounded-xl overflow-hidden border-2 border-slate-200 bg-sky-50 select-none">
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              onClick={triggerJump}
              className="w-full h-auto block cursor-pointer"
            />

            {/* Floating Feedback Notice */}
            {statusNotice && stage === 'playing' && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-lg bg-slate-900/85 text-white text-xs font-semibold shadow-md whitespace-nowrap">
                {statusNotice}
              </div>
            )}

            {/* MENU OVERLAY */}
            {stage === 'menu' && (
              <div className="absolute inset-0 bg-[#0c1d5e]/78 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center text-white space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-400 text-[#0c1d5e] flex items-center justify-center shadow-lg">
                  <Gamepad2 className="w-8 h-8" />
                </div>
                <div className="space-y-1 max-w-lg">
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold">
                    Lari Komponen Software
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100">
                    Lari, lompat 2x melewati virus, kumpulkan koin &amp; tangkap kartu bertanda{' '}
                    <strong className="text-emerald-300">★ hijau</strong> sesuai kategori level!
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 w-full max-w-xl">
                  {LEVELS.map((lv, idx) => (
                    <button
                      key={lv.level}
                      type="button"
                      onClick={() => startLevel(idx, true)}
                      className="p-3 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-left transition-transform hover:-translate-y-0.5 cursor-pointer shadow-sm"
                    >
                      <div className="text-[11px] font-bold" style={{ color: lv.accent }}>
                        Level {lv.level}
                      </div>
                      <div className="font-display font-bold text-xs sm:text-sm truncate">
                        {lv.categoryLabel.replace('Software ', '')}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Target {lv.goal} kartu
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => startLevel(0, true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-sm shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Mulai dari Level 1</span>
                </button>
              </div>
            )}

            {/* PAUSED */}
            {stage === 'paused' && (
              <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex flex-col items-center justify-center gap-4 text-white">
                <h3 className="text-2xl font-display font-extrabold">Permainan Dijeda</h3>
                <button
                  type="button"
                  onClick={() => setStage('playing')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-bold text-sm cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Lanjutkan</span>
                </button>
              </div>
            )}

            {/* LEVEL CLEAR */}
            {stage === 'levelclear' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-[#0c1d5e]/88 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center text-white space-y-4"
              >
                <Sparkles className="w-12 h-12 text-amber-300" />
                <div>
                  <div className="text-xs font-bold text-emerald-300">
                    {currentCfg.name} Selesai!
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold mt-1">
                    Lanjut ke Level {levelIdx + 2}!
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-md">
                    {LEVELS[levelIdx + 1]?.hint}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startLevel(levelIdx + 1, false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0c1d5e] font-display font-bold text-sm cursor-pointer"
                >
                  <span>Mulai Level {levelIdx + 2}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* VICTORY (ALL 3 LEVELS CLEARED) */}
            {stage === 'victory' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-[#0c1d5e]/90 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center text-white space-y-4"
              >
                <Trophy className="w-14 h-14 text-amber-300" />
                <div>
                  <div className="text-xs font-bold text-emerald-300">
                    Selamat! Level 1–3 Tamat!
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold mt-1">
                    Skor Akhir: {score} Poin
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1">
                    Kartu Benar: {totalCaught} · Koin: {coins} · Terbaik: {Math.max(score, gameScore)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => startLevel(0, true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0c1d5e] font-bold text-sm cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Main Ulang
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateSlide(27)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-[#0c1d5e] font-bold text-sm cursor-pointer"
                  >
                    <span>Kesimpulan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* GAME OVER */}
            {stage === 'gameover' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-slate-950/82 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center text-white space-y-4"
              >
                <div>
                  <div className="text-xs font-bold text-rose-400">Nyawa Habis di Level {levelIdx + 1}</div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold mt-1">
                    Skor: {score} Poin
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Kartu Benar: {totalCaught} · Koin: {coins} · Terbaik: {Math.max(score, gameScore)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => startLevel(levelIdx, true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-[#0c1d5e] font-bold text-sm cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Ulangi Level {levelIdx + 1}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('menu')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm cursor-pointer"
                  >
                    Pilih Level
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Mobile / Desktop Jump Control Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                <strong className="text-slate-900">Spasi / ↑ / Klik layar:</strong> Lompat 2x
              </span>
              <span>
                <strong className="text-emerald-700">★ Hijau:</strong> Target level
              </span>
              <span>
                <strong className="text-rose-600">Merah:</strong> Virus (hindari)
              </span>
            </div>

            {stage === 'playing' && (
              <button
                type="button"
                onClick={triggerJump}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0c1d5e] hover:bg-[#152d85] text-white font-bold text-xs cursor-pointer"
              >
                <ArrowUp className="w-4 h-4 text-amber-300" />
                <span>Lompat</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
