import { STAGE_TRACKS } from '../data/catalog';

export type SfxType =
  | 'click'
  | 'upgrade'
  | 'deploy'
  | 'slash'
  | 'shoot'
  | 'mine'
  | 'hit'
  | 'tower'
  | 'boss'
  | 'howl'
  | 'explosion'
  | 'victory'
  | 'defeat';

class WolfiesAudioService {
  private audioEnabled = true;
  private userMuted = false;
  private sfxEnabled = true;
  private musicVolume = 0.45;
  private sfxVolume = 0.75;
  private currentTrackKey: string | null = 'menu';
  private bgmAudio: HTMLAudioElement | null = null;
  private fadingOutAudio: HTMLAudioElement | null = null;
  private fadeRafId: number | null = null;
  private sfxCtx: AudioContext | null = null;
  private lastSfxTime: Record<string, number> = {};

  public applySettings(settings: {
    musicEnabled: boolean;
    musicVolume: number;
    sfxEnabled: boolean;
    sfxVolume: number;
  }): void {
    this.audioEnabled = settings.musicEnabled;
    this.userMuted = !settings.musicEnabled;
    this.sfxEnabled = settings.sfxEnabled;
    this.musicVolume = Math.max(0, Math.min(1, settings.musicVolume));
    this.sfxVolume = Math.max(0, Math.min(1, settings.sfxVolume));

    if (this.bgmAudio) {
      if (!this.audioEnabled) {
        this.fadeOutAndStop(400);
      } else if (this.fadeRafId === null) {
        this.bgmAudio.volume = this.musicVolume;
      }
    } else if (this.audioEnabled && this.currentTrackKey) {
      this.playTrack(this.currentTrackKey);
    }
  }

  public isEnabled(): boolean {
    return this.audioEnabled;
  }

  public unlockOnFirstGesture(): void {
    if (!this.userMuted && this.audioEnabled && (!this.bgmAudio || this.bgmAudio.paused)) {
      this.playTrack(this.currentTrackKey ?? 'menu');
    }
  }

  public toggle(): boolean {
    this.audioEnabled = !this.audioEnabled;
    this.userMuted = !this.audioEnabled;
    this.sfxEnabled = this.audioEnabled;
    if (this.audioEnabled) {
      this.playTrack(this.currentTrackKey ?? 'menu');
    } else {
      this.fadeOutAndStop(450);
    }
    return this.audioEnabled;
  }

  public setEnabled(enabled: boolean): void {
    this.audioEnabled = enabled;
    if (!enabled) {
      this.fadeOutAndStop(450);
    } else if (this.currentTrackKey) {
      this.playTrack(this.currentTrackKey);
    }
  }

  private cancelFade(): void {
    if (this.fadeRafId !== null) {
      cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
    if (this.fadingOutAudio) {
      this.fadingOutAudio.pause();
      this.fadingOutAudio = null;
    }
  }

  private fadeOutAndStop(durationMs = 600): void {
    this.cancelFade();
    const oldAudio = this.bgmAudio;
    this.bgmAudio = null;
    if (!oldAudio) return;

    const startVol = oldAudio.volume;
    const startTime = performance.now();
    this.fadingOutAudio = oldAudio;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      oldAudio.volume = Math.max(0, startVol * (1 - t));
      if (t < 1) {
        this.fadeRafId = requestAnimationFrame(step);
      } else {
        oldAudio.pause();
        this.fadingOutAudio = null;
        this.fadeRafId = null;
      }
    };
    this.fadeRafId = requestAnimationFrame(step);
  }

  public playTrack(trackKey = 'menu', crossfadeMs = 1100): void {
    const track = STAGE_TRACKS[trackKey] ?? STAGE_TRACKS.menu;
    if (!this.audioEnabled && !track.forcePlay) return;

    // Si ya suena la misma pista, no reiniciar ni cortar
    if (this.currentTrackKey === trackKey && this.bgmAudio && !this.bgmAudio.paused) {
      return;
    }

    this.cancelFade();
    const prevAudio = this.bgmAudio;
    const prevStartVol = prevAudio ? prevAudio.volume : 0;

    this.currentTrackKey = trackKey;
    const nextAudio = new Audio(track.src);
    nextAudio.loop = true;
    nextAudio.volume = prevAudio ? 0 : this.musicVolume;
    this.bgmAudio = nextAudio;

    nextAudio.play().catch(() => {
      // Autoplay blocked until user interaction
    });

    if (!prevAudio) return;

    // Transición progresiva (crossfade) entre pistas
    this.fadingOutAudio = prevAudio;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / crossfadeMs);
      prevAudio.volume = Math.max(0, prevStartVol * (1 - t));
      nextAudio.volume = Math.min(this.musicVolume, this.musicVolume * t);

      if (t < 1) {
        this.fadeRafId = requestAnimationFrame(step);
      } else {
        prevAudio.pause();
        this.fadingOutAudio = null;
        this.fadeRafId = null;
      }
    };

    this.fadeRafId = requestAnimationFrame(step);
  }

  public stopMusic(): void {
    this.cancelFade();
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.currentTime = 0;
      this.bgmAudio = null;
    }
  }

  public playSfx(type: SfxType): void {
    if (!this.sfxEnabled) return;

    const nowMs = performance.now();
    if (nowMs - (this.lastSfxTime[type] ?? 0) < 65) return;
    this.lastSfxTime[type] = nowMs;

    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.sfxCtx) this.sfxCtx = new Ctx();
      const ctx = this.sfxCtx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const masterGain = ctx.createGain();
      masterGain.gain.value = this.sfxVolume;
      osc.connect(gain);
      gain.connect(masterGain);
      masterGain.connect(ctx.destination);

      switch (type) {
        case 'click': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.exponentialRampToValueAtTime(320, now + 0.055);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
          osc.start(now);
          osc.stop(now + 0.06);
          break;
        }
        case 'upgrade': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.setValueAtTime(587.33, now + 0.07);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.2);
          break;
        }
        case 'deploy': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(460, now + 0.11);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }
        case 'slash': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(620, now);
          osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
          osc.start(now);
          osc.stop(now + 0.095);
          break;
        }
        case 'shoot': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(760, now);
          osc.frequency.exponentialRampToValueAtTime(280, now + 0.08);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
          osc.start(now);
          osc.stop(now + 0.085);
          break;
        }
        case 'mine': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1180, now);
          osc.frequency.exponentialRampToValueAtTime(820, now + 0.07);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.08);
          break;
        }
        case 'tower': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(160, now);
          osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.start(now);
          osc.stop(now + 0.24);
          break;
        }
        case 'boss': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(130, now);
          osc.frequency.exponentialRampToValueAtTime(55, now + 0.38);
          gain.gain.setValueAtTime(0.14, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
          osc.start(now);
          osc.stop(now + 0.4);
          break;
        }
        case 'howl': {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(290, now);
          osc.frequency.linearRampToValueAtTime(520, now + 0.24);
          osc.frequency.exponentialRampToValueAtTime(360, now + 0.65);
          gain.gain.setValueAtTime(0.02, now);
          gain.gain.linearRampToValueAtTime(0.14, now + 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
          osc.start(now);
          osc.stop(now + 0.68);
          break;
        }
        case 'explosion': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(120, now);
          osc.frequency.exponentialRampToValueAtTime(32, now + 0.32);
          gain.gain.setValueAtTime(0.16, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          osc.start(now);
          osc.stop(now + 0.34);
          break;
        }
        case 'victory': {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.11);
          osc.frequency.setValueAtTime(783.99, now + 0.22);
          osc.frequency.setValueAtTime(1046.5, now + 0.34);
          gain.gain.setValueAtTime(0.13, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
          osc.start(now);
          osc.stop(now + 0.52);
          break;
        }
        case 'defeat': {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(95, now + 0.42);
          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
          osc.start(now);
          osc.stop(now + 0.44);
          break;
        }
        default: {
          osc.type = 'square';
          osc.frequency.setValueAtTime(200, now);
          osc.frequency.exponentialRampToValueAtTime(95, now + 0.05);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.055);
        }
      }
    } catch {
      // Ignore WebAudio errors
    }
  }
}

export const audioService = new WolfiesAudioService();
