import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import BirthdayParticles from "./pages/BirthdayParticles";
import StarryNight from "./pages/StarryNight";
import FinalMessage from "./components/FinalMessage";
import birthdaySong from "./assets/birthday-song.mp3";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

let globalAudio = null;

export default function App() {
  const location = useLocation();
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showMusicButton, setShowMusicButton] = useState(false);

  useEffect(() => {
    if (!globalAudio) {
      globalAudio = new Audio(birthdaySong);
      globalAudio.loop = true;
      globalAudio.volume = 0.5;

      globalAudio.play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => {});
    }

    const timer = setTimeout(() => setShowMusicButton(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalAudio.pause();
    } else {
      globalAudio.play().catch(() => {});
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  return (
    <>
      {showMusicButton && (
        <button
          onClick={toggleMusic}
          className="fixed top-4 right-4 z-50 p-3 bg-black bg-opacity-50 rounded-full text-white"
        >
          {isMusicPlaying ? <FaVolumeUp size={24} /> : <FaVolumeMute size={24} />}
        </button>
      )}

      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<BirthdayParticles />} />
        <Route path="/stars" element={<StarryNight />} />
      </Routes>

      {location.pathname === "/stars" && <FinalMessage />}
    </>
  );
}
