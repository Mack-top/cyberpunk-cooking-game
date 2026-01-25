import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useMobile } from '../../hooks/useMobile';
import {
  dialogueManager,
  NPC,
  DialogueNode,
  DialogueResponse,
  DialogueHistory
} from '@shared/utils/ai-system';

interface DialogueInterfaceProps {
  npcId: string;
  onClose: () => void;
  className?: string;
  playerData?: any;
}

export const DialogueInterface: React.FC<DialogueInterfaceProps> = ({
  npcId,
  onClose,
  className = '',
  playerData: initialPlayerData
}) => {
  const { t, currentLanguage } = useLanguage();
  const isMobile = useMobile();
  const [currentNode, setCurrentNode] = useState<DialogueNode | null>(null);
  const [dialogueHistory, setDialogueHistory] = useState<DialogueHistory[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [playerData, setPlayerData] = useState<any>(initialPlayerData || {
    level: 1,
    relationships: {},
    quests: {},
    location: 'kitchen',
    inventory: {}
  });

  const dialogueEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  // 初始化对
  useEffect(() => {
    const npc = dialogueManager.getNPC(npcId);
    if (npc) {
      const startNode = dialogueManager.startDialogue(npcId, playerData);
      if (startNode) {
        setCurrentNode(startNode);
        addToHistory(npc.name, startNode.text);
      }
    }
  }, [npcId]);

  // 自动滚动到底
  useEffect(() => {
    dialogueEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dialogueHistory]);

  // 清理定时
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // 添加对话到历史记
  const addToHistory = (speaker: string, text: string) => {
    const newEntry: DialogueHistory = {
      npcId,
      speaker,
      text,
      timestamp: new Date()
    };
    setDialogueHistory(prev => [...prev, newEntry]);
  };

  // 处理玩家响应
  const handleResponse = async (responseIndex: number) => {
    if (!currentNode || !currentNode.responses[responseIndex]) return;

    const response = currentNode.responses[responseIndex];

    // 添加玩家响应到历史记
    addToHistory('玩家', response.text);

    // 显示打字效果
    setIsTyping(true);

    // 模拟 NPC 思考时
    await new Promise(resolve => {
      typingTimeoutRef.current = setTimeout(resolve, 1000 + Math.random() * 2000);
    });

    // 继续对话
    const nextNode = dialogueManager.continueDialogue(responseIndex, playerData);

    if (nextNode) {
      setCurrentNode(nextNode);
      addToHistory(dialogueManager.getNPC(npcId)?.name || 'NPC', nextNode.text);
    } else {
      // 对话结束
      addToHistory('系统', getFarewellMessage());
      setTimeout(() => {
        onClose();
      }, 2000);
    }

    setIsTyping(false);
  };

  // 获取告别消息
  const getFarewellMessage = (): string => {
    const messages = {
      'zh-CN': '链路已挂断。期待下一次意识共振。',
      'zh-HK': '链路已掛斷。期待下一次意識共振。',
      'en-US': 'Link terminated. Awaiting next consciousness resonance.'
    };
    return messages[currentLanguage] || messages['zh-CN'];
  };

  // 获取 NPC 信息
  const npc = dialogueManager.getNPC(npcId);
  if (!npc) return null;

  return (
    <div className={`
      fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4
      ${className}
    `}>
      <div className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh]
        flex flex-col ${isMobile ? 'mx-2' : ''}
      `}>
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">
                {npc.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {npc.name} <span className="text-[10px] opacity-40">#ID-ALPHA-77</span>
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {getMoodDisplay(npc.currentMood)}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 对话内容 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {dialogueHistory.map((entry, index) => (
            <div
              key={index}
              className={`flex ${entry.speaker === '玩家' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`
                max-w-[80%] p-3 rounded-lg ${entry.speaker === '玩家'
                  ? 'bg-cyan-600/80 text-white border border-cyan-400/30'
                  : entry.speaker === '系统'
                    ? 'bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 font-mono text-xs italic'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-600/30'
                }
              `}>
                <p className="text-sm">{entry.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {entry.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}

          {/* 打字指示*/}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={dialogueEndRef} />
        </div>

        {/* 响应选项 */}
        {currentNode && currentNode.responses && !isTyping && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="space-y-2">
              {currentNode.responses.map((response, index) => (
                <button
                  key={index}
                  onClick={() => handleResponse(index)}
                  className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors border border-gray-200 dark:border-gray-600"
                >
                  <p className="text-gray-900 dark:text-white">{response.text}</p>
                  {response.effects.length > 0 && (
                    <div className="flex items-center space-x-2 mt-2">
                      {response.effects.map((effect, effectIndex) => (
                        <span
                          key={effectIndex}
                          className="text-xs px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded"
                        >
                          {getEffectDisplay(effect)}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 移动端优化提*/}
        {isMobile && (
          <div className="px-4 pb-4">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              {currentLanguage === 'zh-CN' ? '点击选项继续对话' :
                currentLanguage === 'zh-HK' ? '點擊選項繼續對話' :
                  'Tap options to continue dialogue'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// 获取心情显示
const getMoodDisplay = (mood: any): string => {
  const moodMap = {
    'calm': { 'zh-CN': '静态均衡', 'zh-HK': '靜態均衡', 'en-US': 'Static Equilibrium' },
    'energetic': { 'zh-CN': '高频共振', 'zh-HK': '高頻共振', 'en-US': 'High Frequency' },
    'focused': { 'zh-CN': '高阶聚焦', 'zh-HK': '高階聚焦', 'en-US': 'High-Tier Focus' },
    'tired': { 'zh-CN': '资源负载', 'zh-HK': '資源負載', 'en-US': 'Resource Load' },
    'sleepy': { 'zh-CN': '休眠预警', 'zh-HK': '休眠預警', 'en-US': 'Hibernation' },
    'cheerful': { 'zh-CN': '积级共振', 'zh-HK': '積級共振', 'en-US': 'Positive Resonance' }
  };

  const currentMood = moodMap[mood.primary as keyof typeof moodMap];
  if (!currentMood) return mood.primary;

  // 这里应该根据当前语言返回对应文本
  return currentMood['zh-CN'] || mood.primary;
};

// 获取效果显示
const getEffectDisplay = (effect: any): string => {
  const effectMap = {
    'relationship': { 'zh-CN': '共振修正', 'zh-HK': '共振修正', 'en-US': 'Resonance Mod' },
    'quest': { 'zh-CN': '链路变更', 'zh-HK': '鏈路變更', 'en-US': 'Link Change' },
    'knowledge': { 'zh-CN': '数据上传', 'zh-HK': '數據上傳', 'en-US': 'Data Upload' },
    'item': { 'zh-CN': '物质获取', 'zh-HK': '物質獲取', 'en-US': 'Matter Acquisition' }
  };

  const currentEffect = effectMap[effect.type as keyof typeof effectMap];
  if (!currentEffect) return effect.type;

  return currentEffect['zh-CN'] || effect.type;
};

// NPC 列表组件
export const NPCList: React.FC<{ onSelectNPC: (npcId: string) => void }> = ({ onSelectNPC }) => {
  const { t, currentLanguage } = useLanguage();
  const npcs = dialogueManager.getAllNPCs();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {npcs.map(npc => (
        <div
          key={npc.id}
          onClick={() => onSelectNPC(npc.id)}
          className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                {npc.name.charAt(0)}
              </span>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {npc.name}
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {npc.location}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {currentLanguage === 'zh-CN' ? '人格指纹' :
                  currentLanguage === 'zh-HK' ? '人格指紋' : 'Persona Fingerprint'}
              </span>
              <div className="flex space-x-1">
                {npc.personality.traits.slice(0, 3).map((trait, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {currentLanguage === 'zh-CN' ? '波动特征' :
                  currentLanguage === 'zh-HK' ? '波動特徵' : 'Fluctuation Profile'}
              </span>
              <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                {getMoodDisplay(npc.currentMood)}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}; 
