import React from 'react';
import { LanguageSelector } from '../common/LanguageSelector';
import { useLanguage } from '../../hooks/useLanguage';
import { useMobile } from '../../hooks/useMobile';

export const LanguageSettings: React.FC = () => {
  const { currentLanguage, t, isLanguageChanging } = useLanguage();
  const isMobile = useMobile();

  const languageInfo = {
    'zh-CN': {
      name: '简体中文',
      description: '标准普通话，适合中国大陆用户',
      region: '中国大陆',
      population: '14 亿人'
    },
    'zh-HK': {
      name: '粵語',
      description: '香港粤语，适合香港、澳门及海外华人',
      region: '香港、澳门、海外华人社区',
      population: '8000 万人'
    },
    'en-US': {
      name: 'English',
      description: '美式英语，适合国际用户',
      region: '美国及英语国家',
      population: '3.3 亿人'
    }
  };

  const currentLangInfo = languageInfo[currentLanguage];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {t('settings.language.title', { 
            fallback: currentLanguage === 'zh-CN' ? '语言设置' : 
                      currentLanguage === 'zh-HK' ? '語言設定' : 'Language Settings' 
          })}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {t('settings.language.subtitle', {
            fallback: currentLanguage === 'zh-CN' ? '选择您偏好的语言，享受更好的游戏体验' :
                      currentLanguage === 'zh-HK' ? '選擇您偏好嘅語言，享受更好嘅遊戲體驗' :
                      'Choose your preferred language for a better gaming experience'
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 语言选择*/}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t('settings.language.selector.title', {
              fallback: currentLanguage === 'zh-CN' ? '选择语言' :
                        currentLanguage === 'zh-HK' ? '選擇語言' :
                        'Select Language'
            })}
          </h2>
          
          <LanguageSelector 
            showLabel={true}
            size="lg"
            className="mb-4"
          />

          {isLanguageChanging && (
            <div className="flex items-center space-x-2 text-cyan-600 dark:text-cyan-400">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              <span className="text-sm">
                {t('settings.language.changing', {
                  fallback: currentLanguage === 'zh-CN' ? '正在切换语言...' :
                            currentLanguage === 'zh-HK' ? '正在切換語言...' :
                            'Changing language...'
                })}
              </span>
            </div>
          )}
        </div>

        {/* 当前语言信息 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t('settings.language.current.title', {
              fallback: currentLanguage === 'zh-CN' ? '当前语言' :
                        currentLanguage === 'zh-HK' ? '當前語言' :
                        'Current Language'
            })}
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">
                {currentLanguage === 'zh-CN' ? '🇨🇳' : 
                 currentLanguage === 'zh-HK' ? '🇭🇰' : '🇺🇸'}
              </span>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {currentLangInfo.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {currentLangInfo.region}
                </p>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {currentLangInfo.description}
            </p>
            
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {t('settings.language.population', {
                fallback: currentLanguage === 'zh-CN' ? '使用人口' :
                          currentLanguage === 'zh-HK' ? '使用人口' :
                          'Population'
              })}: {currentLangInfo.population}
            </div>
          </div>
        </div>
      </div>

      {/* 语言特性说*/}
      <div className="mt-8 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('settings.language.features.title', {
            fallback: currentLanguage === 'zh-CN' ? '语言特性' :
                      currentLanguage === 'zh-HK' ? '語言特性' :
                      'Language Features'
          })}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              {t('settings.language.features.multilingual', {
                fallback: currentLanguage === 'zh-CN' ? '多语言支持' :
                          currentLanguage === 'zh-HK' ? '多語言支援' :
                          'Multilingual Support'
              })}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('settings.language.features.multilingual.desc', {
                fallback: currentLanguage === 'zh-CN' ? '支持简体中文、粤语和英文' :
                          currentLanguage === 'zh-HK' ? '支援簡體中文、粵語同英文' :
                          'Support for Simplified Chinese, Cantonese, and English'
              })}
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl"></span>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              {t('settings.language.features.realtime', {
                fallback: currentLanguage === 'zh-CN' ? '实时切换' :
                          currentLanguage === 'zh-HK' ? '實時切換' :
                          'Real-time Switch'
              })}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('settings.language.features.realtime.desc', {
                fallback: currentLanguage === 'zh-CN' ? '无需刷新页面即可切换语言' :
                          currentLanguage === 'zh-HK' ? '無需刷新頁面即可切換語言' :
                          'Switch languages without page refresh'
              })}
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">💾</span>
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">
              {t('settings.language.features.persistent', {
                fallback: currentLanguage === 'zh-CN' ? '持久保存' :
                          currentLanguage === 'zh-HK' ? '持久保存' :
                          'Persistent Storage'
              })}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('settings.language.features.persistent.desc', {
                fallback: currentLanguage === 'zh-CN' ? '语言选择会自动保存到本地' :
                          currentLanguage === 'zh-HK' ? '語言選擇會自動保存到本地' :
                          'Language preference is automatically saved locally'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* 移动端优化提*/}
      {isMobile && (
        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex items-start space-x-3">
            <span className="text-yellow-600 dark:text-yellow-400 text-lg">📱</span>
            <div className="text-sm text-yellow-800 dark:text-yellow-200">
              <p className="font-medium mb-1">
                {t('settings.language.mobile.tip.title', {
                  fallback: currentLanguage === 'zh-CN' ? '移动端提示' :
                            currentLanguage === 'zh-HK' ? '移動端提示' :
                            'Mobile Tip'
                })}
              </p>
              <p>
                {t('settings.language.mobile.tip.content', {
                  fallback: currentLanguage === 'zh-CN' ? '在移动设备上，您可以点击语言选择器来切换语言。所有设置都会自动同步。' :
                            currentLanguage === 'zh-HK' ? '喺移動設備上，您可以點擊語言選擇器嚟切換語言。所有設定都會自動同步。' :
                            'On mobile devices, you can tap the language selector to switch languages. All settings are automatically synchronized.'
                })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 
