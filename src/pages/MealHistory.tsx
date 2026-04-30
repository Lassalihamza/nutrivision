import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/src/context/AuthContext";
import { supabase } from "@/src/lib/supabase";
import { NutritionAnalysis } from "@/src/lib/prompts";
import { 
  Calendar, 
  Trash2, 
  ChevronRight, 
  Clock, 
  Utensils,
  ChevronLeft,
  Search,
  Filter,
  X,
  ShieldCheck,
  ChevronDown,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

interface MealRecord {
  id: string;
  image_url: string;
  analysis: NutritionAnalysis;
  created_at: string;
}

export const MealHistory: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [meals, setMeals] = useState<MealRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMeal, setSelectedMeal] = useState<MealRecord | null>(null);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);

  const fetchMeals = async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("meals")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch history");
    } else {
      setMeals(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMeals();
  }, [user]);

  const deleteMeal = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const { error } = await supabase.from("meals").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete meal");
    } else {
      setMeals(meals.filter(m => m.id !== id));
      toast.success("Meal removed");
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString(undefined, { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const filteredMeals = meals.filter(m => 
    m.analysis.mealName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">{t("history")}</h1>
          <p className="text-zinc-500 font-medium">Your nutritional journey over time</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input 
              type="text"
              placeholder="Search meals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-black/5 rounded-2xl py-3 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary-green/20 w-full md:w-64 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-black/5 rounded-2xl text-zinc-600 hover:bg-zinc-50 transition-all shadow-sm">
            <Filter className="h-5 w-5" />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="aspect-[3/4] rounded-[2rem] bg-white border border-black/5 animate-pulse shadow-sm" />
          ))}
        </div>
      ) : filteredMeals.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-[40px] border border-black/5 shadow-sm">
          <div className="h-24 w-24 rounded-[2rem] bg-emerald-50 flex items-center justify-center mb-8 text-primary-green shadow-inner">
            <Utensils className="h-10 w-10" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">No meals encountered</h3>
          <p className="text-zinc-500 mt-3 max-w-sm mx-auto leading-relaxed">Start capturing your breakfast, lunch and dinners to see your history grow here.</p>
          <button className="accent-btn mt-10">Capture Today's Meal</button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {filteredMeals.map((meal, index) => (
              <motion.div
                key={meal.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="group relative flex flex-col premium-card p-0 overflow-hidden bg-white border-black/5"
              >
                {/* Image Grid Style */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={meal.image_url} 
                    alt={meal.analysis.mealName} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/10 to-transparent p-6 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-[9px] font-bold text-white/80 uppercase tracking-[0.2em] mb-2">
                       <Clock className="h-3 w-3 text-emerald-400" />
                       {new Date(meal.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight line-clamp-2">{meal.analysis.mealName}</h3>
                  </div>
                  
                  {/* Delete Button Overlay */}
                  <button 
                    onClick={(e) => deleteMeal(meal.id, e)}
                    className="absolute top-4 right-4 p-2.5 bg-white/10 backdrop-blur-md rounded-2xl text-white/50 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white border border-white/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Micro Details */}
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                       <Calendar className="h-3.5 w-3.5" />
                       {formatDate(meal.created_at)}
                    </div>
                    <div className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                       Score {meal.analysis.healthScore}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-black/5">
                    <div className="flex items-baseline gap-1">
                       <span className="text-xl font-bold text-zinc-900">{meal.analysis.totalCalories ?? meal.analysis.calories}</span>
                       <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">kcal</span>
                    </div>
                    <button 
                      onClick={() => setSelectedMeal(meal)}
                      className="flex items-center gap-1.5 text-xs font-bold text-primary-green hover:translate-x-1 transition-transform"
                    >
                       Analysis
                       <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMeal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedMeal(null); setIsBreakdownOpen(false); }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-64 md:h-80 shrink-0">
                <img src={selectedMeal.image_url} alt={selectedMeal.analysis.mealName} className="w-full h-full object-cover" />
                <button 
                  onClick={() => { setSelectedMeal(null); setIsBreakdownOpen(false); }} 
                  className="absolute top-6 right-6 p-3 bg-black/20 backdrop-blur-md rounded-2xl text-white hover:bg-black/40 transition-all border border-white/10"
                >
                  <X className="h-6 w-6" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <h2 className="text-3xl font-bold text-white tracking-tight">{selectedMeal.analysis.mealName}</h2>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-emerald-50 text-primary-green rounded-2xl text-xs font-bold">
                       Health Score: {selectedMeal.analysis.healthScore}
                    </div>
                    {selectedMeal.analysis.confidenceScore && (
                      <div className={cn(
                        "px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2",
                        selectedMeal.analysis.confidenceScore === "High" ? "bg-emerald-50 text-emerald-600" :
                        selectedMeal.analysis.confidenceScore === "Medium" ? "bg-amber-50 text-amber-600" :
                        "bg-red-50 text-red-600"
                      )}>
                        <ShieldCheck className="h-4 w-4" />
                        {selectedMeal.analysis.confidenceScore} Conf.
                      </div>
                    )}
                  </div>
                  <div className="text-zinc-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {new Date(selectedMeal.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 p-6 bg-zinc-50 rounded-[2rem] border border-black/5">
                   <div className="text-center space-y-1">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kcal</p>
                      <p className="text-xl font-bold text-zinc-900">{selectedMeal.analysis.totalCalories ?? selectedMeal.analysis.calories}</p>
                   </div>
                   <div className="text-center space-y-1">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Prot</p>
                      <p className="text-xl font-bold text-zinc-900">{(selectedMeal.analysis.totalMacronutrients?.protein ?? selectedMeal.analysis.macronutrients?.protein)}g</p>
                   </div>
                   <div className="text-center space-y-1">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Carbs</p>
                      <p className="text-xl font-bold text-zinc-900">{(selectedMeal.analysis.totalMacronutrients?.carbohydrates ?? selectedMeal.analysis.macronutrients?.carbohydrates)}g</p>
                   </div>
                   <div className="text-center space-y-1">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Fat</p>
                      <p className="text-xl font-bold text-zinc-900">{(selectedMeal.analysis.totalMacronutrients?.fats ?? selectedMeal.analysis.macronutrients?.fats)}g</p>
                   </div>
                </div>

                {selectedMeal.analysis.components && selectedMeal.analysis.components.length > 0 && (
                  <div className="space-y-4">
                    <button 
                      onClick={() => setIsBreakdownOpen(!isBreakdownOpen)}
                      className="w-full flex items-center justify-between p-6 bg-white border border-black/5 rounded-[2rem] hover:bg-zinc-50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                         <div className="p-2.5 bg-emerald-50 rounded-xl text-primary-green">
                            <Sparkles className="h-5 w-5" />
                         </div>
                         <span className="font-bold text-zinc-900">Step-by-Step Breakdown</span>
                      </div>
                      <ChevronDown className={cn("h-5 w-5 text-zinc-400 transition-transform group-hover:translate-y-0.5", isBreakdownOpen && "rotate-180")} />
                    </button>

                    <AnimatePresence>
                      {isBreakdownOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-3 overflow-hidden"
                        >
                          {selectedMeal.analysis.components.map((comp, idx) => (
                            <div key={idx} className="p-5 bg-zinc-50 rounded-[2rem] border border-black/5 space-y-4">
                               <div className="flex items-center justify-between">
                                  <span className="font-bold text-zinc-900">{comp.name}</span>
                                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest bg-white px-2.5 py-1 rounded-full shadow-sm">{comp.weight}g</span>
                               </div>
                               <div className="grid grid-cols-5 gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
                                  <span>{comp.calories} cal</span>
                                  <span>{comp.protein}g P</span>
                                  <span>{comp.carbs}g C</span>
                                  <span>{comp.fats}g F</span>
                                  <span>{comp.fiber}g Fib</span>
                               </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
