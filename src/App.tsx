import React, { useState } from "react";
import { AuthProvider, useAuth } from "@/src/context/AuthContext";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./pages/Dashboard";
import { MealHistory } from "./pages/MealHistory";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";
import { Landing } from "./components/Landing";
import { Toaster } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./lib/i18n";

type Page = "dashboard" | "history" | "analytics" | "settings";

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const { t, i18n } = useTranslation();

  React.useEffect(() => {
    const root = document.documentElement;
    const currentLang = i18n.language;
    root.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    root.setAttribute("lang", currentLang);
  }, [i18n.language]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-linen text-zinc-900">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary-green" />
          <p className="text-zinc-500 font-medium">{t("loading") || "Loading NutriVision..."}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Landing />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard key="dashboard" />;
      case "history":
        return <MealHistory key="history" />;
      case "analytics":
        return <Analytics key="analytics" />;
      case "settings":
        return <Settings key="settings" />;
      default:
        return <Dashboard key="dashboard" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-primary-green/20">
      <Sidebar currentPage={currentPage} setPage={setCurrentPage} />
      <div className="flex-1 flex flex-col min-h-screen">
        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-50/50 via-zinc-50 to-zinc-50">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="max-w-7xl mx-auto w-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <footer className="p-10 flex flex-col items-center justify-center gap-2 border-t border-black/5 bg-white shadow-sm">
          <div className="flex items-center gap-2 text-zinc-400 text-[13px] font-medium">
            Crafted with <Heart className="h-4 w-4 text-red-400 fill-current" /> by LASSALI HAMZA
          </div>
          <p className="text-[10px] text-zinc-300 uppercase tracking-widest font-bold">© 2026 NutriVision AI</p>
        </footer>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-center" expand={true} richColors closeButton />
    </AuthProvider>
  );
};

export default App;
