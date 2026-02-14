import { useApp } from '../App';
import Button from '../components/ui/Button';
import mascotImg from '../assets/images/mascot.png';

export default function WelcomeScreen() {
    const { setScreen } = useApp();

    return (
        <div className="flex flex-col items-center justify-between h-screen p-8 bg-white">
            <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                <div className="relative w-64 h-64 animate-bounce-slow">
                    <img
                        src={mascotImg}
                        alt="Vimi Mascot"
                        className="w-full h-full object-contain"
                    />
                </div>

                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-black text-[#FF8C00]">VIMI</h1>
                    <p className="text-2xl font-bold text-gray-700">
                        Welcome to Vimi!
                    </p>
                    <p className="text-lg text-gray-500 font-medium italic">
                        "Make math click"
                    </p>
                </div>
            </div>

            <div className="w-full max-w-xs pb-8">
                <Button size="lg" onClick={() => setScreen('path')}>
                    Continue
                </Button>
            </div>

            <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}
