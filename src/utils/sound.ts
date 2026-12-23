class SoundEngine {
  private ctx: AudioContext | null = null;
  public sfxEnabled = true;
  public bgmEnabled = true;
  public isBgmPlaying = false;
  private bgmGainNode: GainNode | null = null;
  private bgmIntervalId: number | null = null;
  private currentChordIndex = 0;
  private bgmVolume = 0.12;

  private inQuizMode = false;
  private quizTensionPlaying = false;
  private quizIntervalId: number | null = null;
  private quizSubTimeouts: number[] = [];

  private readonly chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 349.23],
    [196.0, 246.94, 293.66, 392.0],
  ];

  private readonly melodyNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        if (this.bgmEnabled) {
          if (this.inQuizMode && !this.quizTensionPlaying) {
            this.startQuizTension();
          } else if (!this.inQuizMode && !this.isBgmPlaying) {
            this.startBgm();
          }
        }
        window.removeEventListener('click', unlock);
        window.removeEventListener('touchstart', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('click', unlock, { passive: true });
      window.addEventListener('touchstart', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public startBgm() {
    if (!this.bgmEnabled || this.isBgmPlaying || this.inQuizMode) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      if (!this.bgmGainNode) {
        this.bgmGainNode = this.ctx.createGain();
        this.bgmGainNode.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.bgmGainNode.connect(this.ctx.destination);
      }

      this.bgmGainNode.gain.cancelScheduledValues(this.ctx.currentTime);
      this.bgmGainNode.gain.linearRampToValueAtTime(this.bgmVolume, this.ctx.currentTime + 2.0);

      this.isBgmPlaying = true;
      this.playChordCycle();

      if (this.bgmIntervalId) {
        clearInterval(this.bgmIntervalId);
      }
      this.bgmIntervalId = window.setInterval(() => {
        if (this.isBgmPlaying && this.bgmEnabled) {
          this.playChordCycle();
        }
      }, 3800);
    } catch {
      // Ignore WebAudio restrictions
    }
  }

  private playChordCycle() {
    if (!this.ctx || !this.bgmGainNode || !this.isBgmPlaying) return;
    const chord = this.chords[this.currentChordIndex];
    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;
    const now = this.ctx.currentTime;
    const duration = 3.6;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, now);
    filter.Q.setValueAtTime(0.9, now);
    filter.connect(this.bgmGainNode);

    chord.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + duration);
    });

    [0.2, 1.4, 2.5].forEach((offset) => {
      if (!this.ctx) return;
      const start = now + offset;
      const note = this.melodyNotes[Math.floor(Math.random() * this.melodyNotes.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.02, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.0);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(start);
      osc.stop(start + 1.0);
    });
  }

  public stopBgm() {
    if (!this.isBgmPlaying) return;
    try {
      if (this.ctx && this.bgmGainNode) {
        this.bgmGainNode.gain.cancelScheduledValues(this.ctx.currentTime);
        this.bgmGainNode.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);
      }
      this.isBgmPlaying = false;
      if (this.bgmIntervalId) {
        clearInterval(this.bgmIntervalId);
        this.bgmIntervalId = null;
      }
    } catch {
      // Ignore
    }
  }

  public setQuizMode(active: boolean) {
    this.inQuizMode = active;
    if (active) {
      this.stopBgm();
    } else {
      this.stopQuizTension();
      if (this.bgmEnabled) {
        this.startBgm();
      }
    }
  }

  public setQuizUrgency(_urgent: boolean) {
    // Handled dynamically inside playCountdownTick based on secondsLeft
  }

  public startQuizTension() {
    // Ticking is driven per-second by playCountdownTick while inQuizMode is true
    this.quizTensionPlaying = this.inQuizMode && this.bgmEnabled;
  }

  public stopQuizTension() {
    this.quizTensionPlaying = false;
    if (this.quizIntervalId) {
      clearInterval(this.quizIntervalId);
      this.quizIntervalId = null;
    }
    if (this.quizSubTimeouts.length > 0) {
      this.quizSubTimeouts.forEach((id) => clearTimeout(id));
      this.quizSubTimeouts = [];
    }
  }

  private playClockTickSound(isTik: boolean, intensity: 'normal' | 'urgent' | 'critical') {
    if (!this.ctx || !this.inQuizMode || (!this.bgmEnabled && !this.sfxEnabled)) return;
    const now = this.ctx.currentTime;

    // 1. Crisp mechanical "TIK" / "TOK" resonant click (no bass)
    const clickOsc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    clickOsc.type = 'triangle';
    const baseFreq =
      intensity === 'critical'
        ? isTik
          ? 1850
          : 1520
        : intensity === 'urgent'
          ? isTik
            ? 1560
            : 1220
          : isTik
            ? 1320
            : 980;
    clickOsc.frequency.setValueAtTime(baseFreq, now);
    clickOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.52, now + 0.032);
    clickGain.gain.setValueAtTime(
      intensity === 'critical' ? 0.5 : intensity === 'urgent' ? 0.42 : 0.36,
      now
    );
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    clickOsc.connect(clickGain);
    clickGain.connect(this.ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.05);

    // 3. Sharp studio noise transient (real watch/clock escapement snap)
    const dur = 0.025;
    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isTik ? 3600 : 2500, now);
    filter.Q.setValueAtTime(3.2, now);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(intensity === 'critical' ? 0.42 : 0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.ctx.destination);
    noise.start(now);
    noise.stop(now + dur);

    // 4. Subtle tense room echo on normal ticks (170ms later)
    if (intensity === 'normal') {
      const echoOsc = this.ctx.createOscillator();
      const echoGain = this.ctx.createGain();
      echoOsc.type = 'sine';
      echoOsc.frequency.setValueAtTime(baseFreq * 0.85, now + 0.17);
      echoGain.gain.setValueAtTime(0.07, now + 0.17);
      echoGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      echoOsc.connect(echoGain);
      echoGain.connect(this.ctx.destination);
      echoOsc.start(now + 0.17);
      echoOsc.stop(now + 0.23);
    }
  }

  public playCountdownTick(secondsLeft: number) {
    if (!this.bgmEnabled && !this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.inQuizMode) return;

      // Clear any leftover sub-ticks from previous second
      if (this.quizSubTimeouts.length > 0) {
        this.quizSubTimeouts.forEach((id) => clearTimeout(id));
        this.quizSubTimeouts = [];
      }

      const isTik = secondsLeft % 2 === 0;

      if (secondsLeft <= 5 && secondsLeft >= 1) {
        // Final 5 seconds: intense rapid 4-sub-beat ticking per second!
        this.playClockTickSound(true, 'critical');
        [240, 490, 740].forEach((delay, idx) => {
          const tid = window.setTimeout(() => {
            this.playClockTickSound(idx % 2 === 1, 'critical');
          }, delay);
          this.quizSubTimeouts.push(tid);
        });
      } else if (secondsLeft <= 10) {
        // 10..6 seconds: double-time anxious ticking (0ms & 480ms)
        this.playClockTickSound(isTik, 'urgent');
        const tid = window.setTimeout(() => {
          this.playClockTickSound(!isTik, 'urgent');
        }, 480);
        this.quizSubTimeouts.push(tid);
      } else {
        // 30..11 seconds: steady dramatic 1-second clock "TIK... TOK..." with deep heartbeat thud
        this.playClockTickSound(isTik, 'normal');
      }
    } catch {}
  }

  public toggleBgm(): boolean {
    if (this.bgmEnabled) {
      this.bgmEnabled = false;
      this.stopBgm();
      this.stopQuizTension();
      return false;
    }
    this.bgmEnabled = true;
    if (this.inQuizMode) {
      this.startQuizTension();
    } else {
      this.startBgm();
    }
    return true;
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(760, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1180, this.ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch {}
  }

  public playBeep() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, this.ctx.currentTime);
      osc.frequency.setValueAtTime(880, this.ctx.currentTime + 0.07);
      gain.gain.setValueAtTime(0.11, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.14);
    } catch {}
  }

  public playCorrect() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = this.ctx.currentTime + i * 0.055;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.11, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.18);
      });
    } catch {}
  }

  public playWrong() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(130, this.ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.22);
    } catch {}
  }

  public playCatch(combo = 1) {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const pitchBoost = Math.min(combo - 1, 8) * 55;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(580 + pitchBoost, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1060 + pitchBoost, this.ctx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.13, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.11);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.11);
    } catch {}
  }

  public playPowerUp() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      [659.25, 880, 1174.66, 1567.98].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = this.ctx.currentTime + i * 0.045;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.1, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.15);
      });
    } catch {}
  }

  public playLevelUp() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = this.ctx.currentTime + i * 0.065;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.12, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.25);
      });
    } catch {}
  }

  public playBoot() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const start = this.ctx.currentTime + i * 0.05;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.09, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.8);
      });
    } catch {}
  }
}

export const soundEngine = new SoundEngine();
