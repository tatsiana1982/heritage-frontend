import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LanguageProvider } from "./components/LanguageContext";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { UploadPage } from "./components/UploadPage";
import { ProcessingPage } from "./components/ProcessingPage";
import { ResultPage } from "./components/ResultPage";
import { PaymentPage } from "./components/PaymentPage";
import { GalleryPage } from "./components/GalleryPage";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

function AppContent() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [mode, setMode] = useState<"photo" | "video">("photo");

  const navigate = (s: Screen, m?: "photo" | "video") => {
    if (m) setMode(m);
    setScreen(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showNav = screen !== "processing";

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      {showNav && <Navbar onNavigate={navigate} currentScreen={screen} />}

      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {screen === "landing" && <LandingPage onNavigate={navigate} />}
          {screen === "upload" && <UploadPage onNavigate={navigate} />}
          {screen === "processing" && <ProcessingPage onNavigate={navigate} mode={mode} />}
          {screen === "result" && <ResultPage onNavigate={navigate} mode={mode} />}
          {screen === "payment" && <PaymentPage onNavigate={navigate} mode={mode} />}
          {screen === "gallery" && <GalleryPage onNavigate={navigate} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
