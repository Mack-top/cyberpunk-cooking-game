import React from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog';
import { Input } from '@/shared/ui/input';
import { AlertTriangle, Terminal, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/shared/ui/button';

interface CyberDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: React.ReactNode;
    variant?: 'info' | 'success' | 'warning' | 'danger' | 'input';
    confirmText?: string;
    cancelText?: string;
    onConfirm: (inputValue?: string) => void;
    onCancel?: () => void;
    inputPlaceholder?: string; // Only for 'input' variant
}

export function CyberDialog({
    open,
    onOpenChange,
    title,
    description,
    variant = 'info',
    confirmText = '确认执行',
    cancelText = '取消',
    onConfirm,
    onCancel,
    inputPlaceholder = '请输入数据...'
}: CyberDialogProps) {
    const [inputValue, setInputValue] = React.useState('');

    const getVariantStyles = () => {
        switch (variant) {
            case 'success':
                return {
                    border: 'border-green-500',
                    icon: <CheckCircle2 className="w-6 h-6 text-green-400" />,
                    titleColor: 'text-green-400',
                    buttonClass: 'bg-green-900/50 hover:bg-green-800 text-green-100 border-green-500',
                };
            case 'warning':
                return {
                    border: 'border-yellow-500',
                    icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
                    titleColor: 'text-yellow-400',
                    buttonClass: 'bg-yellow-900/50 hover:bg-yellow-800 text-yellow-100 border-yellow-500',
                };
            case 'danger':
                return {
                    border: 'border-red-500',
                    icon: <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />,
                    titleColor: 'text-red-500',
                    buttonClass: 'bg-red-900/50 hover:bg-red-800 text-red-100 border-red-500',
                };
            case 'input':
                return {
                    border: 'border-blue-500',
                    icon: <Terminal className="w-6 h-6 text-blue-500" />,
                    titleColor: 'text-blue-400',
                    buttonClass: 'bg-blue-900/50 hover:bg-blue-800 text-blue-100 border-blue-500',
                };
            default: // info
                return {
                    border: 'border-cyan-500',
                    icon: <Terminal className="w-6 h-6 text-cyan-400" />,
                    titleColor: 'text-cyan-400',
                    buttonClass: 'bg-cyan-900/50 hover:bg-cyan-800 text-cyan-100 border-cyan-500',
                };
        }
    };

    const styles = getVariantStyles();

    const handleConfirm = () => {
        if (variant === 'input') {
            onConfirm(inputValue);
        } else {
            onConfirm();
        }
        onOpenChange(false);
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className={`bg-black/95 backdrop-blur-xl border-2 ${styles.border} shadow-[0_0_50px_rgba(0,0,0,0.8)] max-w-md`}>
                {/* 装饰性扫描线 */}
                <div className="absolute inset-0 pointer-events-none bg-[url('https://transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>

                <AlertDialogHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg bg-black/50 border ${styles.border}`}>
                            {styles.icon}
                        </div>
                        <AlertDialogTitle className={`text-xl font-black tracking-wider uppercase ${styles.titleColor}`}>
                            {title} //
                        </AlertDialogTitle>
                    </div>
                    <AlertDialogDescription className="text-gray-300 font-mono text-sm leading-relaxed">
                        {description}
                    </AlertDialogDescription>

                    {variant === 'input' && (
                        <div className="mt-4">
                            <Input
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder={inputPlaceholder}
                                className={`bg-black/50 border ${styles.border} text-white font-mono focus:ring-1 focus:ring-current`}
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleConfirm();
                                    }
                                }}
                            />
                        </div>
                    )}
                </AlertDialogHeader>

                <AlertDialogFooter className="gap-3 sm:gap-0 mt-6">
                    {variant !== 'info' && variant !== 'success' && (
                        <AlertDialogCancel
                            onClick={onCancel}
                            className="bg-black border-gray-700 text-gray-400 hover:bg-gray-900 hover:text-white font-mono uppercase tracking-widest"
                        >
                            {cancelText}
                        </AlertDialogCancel>
                    )}

                    <AlertDialogAction
                        onClick={handleConfirm}
                        className={cn("font-mono font-bold uppercase tracking-widest border transition-all duration-300", styles.buttonClass)}
                    >
                        {confirmText}
                    </AlertDialogAction>
                </AlertDialogFooter>

                {/* 角落装饰 */}
                <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${styles.border} -mt-px -ml-px`}></div>
                <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${styles.border} -mt-px -mr-px`}></div>
                <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${styles.border} -mb-px -ml-px`}></div>
                <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${styles.border} -mb-px -mr-px`}></div>
            </AlertDialogContent>
        </AlertDialog>
    );
}
