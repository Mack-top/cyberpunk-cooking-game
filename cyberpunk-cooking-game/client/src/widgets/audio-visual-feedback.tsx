import React, { useEffect, useRef } from 'react';
import { audioSystem, audioEventManager, triggerAudioEvent, AUDIO_EVENTS } from '@/data/audio-system';
import { visualEffectsSystem, effectTriggerManager, triggerVisualEffect, EFFECT_TRIGGERS } from '@/data/visual-effects-system';
import { t } from '@shared/utils/i18n';

interface AudioVisualFeedbackProps {
  children: React.ReactNode;
  enableAudio?: boolean;
  enableVisualEffects?: boolean;
}

export const AudioVisualFeedback: React.FC<AudioVisualFeedbackProps> = ({
  children,
  enableAudio = true,
  enableVisualEffects = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 初始化视觉特效系
    if (enableVisualEffects && canvasRef.current) {
      visualEffectsSystem.initializeCanvas(canvasRef.current);
    }

    // 设置音效系统
    if (enableAudio) {
      audioEventManager.enable();
    } else {
      audioEventManager.disable();
    }

    return () => {
      visualEffectsSystem.dispose();
    };
  }, [enableAudio, enableVisualEffects]);

  // 处理窗口大小变化
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 添加全局事件监听
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      // 尝试恢复音频上下文
      audioSystem.resume();

      if (enableAudio) {
        triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
      }

      if (enableVisualEffects) {
        triggerVisualEffect(EFFECT_TRIGGERS.UI.BUTTON_SUCCESS, {
          mouseX: event.clientX,
          mouseY: event.clientY
        });
      }
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'BUTTON' && enableAudio) {
        triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_HOVER);
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enableAudio, enableVisualEffects]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* 视觉特效画布 */}
      {enableVisualEffects && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50"
          style={{ mixBlendMode: 'screen' }}
        />
      )}

      {/* 主要内容 */}
      {children}
    </div>
  );
};

// 增强按钮组件，集成音效和视觉反馈
interface EnhancedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'success' | 'error' | 'cyber';
  soundEffect?: string;
  visualEffect?: string;
  children: React.ReactNode;
}

export const EnhancedButton: React.FC<EnhancedButtonProps> = ({
  variant = 'default',
  soundEffect,
  visualEffect,
  onClick,
  children,
  className = '',
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // 播放音效
    if (soundEffect) {
      triggerAudioEvent(soundEffect);
    } else {
      triggerAudioEvent(AUDIO_EVENTS.UI.BUTTON_CLICK);
    }

    // 播放视觉特效
    if (visualEffect && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      triggerVisualEffect(visualEffect, {
        element: buttonRef.current,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    }

    // 执行原始点击事件
    if (onClick) {
      onClick(event);
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white';
      case 'error':
        return 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white';
      case 'cyber':
        return 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white border border-cyan-400/50 shadow-lg shadow-cyan-500/25';
      default:
        return 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white';
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`
        px-4 py-2 rounded-lg font-medium transition-all duration-200 
        transform hover:scale-105 active:scale-95
        ${getVariantClasses()}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

// 音效控制面板组件
export const AudioControlPanel: React.FC = () => {
  const [audioConfig, setAudioConfig] = React.useState(audioSystem.getConfig());
  const [masterVolume, setMasterVolume] = React.useState(1.0);

  const handleVolumeChange = (category: string, volume: number) => {
    audioSystem.setVolume(category, volume);
    setAudioConfig(audioSystem.getConfig());
  };

  const handleMasterVolumeChange = (volume: number) => {
    audioSystem.setMasterVolume(volume);
    setMasterVolume(volume);
  };

  const handleToggleCategory = (category: string, enabled: boolean) => {
    audioSystem.toggleCategory(category, enabled);
    setAudioConfig(audioSystem.getConfig());
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-md border border-gray-600/50 rounded-lg p-4 space-y-4">
      <h3 className="text-cyan-400 font-bold text-lg">{t('settings.audio.title')}</h3>

      {/* 主音量 */}
      <div className="space-y-2">
        <label className="text-white text-sm">{t('settings.audio.master')}</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={masterVolume}
          onChange={(e) => handleMasterVolumeChange(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      {/* 分类音量控制 */}
      {Object.entries(audioConfig).map(([category, config]) => (
        <div key={category} className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-white text-sm capitalize">{t(`settings.audio.${category}`)}</label>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => handleToggleCategory(category, e.target.checked)}
              className="rounded"
            />
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={config.volume}
            onChange={(e) => handleVolumeChange(category, parseFloat(e.target.value))}
            disabled={!config.enabled}
            className="w-full"
          />
        </div>
      ))}

      {/* 测试按钮 */}
      <div className="grid grid-cols-2 gap-2">
        <EnhancedButton
          variant="cyber"
          soundEffect={AUDIO_EVENTS.UI.SUCCESS}
          onClick={() => { }}
        >
          {t('settings.audio.test_success')}
        </EnhancedButton>
        <EnhancedButton
          variant="error"
          soundEffect={AUDIO_EVENTS.UI.ERROR}
          onClick={() => { }}
        >
          {t('settings.audio.test_error')}
        </EnhancedButton>
      </div>
    </div>
  );
};

// 视觉特效控制面板
// 视觉特效控制面板
export const VisualEffectsControlPanel: React.FC = () => {
  const [effectCount, setEffectCount] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setEffectCount(visualEffectsSystem.getActiveEffectCount());
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const testEffect = (effectId: string) => {
    const position = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    };
    visualEffectsSystem.playEffect(effectId, position);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-md border border-gray-600/50 rounded-lg p-4 space-y-4">
      <h3 className="text-purple-400 font-bold text-lg">{t('settings.visual.title')}</h3>

      <div className="text-sm text-gray-300">
        {t('settings.visual.active_count')}: <span className="text-purple-400 font-bold">{effectCount}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <EnhancedButton
          variant="cyber"
          onClick={() => testEffect('ingredient-sparkle')}
        >
          {t('settings.visual.ingredient_sparkle')}
        </EnhancedButton>
        <EnhancedButton
          variant="success"
          onClick={() => testEffect('quality-burst')}
        >
          {t('settings.visual.quality_burst')}
        </EnhancedButton>
        <EnhancedButton
          variant="default"
          onClick={() => testEffect('cooking-steam')}
        >
          {t('settings.visual.cooking_steam')}
        </EnhancedButton>
        <EnhancedButton
          variant="cyber"
          onClick={() => testEffect('cyber-glitch')}
        >
          {t('settings.visual.cyber_glitch')}
        </EnhancedButton>
      </div>

      <EnhancedButton
        variant="error"
        onClick={() => visualEffectsSystem.stopAllEffects()}
        className="w-full"
      >
        {t('settings.visual.stop_all')}
      </EnhancedButton>
    </div>
  );
};

export default AudioVisualFeedback;
