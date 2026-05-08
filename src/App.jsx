import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./firebase/AuthContext";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import MindmapPage from "./components/MindmapPage";

// Dashboard views
import HomeView from "./components/dashboard/HomeView";
import PomodoroView from "./components/dashboard/PomodoroView";
import LeaderboardView from "./components/dashboard/LeaderboardView";
import TodoView from "./components/dashboard/TodoView";
import ProfileView from "./components/dashboard/ProfileView";
import FennecDesertEscape from "./games/FennecDesertEscape";
import GamesView from "./components/dashboard/GamesView";
import QuizSetup from "./components/dashboard/Quizsetup";
import Gametwo from "./games/game2";
import Messnger from "./games/Gameadem";
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<HomeView />} />
            <Route path="mindmap" element={<MindmapPage />} />
            <Route path="pomodoro" element={<PomodoroView />} />
            <Route path="leaderboard" element={<LeaderboardView />} />
            <Route path="todo" element={<TodoView />} />
            <Route path="profile" element={<ProfileView />} />
            <Route path="games" element={<GamesView />} />
            <Route path="games/fennec" element={<FennecDesertEscape/>} />
            <Route path="games/kasbah" element={<Gametwo/>} />
            <Route path="games/adem" element={<Messnger/>} />
            <Route path="quiz" element={<QuizSetup/>} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
