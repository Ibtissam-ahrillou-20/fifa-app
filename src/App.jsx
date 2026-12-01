
import { useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import Navbar from "./components/navbar";
import Dashboard from "./components/Dashboard";

import About from "./pages/about";
import Login from "./pages/login";
import Register from "./pages/Register";

import Leagues from "./pages/Leagues";
import Clubs from "./pages/Clubs";
import Players from "./pages/Players";
import Matches from "./pages/Matches";

import Home from "./pages/home";

import LeagueDetails from "./pages/LeagueDetails";
import ClubDetails from "./pages/ClubDetails";
import PlayerDetails from "./pages/PlayerDetails";
import MatchDetails from "./pages/MatchDetails";

import AddLeague from "./pages/AddLeague";
import EditLeague from "./pages/EditLeague";
import AddClub from "./pages/AddClub";
import EditClub from "./pages/EditClub";
import AddPlayer from "./pages/AddPlayer";
import EditPlayer from "./pages/EditPlayer";
import AddMatch from "./pages/AddMatch";
import EditMatch from "./pages/EditMatch";

import Logout from "./pages/logout";

import { fetchLeagues } from "./redux/action/leagueActions";

import "./App.css";

function AppContent() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const user = useSelector(state => state.auth.user);

  useEffect(() => {
    dispatch(fetchLeagues());
  }, [dispatch]);

  useEffect(() => {
    if (
      location.pathname !== "/login" &&
      location.pathname !== "/register" &&
      !user
    ) {
      navigate("/login");
    }
  }, [location.pathname, user, navigate]);

  return (
    <>
      {user && location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {user && (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/home" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/leagues" element={<Leagues />} />
            <Route path="/leagues/:id" element={<LeagueDetails />} />
            <Route path="/add-league" element={<AddLeague />} />
            <Route path="/edit-league/:id" element={<EditLeague />} />

            <Route path="/clubs" element={<Clubs />} />
            <Route path="/clubs/:id" element={<ClubDetails />} />
            <Route path="/add-club" element={<AddClub />} />
            <Route path="/edit-club/:id" element={<EditClub />} />

            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerDetails />} />
            <Route path="/add-player" element={<AddPlayer />} />
            <Route path="/edit-player/:id" element={<EditPlayer />} />

            <Route path="/matches" element={<Matches />} />
            <Route path="/matches/:id" element={<MatchDetails />} />
            <Route path="/add-match" element={<AddMatch />} />
            <Route path="/edit-match/:id" element={<EditMatch />} />

            <Route path="/logout" element={<Logout />} />
          </>
        )}
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
