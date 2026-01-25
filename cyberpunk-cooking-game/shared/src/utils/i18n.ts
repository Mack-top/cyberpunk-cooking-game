// 国际化系统
export type Language = 'zh-CN' | 'zh-HK' | 'en-US';

export interface I18nConfig {
  language: Language;
  fallbackLanguage: Language;
  namespace: string;
}

export interface Translation {
  [key: string]: string | Translation;
}

// 简体中文翻译
const zhCN: Translation = {
  common: {
    back: '返回',
    confirm: '确认',
    cancel: '取消',
    save: '保存',
    delete: '删除',
    edit: '编辑',
    loading: '加载中...',
    error: '错误',
    success: '成功'
  },
  game: {
    title: '赛博朋克烹饪游戏',
    start: '开始游戏',
    pause: '暂停',
    resume: '继续',
    restart: '重新开始',
    settings: '设置',
    exit: '退出'
  },
  cooking: {
    start: '开始烹饪',
    complete: '烹饪完成',
    failed: '烹饪失败',
    ingredients: '食材',
    steps: '步骤',
    time: '时间',
    quality: '品质'
  },
  settings: {
    audio: {
      title: '音效系统控制',
      master: '主音量',
      sfx: '音效',
      music: '音乐',
      ambient: '环境音',
      ui: '界面',
      test_success: '测试成功音效',
      test_error: '测试错误音效'
    },
    visual: {
      title: '视觉特效调节',
      active_count: '活跃特效数量',
      stop_all: '停止所有特效',
      ingredient_sparkle: '食材闪光',
      quality_burst: '品质爆发',
      cooking_steam: '烹饪蒸汽',
      cyber_glitch: '赛博故障'
    },
    system: {
      title: '系统状态',
      quantum_engine: '量子引擎',
      quantum_engine_desc: '核心游戏引擎，后台处理所有量子计算和物理模拟',
      performance: '性能'
    }
  }
};

// 粤语翻译
const zhHK: Translation = {
  common: {
    back: '返去',
    confirm: '確認',
    cancel: '取消',
    save: '保存',
    delete: '刪除',
    edit: '編輯',
    loading: '載入中...',
    error: '錯誤',
    success: '成功'
  },
  game: {
    title: '賽博朋克煮嘢遊戲',
    start: '開始遊戲',
    pause: '暫停',
    resume: '繼續',
    restart: '重新開始',
    settings: '設定',
    exit: '退出'
  },
  cooking: {
    start: '開始煮嘢',
    complete: '煮嘢完成',
    failed: '煮嘢失敗',
    ingredients: '食材',
    steps: '步驟',
    time: '時間',
    quality: '品質'
  },
  settings: {
    audio: {
      title: '音效系統控制',
      master: '主音量',
      sfx: '音效',
      music: '音樂',
      ambient: '環境音',
      ui: '介面',
      test_success: '測試成功音效',
      test_error: '測試錯誤音效'
    },
    visual: {
      title: '視覺特效調節',
      active_count: '活躍特效數量',
      stop_all: '停止所有特效',
      ingredient_sparkle: '食材閃光',
      quality_burst: '品質爆發',
      cooking_steam: '烹飪蒸汽',
      cyber_glitch: '賽博故障'
    },
    system: {
      title: '系統狀態',
      quantum_engine: '量子引擎',
      quantum_engine_desc: '核心遊戲引擎，後台處理所有量子計算和物理模擬',
      performance: '效能'
    }
  }
};

// 英文翻译
const enUS: Translation = {
  common: {
    back: 'Back',
    confirm: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success'
  },
  game: {
    title: 'Cyberpunk Cooking Game',
    start: 'Start Game',
    pause: 'Pause',
    resume: 'Resume',
    restart: 'Restart',
    settings: 'Settings',
    exit: 'Exit'
  },
  cooking: {
    start: 'Start Cooking',
    complete: 'Cooking Complete',
    failed: 'Cooking Failed',
    ingredients: 'Ingredients',
    steps: 'Steps',
    time: 'Time',
    quality: 'Quality'
  },
  settings: {
    audio: {
      title: 'Audio System Control',
      master: 'Master Volume',
      sfx: 'SFX',
      music: 'Music',
      ambient: 'Ambient',
      ui: 'UI',
      test_success: 'Test Success Sound',
      test_error: 'Test Error Sound'
    },
    visual: {
      title: 'Visual Effects Control',
      active_count: 'Active Effects',
      stop_all: 'Stop All Effects',
      ingredient_sparkle: 'Ingredient Sparkle',
      quality_burst: 'Quality Burst',
      cooking_steam: 'Cooking Steam',
      cyber_glitch: 'Cyber Glitch'
    },
    system: {
      title: 'System Status',
      quantum_engine: 'Quantum Engine',
      quantum_engine_desc: 'Core game engine, handling all quantum calculations and simulations in background',
      performance: 'Performance'
    }
  }
};

class I18nManager {
  private currentLanguage: Language = 'zh-CN';
  private fallbackLanguage: Language = 'zh-CN';
  private translations: Record<Language, Translation> = {
    'zh-CN': zhCN,
    'zh-HK': zhHK,
    'en-US': enUS
  };

  constructor(config?: Partial<I18nConfig>) {
    if (config?.language) {
      this.currentLanguage = config.language;
    }
    if (config?.fallbackLanguage) {
      this.fallbackLanguage = config.fallbackLanguage;
    }
  }

  // 设置语言
  setLanguage(language: Language) {
    this.currentLanguage = language;
    localStorage.setItem('app_language', language);
  }

  // 获取当前语言
  getLanguage(): Language {
    return this.currentLanguage;
  }

  // 翻译文本
  t(key: string, params?: Record<string, string>): string {
    const keys = key.split('.');
    let translation = this.getTranslation(keys, this.currentLanguage);

    if (!translation) {
      translation = this.getTranslation(keys, this.fallbackLanguage);
    }

    if (!translation) {
      return key;
    }

    if (params) {
      return this.interpolate(translation, params);
    }

    return translation;
  }

  // 获取翻译
  private getTranslation(keys: string[], language: Language): string | null {
    let current = this.translations[language];

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key] as Translation;
      } else {
        return null;
      }
    }

    return typeof current === 'string' ? current : null;
  }

  // 插值替换
  private interpolate(text: string, params: Record<string, string>): string {
    return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return params[key] || match;
    });
  }

  // 获取支持的语言列表
  getSupportedLanguages(): Array<{ code: Language; name: string; nativeName: string }> {
    return [
      { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文' },
      { code: 'zh-HK', name: 'Chinese (Cantonese)', nativeName: '粵語' },
      { code: 'en-US', name: 'English', nativeName: 'English' }
    ];
  }
}

// 导出单例实例
export const i18n = new I18nManager();

// 便捷方法
export const t = i18n.t.bind(i18n);
export const setLanguage = i18n.setLanguage.bind(i18n);
export const getLanguage = i18n.getLanguage.bind(i18n);

// 语言常量
export const LANGUAGES = {
  SIMPLIFIED_CHINESE: 'zh-CN' as const,
  CANTONESE: 'zh-HK' as const,
  ENGLISH: 'en-US' as const
} as const;

// 语言检测工具
export const isChinese = (language: Language): boolean => {
  return language === LANGUAGES.SIMPLIFIED_CHINESE || language === LANGUAGES.CANTONESE;
};

export const isCantonese = (language: Language): boolean => {
  return language === LANGUAGES.CANTONESE;
};

export const isSimplifiedChinese = (language: Language): boolean => {
  return language === LANGUAGES.SIMPLIFIED_CHINESE;
};

export const isEnglish = (language: Language): boolean => {
  return language === LANGUAGES.ENGLISH;
}; 