/**
 * 赛博朋克烹饪游戏 - 音效反馈系统
 * 提供沉浸式的音效体验和反馈机
 */

export interface AudioConfig {
  volume: number;
  enabled: boolean;
  category: 'sfx' | 'music' | 'ambient' | 'ui';
}

export interface SoundEffect {
  id: string;
  name: string;
  category: 'sfx' | 'music' | 'ambient' | 'ui';
  url?: string;
  duration: number;
  loop: boolean;
  volume: number;
  pitch?: number;
  delay?: number;
}

export interface AudioEvent {
  trigger: string;
  sounds: string[];
  conditions?: any;
  priority: number;
}

class AudioSystem {
  private audioContext: AudioContext | null = null;
  private sounds: Map<string, AudioBuffer> = new Map();
  private activeSources: Map<string, AudioBufferSourceNode> = new Map();
  private config: Record<string, AudioConfig> = {
    sfx: { volume: 0.7, enabled: true, category: 'sfx' },
    music: { volume: 0.5, enabled: true, category: 'music' },
    ambient: { volume: 0.3, enabled: true, category: 'ambient' },
    ui: { volume: 0.6, enabled: true, category: 'ui' }
  };
  private masterVolume: number = 1.0;
  private isInitialized: boolean = false;

  constructor() {
    this.initializeAudioContext();
  }

  // 恢复音频上下文 (解决浏览器自动播放限制)
  public async resume(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
        console.log('音效系统上下文已激活');
      } catch (error) {
        console.warn('激活音效系统失败', error);
      }
    }
  }

  private async initializeAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.isInitialized = true;
      console.log('音效系统初始化成功');
    } catch (error) {
      console.warn('音效系统初始化失败', error);
    }
  }

  // 加载音效文件
  async loadSound(soundEffect: SoundEffect): Promise<void> {
    if (!this.audioContext || !soundEffect.url) return;

    try {
      const response = await fetch(soundEffect.url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
      this.sounds.set(soundEffect.id, audioBuffer);
    } catch (error) {
      console.warn(`加载音效失败: ${soundEffect.id}`, error);
    }
  }

  // 播放音效
  async playSound(soundId: string, options: Partial<SoundEffect> = {}): Promise<void> {
    if (!this.audioContext || !this.isInitialized) return;

    // 确保上下文是激活状态
    await this.resume();

    const audioBuffer = this.sounds.get(soundId);
    if (!audioBuffer) {
      // 如果音效文件不存在，使用Web Audio API生成音效
      this.generateSyntheticSound(soundId, options);
      return;
    }

    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();

    source.buffer = audioBuffer;
    source.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // 设置音量
    const category = options.category || 'sfx';
    const categoryVolume = this.config[category]?.volume || 1;
    const soundVolume = options.volume || 1;
    gainNode.gain.value = this.masterVolume * categoryVolume * soundVolume;

    // 设置音调
    if (options.pitch) {
      source.playbackRate.value = options.pitch;
    }

    // 播放音效
    const delay = options.delay || 0;
    source.start(this.audioContext.currentTime + delay);

    // 存储活跃的音
    this.activeSources.set(soundId, source);

    // 清理完成的音
    source.onended = () => {
      this.activeSources.delete(soundId);
    };
  }

  // 生成合成音效（当没有音频文件时）
  private generateSyntheticSound(soundId: string, options: Partial<SoundEffect> = {}): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filterNode = this.audioContext.createBiquadFilter();

    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // 根据音效类型设置参数
    const soundConfig = this.getSyntheticSoundConfig(soundId);

    oscillator.type = soundConfig.waveType;
    oscillator.frequency.setValueAtTime(soundConfig.frequency, this.audioContext.currentTime);

    if (soundConfig.frequencyEnd) {
      oscillator.frequency.exponentialRampToValueAtTime(
        soundConfig.frequencyEnd,
        this.audioContext.currentTime + soundConfig.duration
      );
    }

    filterNode.type = soundConfig.filterType;
    filterNode.frequency.value = soundConfig.filterFrequency;

    // 音量包络
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(soundConfig.volume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + soundConfig.duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + soundConfig.duration);
  }

  // 获取合成音效配置
  private getSyntheticSoundConfig(soundId: string): any {
    const configs: Record<string, any> = {
      // UI音效
      'ui-click': {
        waveType: 'square',
        frequency: 800,
        frequencyEnd: 600,
        duration: 0.1,
        volume: 0.3,
        filterType: 'lowpass',
        filterFrequency: 2000
      },
      'ui-hover': {
        waveType: 'sine',
        frequency: 400,
        duration: 0.05,
        volume: 0.2,
        filterType: 'highpass',
        filterFrequency: 200
      },
      'ui-success': {
        waveType: 'triangle',
        frequency: 523,
        frequencyEnd: 784,
        duration: 0.3,
        volume: 0.4,
        filterType: 'lowpass',
        filterFrequency: 3000
      },
      'ui-error': {
        waveType: 'sawtooth',
        frequency: 200,
        frequencyEnd: 150,
        duration: 0.4,
        volume: 0.3,
        filterType: 'lowpass',
        filterFrequency: 1000
      },

      // 烹饪音效
      'cooking-chop': {
        waveType: 'square',
        frequency: 1000,
        duration: 0.1,
        volume: 0.4,
        filterType: 'bandpass',
        filterFrequency: 1500
      },
      'cooking-sizzle': {
        waveType: 'sawtooth',
        frequency: 2000,
        frequencyEnd: 1500,
        duration: 0.5,
        volume: 0.3,
        filterType: 'highpass',
        filterFrequency: 1000
      },
      'cooking-boil': {
        waveType: 'sine',
        frequency: 100,
        duration: 1.0,
        volume: 0.2,
        filterType: 'lowpass',
        filterFrequency: 500
      },
      'cooking-complete': {
        waveType: 'triangle',
        frequency: 440,
        frequencyEnd: 880,
        duration: 0.6,
        volume: 0.5,
        filterType: 'lowpass',
        filterFrequency: 4000
      },

      // 游戏音效
      'game-levelup': {
        waveType: 'triangle',
        frequency: 261,
        frequencyEnd: 523,
        duration: 0.8,
        volume: 0.6,
        filterType: 'lowpass',
        filterFrequency: 5000
      },
      'game-coin': {
        waveType: 'square',
        frequency: 1047,
        frequencyEnd: 1568,
        duration: 0.2,
        volume: 0.4,
        filterType: 'lowpass',
        filterFrequency: 3000
      },
      'game-notification': {
        waveType: 'sine',
        frequency: 800,
        duration: 0.3,
        volume: 0.3,
        filterType: 'lowpass',
        filterFrequency: 2000
      },

      // 赛博朋克环境音效
      'cyber-ambient': {
        waveType: 'sawtooth',
        frequency: 60,
        duration: 2.0,
        volume: 0.1,
        filterType: 'lowpass',
        filterFrequency: 200
      },
      'cyber-glitch': {
        waveType: 'square',
        frequency: 2000,
        frequencyEnd: 100,
        duration: 0.2,
        volume: 0.3,
        filterType: 'bandpass',
        filterFrequency: 1000
      },
      'cyber-transition': {
        waveType: 'sine',
        frequency: 300,
        frequencyEnd: 500,
        duration: 0.3,
        volume: 0.4,
        filterType: 'lowpass',
        filterFrequency: 2500
      },
      'cyber-powerup': {
        waveType: 'square',
        frequency: 200,
        frequencyEnd: 800,
        duration: 0.5,
        volume: 0.35,
        filterType: 'bandpass',
        filterFrequency: 1500
      },
      'navigation-whoosh': {
        waveType: 'sawtooth',
        frequency: 500,
        frequencyEnd: 100,
        duration: 0.25,
        volume: 0.3,
        filterType: 'highpass',
        filterFrequency: 300
      }
    };

    return configs[soundId] || configs['ui-click'];
  }

  // 停止音效
  stopSound(soundId: string): void {
    const source = this.activeSources.get(soundId);
    if (source) {
      source.stop();
      this.activeSources.delete(soundId);
    }
  }

  // 停止所有音
  stopAllSounds(): void {
    this.activeSources.forEach((source, soundId) => {
      source.stop();
    });
    this.activeSources.clear();
  }

  // 设置音量
  setVolume(category: string, volume: number): void {
    if (this.config[category]) {
      this.config[category].volume = Math.max(0, Math.min(1, volume));
    }
  }

  // 设置主音
  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }

  // 启用/禁用音效类别
  toggleCategory(category: string, enabled: boolean): void {
    if (this.config[category]) {
      this.config[category].enabled = enabled;
    }
  }

  // 获取音效配置
  getConfig(): Record<string, AudioConfig> {
    return { ...this.config };
  }

  // 播放音效序列
  playSequence(soundIds: string[], interval: number = 100): void {
    soundIds.forEach((soundId, index) => {
      setTimeout(() => {
        this.playSound(soundId);
      }, index * interval);
    });
  }

  // 播放随机音效
  playRandomSound(soundIds: string[]): void {
    if (soundIds.length === 0) return;
    const randomId = soundIds[Math.floor(Math.random() * soundIds.length)];
    this.playSound(randomId);
  }
}

// 音效事件管理
class AudioEventManager {
  private audioSystem: AudioSystem;
  private events: Map<string, AudioEvent> = new Map();
  private isEnabled: boolean = true;

  constructor(audioSystem: AudioSystem) {
    this.audioSystem = audioSystem;
    this.setupDefaultEvents();
  }

  private setupDefaultEvents(): void {
    // UI事件
    this.registerEvent({
      trigger: 'ui.button.click',
      sounds: ['ui-click'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'ui.button.hover',
      sounds: ['ui-hover'],
      priority: 0
    });

    this.registerEvent({
      trigger: 'ui.success',
      sounds: ['ui-success'],
      priority: 2
    });

    this.registerEvent({
      trigger: 'ui.error',
      sounds: ['ui-error'],
      priority: 2
    });

    // 烹饪事件
    this.registerEvent({
      trigger: 'cooking.chop',
      sounds: ['cooking-chop'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'cooking.sizzle',
      sounds: ['cooking-sizzle'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'cooking.complete',
      sounds: ['cooking-complete', 'ui-success'],
      priority: 3
    });

    // 游戏事件
    this.registerEvent({
      trigger: 'game.levelup',
      sounds: ['game-levelup'],
      priority: 3
    });

    this.registerEvent({
      trigger: 'game.coin',
      sounds: ['game-coin'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'game.achievement',
      sounds: ['game-levelup', 'ui-success'],
      priority: 3
    });

    // 战斗系统相关事件 (扩展)
    this.registerEvent({
      trigger: 'combat_start',
      sounds: ['cyber-powerup', 'cyber-ambient'],
      priority: 2
    });

    this.registerEvent({
      trigger: 'combat_attack',
      sounds: ['ui-click'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'combat_skill',
      sounds: ['cyber-glitch'],
      priority: 2
    });

    // 任务系统相关事件
    this.registerEvent({
      trigger: 'mission_complete',
      sounds: ['ui-success', 'game-coin'],
      priority: 3
    });

    this.registerEvent({
      trigger: 'mission_fail',
      sounds: ['ui-error', 'cyber-glitch'],
      priority: 3
    });

    // 别名与快捷方式
    this.registerEvent({
      trigger: 'ui_click',
      sounds: ['ui-click'],
      priority: 1
    });

    this.registerEvent({
      trigger: 'ui_hover',
      sounds: ['ui-hover'],
      priority: 0
    });
  }

  registerEvent(event: AudioEvent): void {
    this.events.set(event.trigger, event);
  }

  triggerEvent(eventName: string, context?: any): void {
    if (!this.isEnabled) return;

    const event = this.events.get(eventName);
    if (!event) return;

    // 检查条
    if (event.conditions && !this.checkConditions(event.conditions, context)) {
      return;
    }

    // 播放音效
    if (event.sounds.length === 1) {
      this.audioSystem.playSound(event.sounds[0]);
    } else {
      // 随机播放或序列播
      this.audioSystem.playRandomSound(event.sounds);
    }
  }

  private checkConditions(conditions: any, context: any): boolean {
    // 简单的条件检查逻辑
    if (!context) return true;

    for (const [key, value] of Object.entries(conditions)) {
      if (context[key] !== value) {
        return false;
      }
    }

    return true;
  }

  enable(): void {
    this.isEnabled = true;
  }

  disable(): void {
    this.isEnabled = false;
  }

  isEventEnabled(): boolean {
    return this.isEnabled;
  }
}

// 全局音效系统实例
export const audioSystem = new AudioSystem();
export const audioEventManager = new AudioEventManager(audioSystem);

// 便捷函数
export const playSound = (soundId: string, options?: Partial<SoundEffect>) => {
  audioSystem.playSound(soundId, options);
};

export const triggerAudioEvent = (eventName: string, context?: any) => {
  audioEventManager.triggerEvent(eventName, context);
};

export const setAudioVolume = (category: string, volume: number) => {
  audioSystem.setVolume(category, volume);
};

export const toggleAudio = (category: string, enabled: boolean) => {
  audioSystem.toggleCategory(category, enabled);
};

// 预定义的音效常量
export const SOUND_EFFECTS = {
  UI: {
    CLICK: 'ui-click',
    HOVER: 'ui-hover',
    SUCCESS: 'ui-success',
    ERROR: 'ui-error'
  },
  COOKING: {
    CHOP: 'cooking-chop',
    SIZZLE: 'cooking-sizzle',
    BOIL: 'cooking-boil',
    COMPLETE: 'cooking-complete'
  },
  GAME: {
    LEVELUP: 'game-levelup',
    COIN: 'game-coin',
    NOTIFICATION: 'game-notification'
  },
  CYBER: {
    AMBIENT: 'cyber-ambient',
    GLITCH: 'cyber-glitch'
  }
};

export const AUDIO_EVENTS = {
  UI: {
    BUTTON_CLICK: 'ui.button.click',
    BUTTON_HOVER: 'ui.button.hover',
    SUCCESS: 'ui.success',
    ERROR: 'ui.error'
  },
  COOKING: {
    CHOP: 'cooking.chop',
    SIZZLE: 'cooking.sizzle',
    COMPLETE: 'cooking.complete'
  },
  GAME: {
    LEVELUP: 'game.levelup',
    COIN: 'game.coin',
    ACHIEVEMENT: 'game.achievement'
  }
};
