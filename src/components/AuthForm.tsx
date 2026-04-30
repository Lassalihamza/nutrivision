import React, { useState } from "react";
import { supabase } from "@/src/lib/supabase";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Mail, Lock, Loader2, Target } from "lucide-react";
import { motion } from "motion/react";

export const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Welcome back!");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            // Note: In Supabase project settings, you should disable "Confirm email" 
            // for immediate access after signup as requested.
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        toast.success("Account created successfully!");
      }
    } catch (error: any) {
      toast.error(error.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-[var(--card-bg)] rounded-[32px] p-10 shadow-2xl border border-[var(--card-border)] transition-colors duration-300">
      <div className="flex flex-col items-center mb-8">
        <div className="bg-primary-green/10 p-3 rounded-2xl text-primary-green mb-4">
          <Target className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--text-main)] tracking-tight leading-none">NutriVision</h1>
        <p className="text-zinc-400 text-xs mt-2 uppercase tracking-widest font-bold">{t("welcome")}</p>
      </div>

      <form onSubmit={handleAuth} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">
            {t("email")}
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-[var(--card-border)] rounded-2xl py-3.5 pl-12 pr-4 text-[var(--text-main)] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-green/20 transition-all text-sm"
              placeholder="name@example.com"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">
            {t("password")}
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800/50 border border-[var(--card-border)] rounded-2xl py-3.5 pl-12 pr-4 text-[var(--text-main)] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary-green/20 transition-all text-sm"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="accent-btn w-full mt-6 flex items-center justify-center disabled:opacity-50 h-14"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            isLogin ? t("login") : t("signup")
          )}
        </button>
      </form>

      <div className="mt-8 text-center pt-6 border-t border-[var(--card-border)]">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-primary-green transition-colors"
        >
          {isLogin ? "Need an account? Sign up" : "Have an account? Login"}
        </button>
      </div>
    </div>
  );
};
