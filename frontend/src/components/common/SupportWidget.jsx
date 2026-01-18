import React, { useState, useEffect } from 'react';
import { Heart, X, MessageCircle, TrendingUp, Sun } from 'lucide-react';

const quotes = [
    "Rejection is just redirection.",
    "Your value doesn't decrease based on someone's inability to see your worth.",
    "Every 'no' brings you one step closer to a 'yes'.",
    "Focus on what you can control: your effort and your preparation.",
    "You are not your job status. You are a person with skills and potential."
];

const SupportWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [quote, setQuote] = useState('');
    const [view, setView] = useState('main'); // main, coping

    useEffect(() => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, [isOpen]);

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-pink-500 text-white p-3 rounded-full shadow-lg hover:bg-pink-600 transition-all hover:scale-105 z-50 animate-bounce group"
            >
                <Heart className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 w-80 bg-white rounded-xl shadow-2xl border border-pink-100 z-50 overflow-hidden animate-fade-in-up">
            <div className="bg-pink-500 p-4 text-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 fill-current" />
                    <span className="font-semibold">Career Companion</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="p-4">
                {view === 'main' ? (
                    <div className="space-y-4">
                        <div className="bg-pink-50 p-4 rounded-lg border border-pink-100 italic text-pink-700 text-sm text-center">
                            "{quote}"
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setView('coping')}
                                className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100"
                            >
                                <Sun className="w-6 h-6 text-orange-400 mb-1" />
                                <span className="text-xs font-medium text-gray-700">Motivation</span>
                            </button>
                            <button className="flex flex-col items-center justify-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100 cursor-not-allowed opacity-50">
                                <TrendingUp className="w-6 h-6 text-green-500 mb-1" />
                                <span className="text-xs font-medium text-gray-700">Track Progress</span>
                            </button>
                        </div>

                        <div className="text-xs text-gray-400 text-center mt-2">
                            Remember: You are doing great!
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <h4 className="font-semibold text-gray-800">Dealing with Rejection</h4>
                        <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
                            <li>Don't take it personally. It's often about fit, not worth.</li>
                            <li>Ask for feedback, but don't obsess over it.</li>
                            <li>Take a break. Do something you love today.</li>
                            <li>Review your wins. You've come this far!</li>
                        </ul>
                        <button
                            onClick={() => setView('main')}
                            className="w-full py-2 bg-pink-100 text-pink-700 rounded-lg text-sm font-medium hover:bg-pink-200"
                        >
                            Back to Home
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupportWidget;
