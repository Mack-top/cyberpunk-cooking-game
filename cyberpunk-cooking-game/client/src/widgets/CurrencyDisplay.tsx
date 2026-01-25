/**
 * 货币显示组件 - 展示双币制余额
 */

import React from 'react';
import { Badge } from '@/shared/ui/badge';
import { useUser } from '@/contexts/UserContext';

interface CurrencyDisplayProps {
    size?: 'sm' | 'md' | 'lg';
    showLabels?: boolean;
    className?: string;
}

const CurrencyDisplay: React.FC<CurrencyDisplayProps> = ({
    size = 'md',
    showLabels = false,
    className = ''
}) => {
    const { gameStats } = useUser();

    const sizeClasses = {
        sm: 'text-xs gap-2',
        md: 'text-sm gap-3',
        lg: 'text-base gap-4'
    };

    const iconSizes = {
        sm: 'text-base',
        md: 'text-lg',
        lg: 'text-xl'
    };

    return (
        <div className={`flex items-center ${sizeClasses[size]} ${className}`}>
            {/* 量子币 */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 rounded-full border border-yellow-500/30">
                <span className={iconSizes[size]}>🪙</span>
                <span className="font-mono font-bold text-yellow-400">
                    {gameStats.quantumCoins.toLocaleString()}
                </span>
                {showLabels && <span className="text-yellow-400/70 text-xs">量子币</span>}
            </div>

            {/* 神经碎片 */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/30">
                <span className={iconSizes[size]}>💎</span>
                <span className="font-mono font-bold text-purple-400">
                    {gameStats.neuralShards.toLocaleString()}
                </span>
                {showLabels && <span className="text-purple-400/70 text-xs">碎片</span>}
            </div>
        </div>
    );
};

export default CurrencyDisplay;
