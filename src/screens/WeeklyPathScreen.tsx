import { useApp } from '../App';
import { Lock, Star, MessageCircle, BookOpen, Trophy } from 'lucide-react';

export default function WeeklyPathScreen() {
    const { setScreen, unlockedWeeklySteps } = useApp();

    return (
        <div className="flex flex-col h-screen bg-gray-50 overflow-y-auto">
            {/* Header */}
            <div className="bg-[#4A90E2] text-white p-4 sticky top-0 z-10 shadow-md">
                <div className="flex items-center space-x-4">
                    <div className="p-2 bg-white/20 rounded-lg">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <div className="text-lg font-black italic">Weekly Path</div>
                    </div>
                </div>
            </div>

            {/* Path */}
            <div className="flex-1 px-4 py-12 relative flex flex-col items-center space-y-16">
                {/* Intro Session Node */}
                <PathNode
                    type="intro"
                    status="unlocked"
                    label="Intro Session"
                    duration="4 min"
                    onClick={() => setScreen('intro')}
                    isAnimated
                />

                {/* Connection Line */}
                <div className="w-2 h-16 bg-gray-200 -mt-8 -mb-8"></div>

                {/* Weekly Task 1 */}
                <PathNode
                    type="lesson"
                    status={unlockedWeeklySteps ? "unlocked" : "locked"}
                    label="Numbers & Operations"
                />

                <div className="w-2 h-16 bg-gray-200 -mt-8 -mb-8"></div>

                {/* Weekly Task 2 */}
                <PathNode
                    type="lesson"
                    status={unlockedWeeklySteps ? "unlocked" : "locked"}
                    label="Geometry Fun"
                />

                <div className="w-2 h-16 bg-gray-200 -mt-8 -mb-8"></div>

                {/* Next 1:1 Session */}
                <PathNode
                    type="session"
                    status="locked"
                    label="Next 1:1 Session"
                />

                <div className="h-20" /> {/* Spacer at bottom */}
            </div>

            {/* Bottom Nav Mockup */}
            <div className="bg-white border-t border-gray-200 p-4 flex justify-around items-center sticky bottom-0">
                <div className="text-[#4A90E2]"><Trophy size={28} /></div>
                <div className="text-gray-300"><BookOpen size={28} /></div>
                <div className="text-gray-300"><Star size={28} /></div>
            </div>
        </div>
    );
}

function PathNode({ type, status, label, duration, onClick, isAnimated }: any) {
    const isLocked = status === 'locked';

    const bgColors: Record<string, string> = {
        intro: isLocked ? "bg-gray-300" : "bg-[#FF8C00] shadow-[0_6px_0_0_#CC7000]",
        lesson: isLocked ? "bg-gray-300" : "bg-[#4A90E2] shadow-[0_6px_0_0_#357ABD]",
        session: isLocked ? "bg-gray-300" : "bg-[#58CC02] shadow-[0_6px_0_0_#46A302]",
    };

    const shapes: Record<string, string> = {
        intro: "w-24 h-24 rounded-full",
        lesson: "w-20 h-20 rounded-2xl rotate-3",
        session: "w-24 h-24 rounded-full",
    };

    return (
        <div className="relative flex flex-col items-center group cursor-pointer" onClick={onClick}>
            {duration && !isLocked && (
                <div className="absolute -right-16 top-1/2 -translate-y-1/2 bg-white border-2 border-gray-200 px-3 py-1 rounded-full text-xs font-bold shadow-sm whitespace-nowrap animate-pulse">
                    {duration}
                </div>
            )}

            <div className={`${bgColors[type]} ${shapes[type]} flex items-center justify-center transition-all ${isAnimated ? 'animate-custom-bounce overflow-hidden' : ''}`}>
                {isLocked ? (
                    <Lock size={32} className="text-gray-400" />
                ) : (
                    type === 'intro' ? <MessageCircle size={40} className="text-white" /> : <Star size={32} className="text-white" />
                )}

                {/* Glow effect for intro */}
                {!isLocked && type === 'intro' && (
                    <div className="absolute inset-0 rounded-full border-4 border-white opacity-40 animate-ping"></div>
                )}
            </div>

            <div className={`mt-4 font-black uppercase tracking-tight text-center ${isLocked ? 'text-gray-400' : 'text-gray-700'}`}>
                {label}
            </div>

            <style>{`
        @keyframes custom-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.05); }
        }
        .animate-custom-bounce {
          animation: custom-bounce 2s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}
