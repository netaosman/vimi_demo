import { useApp } from '../App';
import Button from '../components/ui/Button';
import mascotImg from '../assets/images/mascot.png';
import { Trophy, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SummaryScreen() {
    const { setScreen, unlockWeekly } = useApp();

    const handleComplete = () => {
        unlockWeekly();
        setScreen('path');
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen p-8 bg-gradient-to-b from-white to-[#F0F9FF]">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center space-y-8 text-center"
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-[#FFD700] rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <img src={mascotImg} alt="Mascot" className="w-48 h-48 object-contain relative z-10" />
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute -top-4 -right-4 bg-[#FFD700] p-3 rounded-full shadow-lg border-4 border-white"
                    >
                        <Trophy size={32} className="text-white" />
                    </motion.div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tight">Lesson Completed!</h2>
                    <p className="text-xl font-bold text-[#4A90E2]">You did it! You're ready to start your journey.</p>
                </div>

                <div className="flex space-x-2">
                    {[1, 2, 3].map(i => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.6 + (i * 0.1) }}
                        >
                            <Star size={32} className="text-[#FFD700] fill-[#FFD700]" />
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <div className="w-full max-w-sm mt-16">
                <Button size="lg" variant="success" onClick={handleComplete}>
                    Open my weekly plan
                    <ArrowRight className="ml-2" />
                </Button>
            </div>
        </div>
    );
}
