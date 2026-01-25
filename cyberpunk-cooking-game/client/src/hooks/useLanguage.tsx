import { useState, useEffect, useCallback } from 'react';
import { i18n, Language, getLanguage, setLanguage } from '@shared/utils/i18n';

interface UseLanguageReturn {
  currentLanguage: Language;
  changeLanguage: (language: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
  supportedLanguages: Array<{ code: Language; name: string; nativeName: string }>;
  isLanguageChanging: boolean;
}

export const useLanguage = (): UseLanguageReturn => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(getLanguage());
  const [isLanguageChanging, setIsLanguageChanging] = useState(false);

  // 语言切换函数
  const changeLanguage = useCallback(async (language: Language) => {
    if (language === currentLanguage) return;
    
    setIsLanguageChanging(true);
    
    try {
      // 设置新语言
      setLanguage(language);
      setCurrentLanguage(language);
      
      // 触发语言变更事件
      window.dispatchEvent(new CustomEvent('languageChanged', { 
        detail: { 
          language,
          previousLanguage: currentLanguage 
        } 
      }));
      
      // 保存到本地存
      localStorage.setItem('app_language', language);
      
      // 更新文档标题和元数据
      updateDocumentLanguage(language);
      
    } catch (error) {
      console.error('Failed to change language:', error);
      // 回滚到之前的语言
      setLanguage(currentLanguage);
    } finally {
      setIsLanguageChanging(false);
    }
  }, [currentLanguage]);

  // 更新文档语言属
  const updateDocumentLanguage = useCallback((language: Language) => {
    // 设置 HTML lang 属
    document.documentElement.lang = language;
    
    // 更新页面标题
    const titles = {
      'zh-CN': '赛博朋克烹饪游戏',
      'zh-HK': '賽博朋克煮嘢遊戲',
      'en-US': 'Cyberpunk Cooking Game'
    };
    
    if (titles[language]) {
      document.title = titles[language];
    }
    
    // 更新 meta 描述
    const descriptions = {
      'zh-CN': '一个基React + TypeScript 的未来科技风格烹饪游戏',
      'zh-HK': '一個基React + TypeScript 嘅未來科技風格煮嘢遊戲',
      'en-US': 'A futuristic cooking game built with React + TypeScript'
    };
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', descriptions[language] || '');
    
  }, []);

  // 监听语言变更事件
  useEffect(() => {
    const handleLanguageChange = (event: CustomEvent) => {
      const { language } = event.detail;
      if (language !== currentLanguage) {
        setCurrentLanguage(language);
        updateDocumentLanguage(language);
      }
    };

    window.addEventListener('languageChanged', handleLanguageChange as EventListener);
    
    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
    };
  }, [currentLanguage, updateDocumentLanguage]);

  // 初始化时更新文档语言
  useEffect(() => {
    updateDocumentLanguage(currentLanguage);
  }, [currentLanguage, updateDocumentLanguage]);

  // 翻译函数
  const t = useCallback((key: string, params?: Record<string, string>) => {
    return i18n.t(key, params);
  }, []);

  // 获取支持的语言列表
  const supportedLanguages = i18n.getSupportedLanguages();

  return {
    currentLanguage,
    changeLanguage,
    t,
    supportedLanguages,
    isLanguageChanging
  };
};

// 便捷的语言检Hook
export const useIsLanguage = (targetLanguage: Language): boolean => {
  const { currentLanguage } = useLanguage();
  return currentLanguage === targetLanguage;
};

// 便捷的简体中文检Hook
export const useIsSimplifiedChinese = (): boolean => {
  return useIsLanguage('zh-CN');
};

// 便捷的粤语检Hook
export const useIsCantonese = (): boolean => {
  return useIsLanguage('zh-HK');
};

// 便捷的英文检Hook
export const useIsEnglish = (): boolean => {
  return useIsLanguage('en-US');
};

// 便捷的中文检Hook（包括简体和粤语
export const useIsChinese = (): boolean => {
  const { currentLanguage } = useLanguage();
  return currentLanguage === 'zh-CN' || currentLanguage === 'zh-HK';
}; 
