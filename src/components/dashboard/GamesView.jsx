// components/dashboard/GamesView.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import FennecDesertEscape from "../../games/FennecDesertEscape";
import KasbahGame from "../../games/game2";
import Messnger from "../../games/Gameadem";
import trailer from "../../assets/0507.mp4";
import trailer2 from "../../assets/0506.mp4";
import trailer3 from "../../assets/0508.mp4";

const GAMES = [
  {
    id: "fennec",
    title: "Fennec Desert Escape",
    description: "3D endless runner with nuclear history quiz. Run through the Sahara desert, avoid nuclear bombs, and answer questions about Algeria's nuclear history.",
    longDescription: "Dans ce jeu d'action éducatif, vous incarnez un fennec qui doit traverser le désert du Sahara tout en évitant les bombes nucléaires françaises. À chaque checkpoint, répondez à des questions sur l'histoire nucléaire de l'Algérie pour progresser. Un jeu qui combine l'action et l'apprentissage pour découvrir la vérité sur les essais nucléaires à Reggane.",
    icon: "🦊",
    type: "component",
    component: FennecDesertEscape,
    route: "/dashboard/games/fennec",
    trailerUrl: trailer,
    trailerPoster: trailer,
    tags: ["3D", "Action", "Éducatif", "Histoire"],
    difficulty: "⭐️⭐️⭐️",
    duration: "15-30 دقيقة"
  },
  {
    id: "kasbah",
    title: "Kasbah 1956 — Thawra",
    description: "Walk the alleys of Algiers, speak with revolution martyrs. Explore the historic Kasbah and learn about the heroes of the Algerian revolution.",
    longDescription: "Plongez dans les ruelles de la Casbah d'Alger en 1956, au cœur de la révolution algérienne. Rencontrez des figures historiques comme Hassiba Ben Bouali, Ali la Pointe et Larbi Ben M'hidi. Écoutez leurs témoignages en français, arabe ou dialecte algérien. Un voyage immersif dans l'histoire de l'Algérie.",
    icon: "🕌",
    type: "component",
    component: KasbahGame,
    route: "/dashboard/games/kasbah",
    trailerUrl: trailer2,
    trailerPoster: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    tags: ["Exploration", "Historique", "3D", "Éducatif"],
    difficulty: "⭐️⭐️",
    duration: "20-40 دقيقة"
  },
  {
    id: "may",
    title: "08 May 1945 — Sétif Massacre",
    description: "Experience the events of the liberation of Algeria. Relive the tragic events of May 8, 1945, and understand the struggle for independence.",
    longDescription: "Un jeu poignant qui vous plonge dans les événements tragiques du 8 mai 1945 à Sétif, Guelma et Kherrata. Collectez des messages historiques, évitez les patrouilles françaises et découvrez la vérité sur les massacres qui ont marqué le début de la lutte pour l'indépendance algérienne. Un hommage aux martyrs et à la mémoire collective.",
    icon: "🇩🇿",
    type: "component",
    component: Messnger,
    route: "/dashboard/games/adem",
    trailerUrl: trailer3,
    trailerPoster: trailer3,
    tags: ["Historique", "Émotionnel", "Aventure", "Mémoire"],
    difficulty: "⭐️⭐️⭐️",
    duration: "25-45 دقيقة"
  },
  // ==================== NEW GAMES WITH EXTERNAL URLs ====================
  {
    id: "qadifa",
    title: "القضيفة — لعبة تراثية",
    description: "لعبة تفاعلية تعلم الأطفال التراث الجزائري من خلال الألعاب التقليدية.",
    longDescription: "القضيفة هي لعبة تراثية جزائرية تعلم الأطفال العادات والتقاليد الجزائرية الأصيلة. استمتع بتجربة فريدة تجمع بين المتعة والتعليم.",
    icon: "🎪",
    type: "url",
    url: "https://qadifa.vercel.app",
    route: "/dashboard/games/qadifa",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    trailerPoster: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    tags: ["تراث", "تقليدي", "تعليمي", "ثقافة"],
    difficulty: "⭐️⭐️",
    duration: "15-25 دقيقة"
  },
  {
    id: "maths",
    title: "Maths Genius — تعلم الرياضيات",
    description: "لعبة تعليمية تفاعلية لتعلم الرياضيات والمهارات الحسابية للأطفال.",
    longDescription: "لعبة ممتعة وتعليمية تساعد الأطفال على تحسين مهاراتهم في الرياضيات من خلال أسئلة تفاعلية ومستويات متعددة الصعوبة. تعلم الجمع، الطرح، الضرب والقسمة بطريقة مسلية.",
    icon: "🔢",
    type: "url",
    url: "https://gamemaths.vercel.app",
    route: "/dashboard/games/maths",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    trailerPoster: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    tags: ["رياضيات", "تعليمي", "أطفال", "حساب"],
    difficulty: "⭐️⭐️",
    duration: "10-20 دقيقة"
  },
  {
    id: "massager",
    title: "The Massager — 8 Mai 1945",
    description: "تجربة تفاعلية لاستكشاف أحداث 8 ماي 1945 ومجازر سطيف.",
    longDescription: "لعبة تاريخية تأخذك في رحلة عبر شوارع سطيف وقالمة وخراطة لتكتشف حقيقة مجازر 8 ماي 1945. تفاعل مع الشخصيات التاريخية واجمع الوثائق لتكشف الحقيقة.",
    icon: "📜",
    type: "url",
    url: "https://the-massager.vercel.app",
    route: "/dashboard/games/massager",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    trailerPoster: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    tags: ["تاريخ", "8 ماي", "ثورة", "ذاكرة"],
    difficulty: "⭐️⭐️⭐️",
    duration: "30-45 دقيقة"
  },
  {
    id: "salah",
    title: "تعلم الصلاة — صلِح نفسك",
    description: "لعبة تفاعلية تساعد الأطفال على تعلم كيفية أداء الصلاة بشكل صحيح.",
    longDescription: "لعبة تعليمية دينية تساعد الأطفال على تعلم خطوات الصلاة، الوضوء، والأذكار بطريقة تفاعلية ممتعة. مناسبة لجميع الأعمار لتعلم الصلاة بشكل صحيح.",
    icon: "🕌",
    type: "url",
    url: "https://salath-smart.vercel.app",
    route: "/dashboard/games/salah",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    trailerPoster: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    tags: ["ديني", "تعليمي", "صلاة", "إسلامي"],
    difficulty: "⭐️",
    duration: "10-15 دقيقة"
  }
];

// Game Details Modal Component
function GameDetailsModal({ game, onClose, onPlay }) {
  const [showTrailer, setShowTrailer] = useState(false);

  if (!game) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md" onClick={onClose}>
      <div className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Trailer Section */}
        <div className="relative bg-black aspect-video rounded-t-2xl overflow-hidden">
          {!showTrailer ? (
            <>
              {typeof game.trailerPoster === 'string' && game.trailerPoster.startsWith('http') ? (
                <img 
                  src={game.trailerPoster} 
                  alt={`${game.title} trailer`}
                  className="w-full h-full object-cover opacity-70"
                />
              ) : (
                <video 
                  src={game.trailerPoster}
                  className="w-full h-full object-cover opacity-70"
                  poster={game.trailerPoster}
                />
              )}
              <button 
                onClick={() => setShowTrailer(true)}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
            </>
          ) : (
            <>
              {game.trailerUrl && game.trailerUrl.includes('youtube') ? (
                <iframe 
                  src={game.trailerUrl}
                  title={`${game.title} trailer`}
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video 
                  src={game.trailerUrl}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                />
              )}
            </>
          )}
        </div>

        {/* Game Info */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl">{game.icon}</span>
                <h2 className="text-2xl font-bold text-white">{game.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {game.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 text-xs bg-orange-500/20 text-orange-400 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-yellow-400 text-sm">{game.difficulty}</div>
              <div className="text-gray-400 text-xs">{game.duration}</div>
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed mb-6">{game.longDescription}</p>

          <div className="flex gap-3">
            <button 
              onClick={onPlay}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-lg hover:opacity-90 transition-all transform hover:scale-105"
            >
              <span className="ml-2">🎮</span> ابدأ اللعب
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3 bg-gray-800 text-gray-300 font-bold rounded-lg hover:bg-gray-700 transition-all"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Game Card Component
function GameCard({ game, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-orange-500 transition-all hover:scale-105 cursor-pointer group"
    >
      <div className="text-4xl mb-3">{game.icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{game.title}</h3>
      <p className="text-gray-400 text-sm line-clamp-2">{game.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-1">
          {game.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-xs text-gray-500">#{tag}</span>
          ))}
        </div>
        <div className="text-orange-400 text-sm group-hover:translate-x-1 transition-transform">
          Play Now →
        </div>
      </div>
    </div>
  );
}

// Game Player Component for Component games
function GamePlayer({ game, onBack }) {
  if (game.type === 'component') {
    const GameComponent = game.component;
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <div className="absolute top-4 left-4 z-10">
          <button 
            onClick={onBack}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            العودة إلى الألعاب
          </button>
        </div>
        <GameComponent />
      </div>
    );
  }
  return null;
}

export default function GamesView() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [currentGame, setCurrentGame] = useState(null);

  const handlePlay = () => {
    if (!selectedGame) return;

    if (selectedGame.type === "url") {
      // Open URL games in new tab
      window.open(selectedGame.url, "_blank", "noopener,noreferrer");
      setSelectedGame(null);
      return;
    }

    // Component games - show in the same page
    setCurrentGame(selectedGame);
    setSelectedGame(null);
  };

  const handleBack = () => {
    setCurrentGame(null);
  };

  // If a game is currently playing, show the game player
  if (currentGame) {
    return <GamePlayer game={currentGame} onBack={handleBack} />;
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">🎮 Game Arcade</h1>
        <p className="text-gray-400">اختر لعبتك واكتشف تاريخ الجزائر من خلال ألعاب تعليمية ممتعة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GAMES.map((game) => (
          <GameCard key={game.id} game={game} onClick={() => setSelectedGame(game)} />
        ))}
      </div>

      {selectedGame && (
        <GameDetailsModal 
          game={selectedGame} 
          onClose={() => setSelectedGame(null)} 
          onPlay={handlePlay}
        />
      )}
    </div>
  );
}