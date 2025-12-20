import React, { useState, useEffect } from 'react';
import { Sprout, Cloud, Droplets, Sun } from 'lucide-react';

interface LoaderProps {
    message?: string;
    showDetails?: boolean;
}

const loadingMessages = [
    '🌾 Analyzing crop data...',
    '📊 Processing market trends...',
    '💧 Checking irrigation patterns...',
    '🌡️ Evaluating weather conditions...',
    '🚜 Scanning farming regions...',
    '📈 Calculating yield predictions...',
    '🤖 Running AI analysis...',
    '🌍 Mapping agricultural zones...',
    '💰 Assessing market prices...',
    '🌱 Growing insights...',
];

export const Loader: React.FC<LoaderProps> = ({
    message = 'Loading agricultural data...',
    showDetails = true
}) => {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [displayMessage, setDisplayMessage] = useState(loadingMessages[0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        setDisplayMessage(loadingMessages[currentMessageIndex]);
    }, [currentMessageIndex]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4">
            <div className="max-w-md w-full">
                {/* Main Loader Container */}
                <div className="glass-effect rounded-2xl p-8 shadow-2xl text-center space-y-8">
                    {/* Animated Icon Grid */}
                    <div className="flex justify-center gap-4 h-24">
                        {/* Sprout - Main Icon */}
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-full opacity-20 animate-pulse"></div>
                            <div className="absolute inset-0 bg-green-500/10 rounded-full animate-ping opacity-75"></div>
                            <Sprout className="w-12 h-12 text-green-600 dark:text-green-400 relative z-10 animate-bounce" />
                        </div>

                        {/* Supporting Icons */}
                        <div className="flex flex-col gap-2 justify-between">
                            <div className="animate-pulse" style={{ animationDelay: '0s' }}>
                                <Droplets className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                            </div>
                            <div className="animate-pulse" style={{ animationDelay: '0.5s' }}>
                                <Cloud className="w-6 h-6 text-gray-400 dark:text-gray-300" />
                            </div>
                            <div className="animate-pulse" style={{ animationDelay: '1s' }}>
                                <Sun className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />
                            </div>
                        </div>
                    </div>

                    {/* Main Message */}
                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                            CropAI Intelligence
                        </h2>
                        <p className="text-gray-700 dark:text-gray-300 font-medium">{message}</p>
                    </div>

                    {/* Animated Loading Bar */}
                    <div className="space-y-2">
                        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-green-500 via-blue-500 to-green-500 rounded-full animate-pulse"
                                style={{
                                    animation: 'slideInOut 3s ease-in-out infinite'
                                }}>
                            </div>
                        </div>
                        <style>{`
              @keyframes slideInOut {
                0% {
                  transform: translateX(-100%);
                }
                50% {
                  transform: translateX(100%);
                }
                100% {
                  transform: translateX(-100%);
                }
              }
            `}</style>
                    </div>

                    {/* Details Section */}
                    {showDetails && (
                        <div className="space-y-4 pt-4 border-t border-white/10">
                            {/* Dynamic Message */}
                            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium h-6 flex items-center justify-center">
                                <span className="inline-block animate-fade-in">
                                    {displayMessage}
                                </span>
                            </p>

                            {/* Progress Dots */}
                            <div className="flex justify-center gap-2">
                                {[0, 1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500"
                                        style={{
                                            animation: `pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
                                            animationDelay: `${i * 0.3}s`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Status Text */}
                            <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-widest">
                                Processing Data • AI Analysis Running
                            </p>
                        </div>
                    )}

                    {/* Footer Info */}
                    <div className="text-center space-y-2 text-xs text-gray-600 dark:text-gray-400">
                        <p>🚀 Agricultural Intelligence Platform</p>
                        <p className="opacity-70">Smart farming insights for Indian agriculture</p>
                    </div>
                </div>

                {/* Secondary Loading Indicator */}
                <div className="mt-6 flex justify-center gap-1">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="w-1 h-8 rounded-full bg-gradient-to-b from-green-400 to-green-600 opacity-60"
                            style={{
                                animation: `bounce 1.4s ease-in-out infinite`,
                                animationDelay: `${i * 0.2}s`,
                            }}
                        />
                    ))}
                </div>

                <style>{`
          @keyframes bounce {
            0%, 80%, 100% {
              transform: scaleY(0.5);
              opacity: 0.5;
            }
            40% {
              transform: scaleY(1);
              opacity: 1;
            }
          }
          
          @keyframes fade-in {
            0%, 100% {
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
          }
        `}</style>
            </div>
        </div>
    );
};

export default Loader;
