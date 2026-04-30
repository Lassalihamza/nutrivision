import React, { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/src/context/AuthContext";
import { supabase } from "@/src/lib/supabase";
import { ai, MODELS, sanitizeJsonOutput, isGeminiConfigured } from "@/src/lib/gemini";
import { NUTRITION_PROMPT, NutritionAnalysis } from "@/src/lib/prompts";
import { isSupabaseConfigured } from "@/src/lib/supabase";
import { useDropzone } from "react-dropzone";
import { 
  Upload, 
  Sparkles, 
  Loader2, 
  Flame, 
  Dna, 
  Wheat, 
  Droplets,
  Plus,
  Info,
  AlertCircle,
  Database,
  ChevronDown,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

const NutritionBreakdown: React.FC<{ analysis: NutritionAnalysis }> = ({ analysis }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="premium-card bg-white mt-8 space-y-6 overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{analysis.mealName}</h3>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-primary-green" />
            AI Breakdown Ready
          </p>
        </div>
        <div className={cn(
          "px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5",
          analysis.confidenceScore === "High" ? "bg-emerald-50 text-emerald-600" :
          analysis.confidenceScore === "Medium" ? "bg-amber-50 text-amber-600" :
          "bg-red-50 text-red-600"
        )}>
          <ShieldCheck className="h-3 w-3" />
          {analysis.confidenceScore} Confidence
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 py-6 border-y border-zinc-100">
        <div className="text-center space-y-1">
            <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Kcal</p>
            <p className="text-lg font-bold text-zinc-900 leading-none">{analysis.totalCalories}</p>
        </div>
        <div className="text-center space-y-1">
            <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Prot</p>
            <p className="text-lg font-bold text-zinc-900 leading-none font-mono">{analysis.totalMacronutrients.protein}g</p>
        </div>
        <div className="text-center space-y-1">
            <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Carbs</p>
            <p className="text-lg font-bold text-zinc-900 leading-none font-mono">{analysis.totalMacronutrients.carbohydrates}g</p>
        </div>
        <div className="text-center space-y-1">
            <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Fats</p>
            <p className="text-lg font-bold text-zinc-900 leading-none font-mono">{analysis.totalMacronutrients.fats}g</p>
        </div>
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-center gap-2 py-2 text-zinc-400 hover:text-zinc-600 transition-colors text-[10px] font-bold uppercase tracking-[0.2em] group"
      >
        {isOpen ? "Hide ingredients" : "View ingredient breakdown"}
        <ChevronDown className={cn("h-4 w-4 transition-transform group-hover:translate-y-0.5", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-4 overflow-hidden pt-4 border-t border-zinc-50"
          >
              <div className="grid gap-3">
                {analysis.components.map((comp, i) => (
                    <div key={i} className="p-5 bg-zinc-50 dark:bg-zinc-900/10 rounded-[2rem] border border-black/5 hover:border-primary-green/20 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <span className="font-bold text-zinc-900 text-sm tracking-tight">{comp.name}</span>
                            <span className="px-2 py-0.5 bg-white rounded-lg text-[10px] font-bold text-zinc-400 shadow-sm">{comp.weight}g</span>
                        </div>
                        <div className="grid grid-cols-5 gap-2 text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">
                            <div className="flex flex-col">
                              <span className="text-[8px] text-zinc-400">Calories</span>
                              {comp.calories}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[8px] text-zinc-400">Protein</span>
                              {comp.protein}g
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[8px] text-zinc-400">Carbs</span>
                              {comp.carbs}g
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[8px] text-zinc-400">Fats</span>
                              {comp.fats}g
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[8px] text-zinc-400">Fiber</span>
                              {comp.fiber}g
                            </div>
                        </div>
                    </div>
                ))}
              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const MacroRing: React.FC<{ 
  label: string; 
  value: number; 
  target: number; 
  unit: string; 
  icon: any; 
  color: string;
}> = ({ label, value, target, unit, icon: Icon, color }) => {
  const percentage = Math.min(Math.round((value / target) * 100), 100);
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="premium-card flex flex-col items-center gap-4 bg-white">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90 transform">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-zinc-100"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={cn("transition-all duration-1000 ease-out", color)}
            strokeLinecap="round"
          />
        </svg>
        <div className={cn("absolute inset-0 flex flex-col items-center justify-center", color)}>
          <Icon className="h-5 w-5 mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">{percentage}%</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest">{label}</p>
        <p className="text-lg font-bold text-zinc-900 mt-1">
          {value}<span className="text-xs text-zinc-400 ml-1">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [lastAnalysis, setLastAnalysis] = useState<NutritionAnalysis | null>(null);
  const [todayStats, setTodayStats] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0
  });

  const fetchTodayStats = useCallback(async () => {
    if (!user || !isSupabaseConfigured) return;
    
    try {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);

      const { data, error } = await supabase
        .from("meals")
        .select("analysis")
        .gte("created_at", startOfToday.toISOString())
        .eq("user_id", user.id);

      if (error) {
        if (error.code === 'PGRST116' || error.message.includes('relation "meals" does not exist')) {
          toast.error("Database table 'meals' missing. Please run the SQL from database.sql in your Supabase SQL Editor.", { duration: 10000 });
        }
        throw error;
      }

      const totals = data.reduce((acc, meal) => {
        const analysis = meal.analysis as NutritionAnalysis;
        const cal = analysis.totalCalories ?? analysis.calories ?? 0;
        const prot = analysis.totalMacronutrients?.protein ?? analysis.macronutrients?.protein ?? 0;
        const carb = analysis.totalMacronutrients?.carbohydrates ?? analysis.macronutrients?.carbohydrates ?? 0;
        const fat = analysis.totalMacronutrients?.fats ?? analysis.macronutrients?.fats ?? 0;
        return {
          calories: acc.calories + cal,
          protein: acc.protein + prot,
          carbs: acc.carbs + carb,
          fats: acc.fats + fat
        };
      }, { calories: 0, protein: 0, carbs: 0, fats: 0 });

      setTodayStats(totals);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  }, [user]);

  useEffect(() => {
    fetchTodayStats();
  }, [fetchTodayStats]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false
  } as any);

  const handleAnalyze = async () => {
    if (!image || !user) return;
    
    if (!isGeminiConfigured) {
      toast.error("Gemini API key is not configured in Secrets.");
      return;
    }

    setAnalyzing(true);

    try {
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(",")[1];
          resolve(base64);
        };
        reader.readAsDataURL(image);
      });
      const base64Image = await base64Promise;

      const response = await ai.models.generateContent({
        model: MODELS.FLASH,
        contents: {
          parts: [
            { inlineData: { data: base64Image, mimeType: image.type } },
            { text: NUTRITION_PROMPT }
          ]
        }
      });

      const analysis = sanitizeJsonOutput(response.text || "");
      setLastAnalysis(analysis);

      const { error } = await supabase.from("meals").insert({
        user_id: user.id,
        analysis,
        image_url: preview
      });

      if (error) {
        if (error.message.includes('relation "meals" does not exist')) {
          throw new Error("Meals table not found. Did you run the database.sql script in Supabase?");
        }
        throw error;
      }

      toast.success(t("saveSuccess"));
      setImage(null);
      // setPreview(null); // Keep preview to see what was scanned
      fetchTodayStats();
    } catch (error: any) {
      console.error("Analysis failed:", error);
      toast.error(error.message || "Failed to analyze image");
    } finally {
      setAnalyzing(false);
    }
  };

  if (!isSupabaseConfigured || !isGeminiConfigured) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 space-y-8 text-center min-h-[80vh]">
        <div className="h-20 w-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center text-primary-green shadow-xl shadow-emerald-500/10">
          <AlertCircle className="h-10 w-10" />
        </div>
        <div className="space-y-3 max-w-md">
          <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Configuration Needed</h2>
          <p className="text-zinc-500 leading-relaxed">
            NutriVision requires Supabase and Gemini settings to be active before analysis can begin.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 w-full max-w-md">
           <div className={cn("p-6 rounded-3xl border text-left bg-white shadow-sm transition-all", isSupabaseConfigured ? "border-emerald-500/20 shadow-emerald-500/5" : "border-red-500/20")}>
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-xl", isSupabaseConfigured ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600")}>
                  <Database className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-zinc-900">Supabase</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-3 font-medium">{isSupabaseConfigured ? "Connection established" : "Secrets missing"}</p>
           </div>
           <div className={cn("p-6 rounded-3xl border text-left bg-white shadow-sm transition-all", isGeminiConfigured ? "border-emerald-500/20 shadow-emerald-500/5" : "border-red-500/20")}>
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-xl", isGeminiConfigured ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600")}>
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-sm font-bold text-zinc-900">Gemini AI</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-3 font-medium">{isGeminiConfigured ? "AI Ready" : "API key missing"}</p>
           </div>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: t("protein"), value: todayStats.protein, unit: "g", icon: Dna, color: "text-blue-500", target: 150 },
    { label: t("carbs"), value: todayStats.carbs, unit: "g", icon: Wheat, color: "text-amber-500", target: 250 },
    { label: t("fats"), value: todayStats.fats, unit: "g", icon: Droplets, color: "text-emerald-500", target: 70 },
  ];

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">{t("todayProgress")}</h1>
          <p className="text-zinc-500 font-medium tracking-wide">Nutritional performance for today</p>
        </div>
        <div className="bg-white px-6 py-4 rounded-3xl shadow-sm border border-black/5 flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-2xl text-orange-600">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1">{t("calories")}</p>
            <p className="text-2xl font-bold text-zinc-900 leading-none">
              {todayStats.calories} <span className="text-xs text-zinc-400 font-medium">/ 2000 kcal</span>
            </p>
          </div>
        </div>
      </header>

      {/* Macro Rings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <MacroRing key={i} {...stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Zone */}
        <div className="lg:col-span-2">
          <div 
            {...getRootProps()} 
            className={cn(
              "relative flex flex-col items-center justify-center min-h-[440px] rounded-[40px] border-2 border-dashed transition-all cursor-pointer group bg-white shadow-sm",
              isDragActive ? "border-primary-green bg-emerald-50/30" : "border-zinc-200 hover:border-primary-green/50 hover:bg-zinc-50/50"
            )}
          >
            <input {...getInputProps()} />
            
            <AnimatePresence mode="wait">
              {preview ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full h-full p-6 flex flex-col items-center gap-6"
                >
                  <div className="relative w-full flex-1 rounded-[32px] overflow-hidden shadow-2xl border border-black/5">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    {analyzing && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-4">
                        <Loader2 className="h-10 w-10 animate-spin text-primary-green" />
                        <p className="font-bold tracking-widest uppercase text-xs">{t("analyzing")}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-4 w-full max-w-sm">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setImage(null); setPreview(null); }}
                      className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-bold py-4 rounded-2xl transition-all"
                    >
                      Remove
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleAnalyze(); }}
                      disabled={analyzing}
                      className="flex-[2] accent-btn flex items-center justify-center gap-2"
                    >
                      {analyzing ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Sparkles className="h-5 w-5" /> {t("analyzeMeal")}</>}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center p-12 space-y-6"
                >
                  <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-primary-green group-hover:scale-110 transition-transform duration-500 shadow-inner">
                    <Upload className="h-10 w-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">{t("analyzeMeal")}</h3>
                    <p className="text-zinc-500 mt-2 max-w-xs">{t("dragDrop")}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-px w-8 bg-zinc-200" />
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">or</span>
                    <div className="h-px w-8 bg-zinc-200" />
                  </div>
                  <button className="bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 px-8 rounded-full transition-all">
                    Browse Files
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {lastAnalysis && (
              <NutritionBreakdown analysis={lastAnalysis} />
            )}
          </AnimatePresence>
        </div>

        {/* Side Info */}
        <div className="space-y-6">
          <div className="premium-card bg-primary-green text-white">
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              NutriTips
            </h3>
            <p className="text-emerald-100 text-sm leading-relaxed mb-6 opacity-90">
              Analysis shows you're hitting your proteins consistent over the last 3 days. Consider adding more healthy fats!
            </p>
            <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-2xl py-3 text-sm font-bold transition-all">
              See Full Guide
            </button>
          </div>

          <div className="premium-card bg-white">
            <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <Info className="h-5 w-5 text-zinc-400" />
              Recommendations
            </h3>
            <div className="space-y-4">
              {[
                { name: "Greek Yogurt", macro: "Proteins", color: "bg-blue-500" },
                { name: "Avocado", macro: "Healthy Fats", color: "bg-emerald-500" },
                { name: "Quinoa", macro: "Complex Carbs", color: "bg-amber-500" },
              ].map((rec, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-black/5">
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{rec.name}</p>
                    <p className="text-[10px] font-medium text-zinc-500">{rec.macro}</p>
                  </div>
                  <div className={cn("w-2 h-2 rounded-full", rec.color)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
