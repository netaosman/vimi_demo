import { useState } from 'react';
import { useApp } from '../App';
import mascotImg from '../assets/images/mascot.png';
import { HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CalibrationScreen() {
    const { setScreen } = useApp();
    const [currentStep, setCurrentStep] = useState(1);
    const [difficulty, setDifficulty] = useState('medium');
    const [phase, setPhase] = useState<'question' | 'feedback'>('question');
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [showMascotFeedback, setShowMascotFeedback] = useState(false);
    const [mascotMessage, setMascotMessage] = useState('');

    const totalSteps = 5;

    const questions: Record<string, any[]> = {
        easy: [
            { q: "1 + 1", options: [1, 2, 3], a: 2 },
            { q: "3 + 2", options: [4, 5, 6], a: 5 },
            { q: "5 - 1", options: [3, 4, 2], a: 4 },
        ],
        medium: [
            { q: "4 + 3", options: [6, 7, 8], a: 7 },
            { q: "7 + 8", options: [14, 15, 16], a: 15 },
            { q: "10 - 4", options: [5, 6, 7], a: 6 },
        ],
        hard: [
            { q: "12 + 15", options: [25, 27, 29], a: 27 },
            { q: "24 ÷ 3", options: [6, 8, 9], a: 8 },
            { q: "15 × 3", options: [40, 45, 50], a: 45 },
        ]
    };

    const currentQuestion = questions[difficulty][(currentStep - 1) % 3] || questions[difficulty][0];

    const handleAnswer = (opt: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(opt);
        const correct = opt === currentQuestion.a;
        setIsCorrect(correct);

        setTimeout(() => {
            setPhase('feedback');
        }, 1200);
    };

    const handleFeedback = (type: 'easy' | 'okay' | 'hard') => {
        if (type === 'easy') {
            setMascotMessage("Ah, great. Let's make it harder!");
            setDifficulty('hard');
        } else if (type === 'hard') {
            setMascotMessage("No worries, let's try something simpler.");
            setDifficulty('easy');
        } else {
            setMascotMessage("Perfect! Let's keep going.");
        }

        setShowMascotFeedback(true);

        setTimeout(() => {
            setShowMascotFeedback(false);
            if (currentStep < totalSteps) {
                setCurrentStep(s => s + 1);
                setPhase('question');
                setSelectedAnswer(null);
                setIsCorrect(null);
            } else {
                setScreen('summary');
            }
        }, 2000);
    };

    return (
        <div className="flex flex-col h-screen bg-white relative overflow-hidden">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <button onClick={() => setScreen('path')} className="text-gray-400 p-2"><X size={24} /></button>
                <div className="flex-1 px-4">
                    <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-[#58CC02] h-full transition-all duration-500" style={{ width: `${(currentStep / totalSteps) * 100}%` }}></div>
                    </div>
                </div>
                <div className="flex items-center space-x-1 text-[#FF00FF] font-black italic">
                    <span className="text-sm">⚡</span>
                    <span>{currentStep * 25}</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col px-6 relative">
                <AnimatePresence mode="wait">
                    {phase === 'question' ? (
                        <motion.div
                            key="question"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="flex-1 flex flex-col"
                        >
                            <p className="text-gray-500 font-bold mb-4 uppercase tracking-wider text-sm mt-4">Select the answer</p>

                            {/* Question Area */}
                            <div className="flex-1 flex flex-col items-center justify-center space-y-12 pb-12">
                                <div className="flex items-center space-x-6 text-5xl font-black text-gray-800">
                                    <span>{currentQuestion.q.split(' ')[0]}</span>
                                    <span className="text-[#4A90E2]">{currentQuestion.q.split(' ')[1]}</span>
                                    <span>{currentQuestion.q.split(' ')[2]}</span>
                                    <span className="text-[#4A90E2]">=</span>
                                    <div className="w-20 h-20 bg-[#E0F2FE] border-4 border-[#BAE6FD] rounded-2xl flex items-center justify-center shadow-inner">
                                        ?
                                    </div>
                                </div>

                                <div className="w-full space-y-4 max-w-sm">
                                    {currentQuestion.options.map((opt: number) => {
                                        const isSelected = selectedAnswer === opt;
                                        const isCorrectOpt = opt === currentQuestion.a;

                                        let btnClass = "border-gray-200 text-gray-700 hover:border-[#4A90E2] hover:bg-[#F0F9FF]";
                                        if (isSelected) {
                                            btnClass = isCorrectOpt
                                                ? "border-[#58CC02] bg-[#E8F9E1] text-[#58CC02] shadow-[0_4px_0_0_#46A302]"
                                                : "border-[#FF4B4B] bg-[#FFEBEB] text-[#FF4B4B] shadow-[0_4px_0_0_#D33131]";
                                        }

                                        return (
                                            <button
                                                key={opt}
                                                disabled={selectedAnswer !== null}
                                                onClick={() => handleAnswer(opt)}
                                                className={`w-full p-6 rounded-2xl border-2 text-2xl font-black transition-all text-center relative ${btnClass}`}
                                            >
                                                {opt}
                                                {isSelected && (
                                                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                                        {isCorrectOpt ? "✔️" : "❌"}
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="feedback"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -50 }}
                            className="flex-1 flex flex-col items-center justify-center"
                        >
                            <div className="w-full max-w-md space-y-12">
                                <div className="text-center space-y-4">
                                    <div className="w-48 h-48 mx-auto relative">
                                        <img src={mascotImg} alt="Mascot" className="w-full h-full object-contain" />
                                        <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg border-4 border-white ${isCorrect ? 'bg-[#58CC02]' : 'bg-[#FF4B4B]'}`}>
                                            {isCorrect ? "👍" : "💪"}
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-800">
                                        {isCorrect ? "AMAZING JOB!" : "KEEP GOING!"}
                                    </h3>
                                    <p className="text-gray-500 font-bold">How was this question for you?</p>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <button
                                        onClick={() => handleFeedback('hard')}
                                        className="flex items-center p-5 rounded-2xl border-2 border-gray-200 hover:border-[#FF4B4B] hover:bg-[#FFEBEB] transition-all group"
                                    >
                                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl mr-4 group-hover:bg-white">🥵</div>
                                        <span className="text-xl font-bold text-gray-700">Too hard</span>
                                    </button>
                                    <button
                                        onClick={() => handleFeedback('okay')}
                                        className="flex items-center p-5 rounded-2xl border-2 border-gray-200 hover:border-[#4A90E2] hover:bg-[#F0F9FF] transition-all group"
                                    >
                                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl mr-4 group-hover:bg-white">😊</div>
                                        <span className="text-xl font-bold text-gray-700">It was okay</span>
                                    </button>
                                    <button
                                        onClick={() => handleFeedback('easy')}
                                        className="flex items-center p-5 rounded-2xl border-2 border-gray-200 hover:border-[#58CC02] hover:bg-[#E8F9E1] transition-all group"
                                    >
                                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl mr-4 group-hover:bg-white">😎</div>
                                        <span className="text-xl font-bold text-gray-700">Too easy</span>
                                    </button>
                                </div>

                                <div className="pt-8 text-center">
                                    <button className="text-[#4A90E2] font-black flex items-center justify-center mx-auto space-x-2">
                                        <HelpCircle size={20} />
                                        <span>ASK VIMI FOR HELP</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="p-6 text-center text-gray-400 font-black tracking-widest text-xs">
                QUESTION {currentStep} OF {totalSteps}
            </div>

            <AnimatePresence>
                {showMascotFeedback && (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        className="absolute inset-x-0 bottom-0 bg-[#EBF4FF] p-8 border-t-4 border-[#4A90E2] flex items-center space-x-6 rounded-t-3xl shadow-2xl z-20"
                    >
                        <img src={mascotImg} alt="Mascot" className="w-24 h-24 object-contain flex-shrink-0" />
                        <div className="bg-white p-4 rounded-2xl rounded-bl-none relative shadow-sm border-2 border-[#D1E9FF]">
                            <p className="font-black text-gray-800 text-lg leading-tight">{mascotMessage}</p>
                            <div className="absolute left-[-12px] bottom-0 w-0 h-0 border-t-[12px] border-t-transparent border-r-[12px] border-r-white border-b-0"></div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
