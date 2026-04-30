import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/src/context/AuthContext";
import { supabase } from "@/src/lib/supabase";
import { NutritionAnalysis } from "@/src/lib/prompts";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  Calendar as CalendarIcon,
  Activity
} from "lucide-react";
import { motion } from "motion/react";

export const Analytics: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!user) return;
      
      const { data: rawData, error } = await supabase
        .from("meals")
        .select("created_at, analysis")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });

      if (error) return;

      // Group by day
      const grouped = rawData.reduce((acc: any, meal: any) => {
        const date = new Date(meal.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        const analysis = meal.analysis as NutritionAnalysis;
        
        if (!acc[date]) {
          acc[date] = { date, calories: 0, protein: 0, carbs: 0, fats: 0 };
        }
        acc[date].calories += analysis.calories || 0;
        acc[date].protein += analysis.macronutrients?.protein || 0;
        acc[date].carbs += analysis.macronutrients?.carbohydrates || 0;
        acc[date].fats += analysis.macronutrients?.fats || 0;
        return acc;
      }, {});

      setData(Object.values(grouped));
    };

    fetchAnalytics();
  }, [user]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-lg shadow-xl">
          <p className="text-zinc-400 text-xs font-bold uppercase mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-emerald-400 text-sm font-bold flex justify-between gap-4">
              <span>Calories:</span>
              <span>{payload[0].value} kcal</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col gap-1">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">{t("analytics")}</h1>
        <p className="text-zinc-500 font-medium">Deep dive into your nutritional history</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Calorie Trend */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card flex flex-col gap-8 bg-white"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary-green" />
              Daily Calorie Trend
            </h3>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 bg-zinc-50 px-3 py-1.5 rounded-full border border-black/5">
              <CalendarIcon className="h-3.5 w-3.5" />
              Last 30 Days
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f1" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    stroke="#a1a1aa" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis 
                    stroke="#a1a1aa" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    dx={-10}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="calories" 
                    stroke="#2D6A4F" 
                    fillOpacity={1} 
                    fill="url(#colorCal)" 
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center text-zinc-400 bg-zinc-50 rounded-[2rem] border border-dashed border-zinc-200">
                <Activity className="h-10 w-10 mb-4 opacity-20" />
                <p className="text-sm font-bold">Start logging to see trends</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Macro Distribution */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="premium-card flex flex-col gap-8 bg-white"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary-green" />
              Macro Distribution
            </h3>
          </div>

          <div className="h-[300px] w-full">
            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f1" vertical={false} />
                  <XAxis dataKey="date" stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip cursor={{ fill: 'rgba(45, 106, 79, 0.05)' }} content={<CustomTooltip />} />
                  <Bar dataKey="protein" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} barSize={24} />
                  <Bar dataKey="carbs" stackId="a" fill="#eab308" radius={[0, 0, 0, 0]} barSize={24} />
                  <Bar dataKey="fats" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center text-zinc-400 bg-zinc-50 rounded-[2rem] border border-dashed border-zinc-200">
                <Activity className="h-10 w-10 mb-4 opacity-20" />
                <p className="text-sm font-bold">Log meals to track macros</p>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <div className="h-2 w-2 rounded-full bg-blue-500" /> Protein
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <div className="h-2 w-2 rounded-full bg-yellow-500" /> Carbs
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <div className="h-2 w-2 rounded-full bg-emerald-500" /> Fats
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
