import { useState, useEffect } from 'react';
import { useApp } from '../App';
import Button from '../components/ui/Button';
import mascotImg from '../assets/images/mascot.png';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroSessionScreen() {
    const { setScreen, setUserName, setGrade } = useApp();
    const [step, setStep] = useState(0);
    const [inputName, setInputName] = useState('');
    const [selectedGrade, setSelectedGrade] = useState('');

    const messages = [
        { type: 'bot', text: "Hi! I'm Vimi, your personal math tutor! 👋" },
        { type: 'bot', text: "Let's get to know each other. What's your name?" },
        { type: 'input_name' },
        { type: 'bot', text: (name: string) => `Nice to meet you, ${name}! What grade are you in?` },
        { type: 'input_grade' },
        { type: 'bot', text: "Awesome! I will ask you five short questions to understand your level. Ready?" },
        { type: 'cta', label: "LET'S DO IT!" }
    ];

    const handleNext = () => {
        if (step === 2 && !inputName) return;
        if (step === 4 && !selectedGrade) return;

        if (step === 6) {
            setScreen('calibration');
            return;
        }

        setStep(s => s + 1);
    };

    useEffect(() => {
        const currentMsg = messages[step];
        if (currentMsg?.type === 'bot') {
            const timer = setTimeout(() => {
                // Auto advance bot messages to show subsequent inputs or CTA
                if (step < 6) handleNext();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [step]);

    return (
        <div className="flex flex-col h-screen bg-white">
            {/* progress */}
            <div className="p-6">
                <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden">
                    <div className="bg-[#58CC02] h-full transition-all duration-500" style={{ width: `${(step / messages.length) * 100}%` }}></div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col pt-12">
                <AnimatePresence>
                    {messages.slice(0, step + 1).map((msg, idx) => {
                        if (msg.type === 'bot') {
                            const text = typeof msg.text === 'function' ? msg.text(inputName) : msg.text as string;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-start space-x-3"
                                >
                                    <div className="w-10 h-10 rounded-full bg-[#FFECEC] border-2 border-[#FFDADA] flex-shrink-0 flex items-center justify-center overflow-hidden">
                                        <img src={mascotImg} alt="Mascot" className="w-8 h-8 object-contain" />
                                    </div>
                                    <div className="bg-[#F3F4F6] p-4 rounded-2xl rounded-tl-none text-gray-800 font-bold shadow-sm max-w-[80%]">
                                        {text}
                                    </div>
                                </motion.div>
                            );
                        }

                        if (msg.type === 'input_name') {
                            if (step === idx) {
                                return (
                                    <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                                        <input
                                            type="text"
                                            value={inputName}
                                            onChange={(e) => setInputName(e.target.value)}
                                            placeholder="Type your name..."
                                            className="w-full p-4 rounded-2xl border-2 border-gray-200 text-lg font-bold focus:border-[#4A90E2] outline-none"
                                            autoFocus
                                        />
                                        <Button size="lg" onClick={() => { setUserName(inputName); handleNext(); }}>
                                            Confirm
                                        </Button>
                                    </motion.div>
                                );
                            } else if (step > idx) {
                                // User answer bubble
                                return (
                                    <div key={idx} className="flex justify-end">
                                        <div className="bg-[#4A90E2] text-white p-4 rounded-2xl rounded-tr-none font-bold shadow-sm max-w-[80%]">
                                            {inputName}
                                        </div>
                                    </div>
                                );
                            }
                        }

                        if (msg.type === 'input_grade') {
                            if (step === idx) {
                                const grades = [
                                    { label: 'Grade 3', value: '3', color: 'bg-[#2B97E2]' },
                                    { label: 'Grade 4', value: '4', color: 'bg-[#FF9600]' },
                                    { label: 'Grade 5', value: '5', color: 'bg-[#FF4B4B]' },
                                    { label: 'Grade 6', value: '6', color: 'bg-[#CE82FF]' },
                                    { label: 'Grade 7', value: '7', color: 'bg-[#58CC02]' },
                                    { label: 'Grade 8', value: '8', color: 'bg-[#2B97E2]' },
                                ];
                                return (
                                    <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col space-y-3">
                                        {grades.map(g => (
                                            <button
                                                key={g.label}
                                                onClick={() => { setSelectedGrade(g.label); setGrade(g.label); }}
                                                className={`flex items-center p-3 rounded-2xl border-2 transition-all text-left ${selectedGrade === g.label ? 'border-[#84D8FF] bg-[#E1F5FF]' : 'border-gray-200 hover:bg-gray-50'}`}
                                            >
                                                <div className={`w-10 h-10 ${g.color} rounded-lg flex items-center justify-center text-white font-black text-xl mr-4 shadow-[0_2px_0_0_rgba(0,0,0,0.1)]`}>
                                                    {g.value}
                                                </div>
                                                <span className={`text-xl font-bold ${selectedGrade === g.label ? 'text-[#2B97E2]' : 'text-gray-600'}`}>
                                                    {g.label}
                                                </span>
                                            </button>
                                        ))}
                                        {selectedGrade && (
                                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="pt-4 sticky bottom-0 bg-white/80 backdrop-blur-sm -mx-6 px-6 pb-2">
                                                <Button variant="success" size="lg" onClick={handleNext}>
                                                    CONTINUE
                                                </Button>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                );
                            } else if (step > idx) {
                                return (
                                    <div key={idx} className="flex justify-end">
                                        <div className="bg-[#4A90E2] text-white p-4 rounded-2xl rounded-tr-none font-bold shadow-sm max-w-[80%]">
                                            {selectedGrade}
                                        </div>
                                    </div>
                                );
                            }
                        }

                        if (msg.type === 'cta' && step === idx) {
                            return (
                                <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="pt-8">
                                    <Button variant="success" size="lg" onClick={handleNext}>
                                        {msg.label}
                                    </Button>
                                </motion.div>
                            );
                        }

                        return null;
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}
