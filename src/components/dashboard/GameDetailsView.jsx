import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GlassCard } from "../Dashboard"; // استعمل الـ GlassCard تاعك

const GAME_DATA = {
  fennec: {
    title: "Fennec Desert Escape",
    trailer: "/trailers/fennec_hero.mp4", // حط الفيديو هنا
    description: "في أعماق الصحراء الجزائرية، ساعد الفنك الصغير على الهروب واكتشاف أسرار التجارب النووية الاستعمارية من خلال حل الألغاز التاريخية.",
    instructions: "استخدم الأسهم للتحرك و المسطرة للقفز.",
    playRoute: "/dashboard/games/fennec"
  },
  // أضف بيانات الألعاب الأخرى هنا بنفس الطريقة...
};

export default function GameDetailsView() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const game = GAME_DATA[gameId];

  if (!game) return <div>Game not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* الـ Trailer */}
      <GlassCard className="overflow-hidden p-0 bg-black aspect-video relative group">
        <video 
          src={game.trailer} 
          controls 
          autoPlay 
          className="w-full h-full object-cover"
        />
      </GlassCard>

      {/* تفاصيل اللعبة */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-3xl font-black text-gray-900">{game.title}</h1>
          <p className="text-gray-600 text-lg leading-relaxed">{game.description}</p>
          
          <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r-xl">
            <h4 className="font-bold text-orange-800 mb-1">💡 طريقة اللعب:</h4>
            <p className="text-orange-700 text-sm">{game.instructions}</p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4">
          <button 
            onClick={() => navigate(game.playRoute)}
            className="w-full py-4 bg-[#006633] text-white rounded-2xl font-bold text-xl shadow-lg hover:bg-[#004d26] transition-all hover:scale-105"
          >
            ابدأ اللعب الآن 🎮
          </button>
          <button 
            onClick={() => navigate(-1)}
            className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
          >
            العودة للمكتبة
          </button>
        </div>
      </motion.div>
    </div>
  );
}