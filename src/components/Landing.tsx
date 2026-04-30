import React, { useEffect, useState } from "react";
import { AuthForm } from "./AuthForm";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Zap, 
  Target, 
  ShoppingBag,
  ArrowRight,
  Flame,
  Droplets,
  Dna,
  Wheat,
  Sun,
  Moon,
  Globe
} from "lucide-react";
import { useTranslation } from "react-i18next";

export const Landing: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isDark, setIsDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    const currentLang = i18n.language;
    root.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    root.setAttribute("lang", currentLang);
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] selection:bg-primary-green/20 transition-colors duration-300">
      {/* Navigation */}
      <nav className="glass-nav px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary-green p-2 rounded-xl text-white shadow-lg shadow-primary-green/20">
            <Target className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[var(--text-main)]">NutriVision</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {/* Language Switcher */}
          <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full px-1 py-1 border border-black/5 dark:border-white/5">
            {[
              { code: "en", label: "EN" },
              { code: "fr", label: "FR" },
              { code: "ar", label: "عر" }
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${
                  i18n.language === lang.code
                    ? "bg-white dark:bg-zinc-700 text-primary-green shadow-sm"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all border border-black/5 dark:border-white/5"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-700 mx-2" />

          <button 
            onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-primary-green transition-colors"
          >
            {t("login")}
          </button>
          
          <button 
            onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-sm hover:opacity-90 transition-all"
          >
            {t("signup")}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 rtl:text-right"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3 w-3" />
            AI-Powered Analysis
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-[var(--text-main)] leading-[1.1] tracking-tight">
            Analyze your meal in <span className="text-primary-green italic shrink-0">seconds.</span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed">
            NutriVision uses the world's most advanced vision AI to identify ingredients and provide instant nutritional breakdowns. Stop guessing, start knowing.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="accent-btn flex items-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </button>
            <div className="flex -space-x-3 rtl:space-x-reverse items-center">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[var(--bg-main)] bg-zinc-200 dark:bg-zinc-800 overflow-hidden ring-2 ring-white/50">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="user" />
                </div>
              ))}
              <div className="px-6 text-sm text-zinc-500 dark:text-zinc-400 font-medium">+10k analyzed</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Mockup Image Area */}
          <div className="aspect-square bg-gradient-to-tr from-emerald-100/50 to-[var(--bg-main)] rounded-[40px] border border-[var(--card-border)] overflow-hidden relative shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" 
              alt="Healthy Meal" 
              className="object-cover w-full h-full mix-blend-multiply dark:mix-blend-normal opacity-80"
            />
            
            {/* Floating Nutrition Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-10 rtl:left-auto rtl:right-10 premium-card py-3 px-5 flex items-center gap-3 backdrop-blur-md bg-[var(--card-bg)]/90"
            >
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400"><Flame className="h-4 w-4" /></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400">Calories</p>
                <p className="text-sm font-bold text-[var(--text-main)]">450 kcal</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-20 right-10 rtl:right-auto rtl:left-10 premium-card py-3 px-5 flex items-center gap-3 backdrop-blur-md bg-[var(--card-bg)]/90"
            >
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400"><Dna className="h-4 w-4" /></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-zinc-400">Protein</p>
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">32g</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <div className="bg-zinc-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <p className="text-4xl font-bold text-white mb-1">0.8s</p>
            <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-bold">Avg Analysis Speed</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center md:text-left">
            <p className="text-4xl font-bold text-white mb-1">1.2M+</p>
            <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-bold">Meals Analyzed</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center md:text-left">
            <p className="text-4xl font-bold text-white mb-1">98.4%</p>
            <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-bold">Accuracy rate</p>
          </div>
          <div className="w-px h-12 bg-white/10 hidden md:block" />
          <div className="text-center md:text-left">
            <p className="text-4xl font-bold text-white mb-1">100k</p>
            <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-bold">Active Humans</p>
          </div>
        </div>
      </div>

      {/* Auth Section */}
      <section id="auth-section" className="max-w-7xl mx-auto px-6 py-32 flex flex-col items-center rtl:text-right">
        <div className="max-w-md w-full">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-3xl font-bold text-[var(--text-main)]">Join the movement</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Create your account to start tracking today</p>
          </div>
          <AuthForm />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-[var(--bg-main)] py-32 border-y border-[var(--card-border)] brightness-95 dark:brightness-105 transition-all">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-bold text-[var(--text-main)]">Built for precision</h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">Everything you need to master your nutrition without the friction of manual logging.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Smart Recognition", desc: "Our AI identifies thousands of foods and ingredients instantly.", icon: Zap },
              { title: "Personalized Goals", desc: "Sync your metrics and let us calculate the perfect macro split for you.", icon: Target },
              { title: "Progress Analytics", desc: "Visualize your journey with beautiful data-rich charts and trends.", icon: ShoppingBag }
            ].map((feature, i) => (
              <div key={i} className="premium-card space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-primary-green">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-main)]">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
