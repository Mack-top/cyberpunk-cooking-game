import React, { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { i18n, Language, getLanguage, setLanguage } from '@shared/utils/i18n';

interface LanguageSelectorProps {
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  className = '',
  showLabel = true,
  size = 'md'
}) => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage = getLanguage();
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3'
  };

  const handleLanguageChange = (language: Language) => {
    setLanguage(language);
    setIsOpen(false);
    
    // 触发语言变更事件
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language } }));
  };

  const getLanguageDisplayName = (code: Language) => {
    const languages = i18n.getSupportedLanguages();
    const lang = languages.find(l => l.code === code);
    return lang ? lang.nativeName : code;
  };

  const getLanguageFlag = (code: Language) => {
    const flags = {
      'zh-CN': '🇨🇳',
      'zh-HK': '🇭🇰',
      'en-US': '🇺🇸'
    };
    return flags[code] || '🌐';
  };

  return (
    <div className={`relative ${className}`}>
      {showLabel && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          语言 / Language
        </label>
      )}
      
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 
            rounded-lg shadow-sm px-3 py-2 text-left cursor-pointer
            hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 
            focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200
            ${sizeClasses[size]}
          `}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getLanguageFlag(currentLanguage)}</span>
              <span className="font-medium">
                {getLanguageDisplayName(currentLanguage)}
              </span>
            </div>
            <svg
              className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>

        {isOpen && (
          <>
            {/* 背景遮罩 */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            
            {/* 下拉菜单 */}
            <div className="absolute z-20 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
              <ul className="py-1 max-h-60 overflow-auto">
                {i18n.getSupportedLanguages().map((language) => (
                  <li key={language.code}>
                    <button
                      type="button"
                      onClick={() => handleLanguageChange(language.code)}
                      className={`
                        w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700
                        transition-colors duration-150 flex items-center space-x-3
                        ${currentLanguage === language.code 
                          ? 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300' 
                          : 'text-gray-900 dark:text-gray-100'
                        }
                      `}
                    >
                      <span className="text-lg">{getLanguageFlag(language.code)}</span>
                      <div className="flex flex-col">
                        <span className="font-medium">{language.nativeName}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {language.name}
                        </span>
                      </div>
                      {currentLanguage === language.code && (
                        <svg
                          className="ml-auto h-4 w-4 text-cyan-600 dark:text-cyan-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>

      {/* 移动端优化提*/}
      {isMobile && (
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          点击选择语言 / Tap to select language
        </p>
      )}
    </div>
  );
};

// 便捷的语言切换按钮
export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const currentLanguage = getLanguage();
  const languages: Language[] = ['zh-CN', 'zh-HK', 'en-US'];
  
  const getNextLanguage = () => {
    const currentIndex = languages.indexOf(currentLanguage);
    const nextIndex = (currentIndex + 1) % languages.length;
    return languages[nextIndex];
  };

  const handleToggle = () => {
    const nextLang = getNextLanguage();
    setLanguage(nextLang);
    
    // 触发语言变更事件
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: nextLang } }));
  };

  const getLanguageFlag = (code: Language) => {
    const flags = {
      'zh-CN': '🇨🇳',
      'zh-HK': '🇭🇰',
      'en-US': '🇺🇸'
    };
    return flags[code] || '🌐';
  };

  return (
    <button
      onClick={handleToggle}
      className={`
        p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 
        dark:hover:bg-gray-700 transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-cyan-500
        ${className}
      `}
      title={`当前语言: ${getLanguageDisplayName(currentLanguage)} / Current: ${getLanguageDisplayName(currentLanguage)}`}
    >
      <span className="text-lg">{getLanguageFlag(currentLanguage)}</span>
    </button>
  );
};

// 获取语言显示名称的辅助函
const getLanguageDisplayName = (code: Language) => {
  const languages = i18n.getSupportedLanguages();
  const lang = languages.find(l => l.code === code);
  return lang ? lang.nativeName : code;
}; 
