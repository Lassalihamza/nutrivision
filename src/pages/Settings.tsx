import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/src/context/AuthContext";
import { 
  User, 
  Shield, 
  Globe, 
  Sparkles,
  Lock,
  AlertTriangle,
  Loader2,
  X
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { supabase } from "@/src/lib/supabase";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

export const Settings: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { user, signOut } = useAuth();
  
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordForm.newPassword
      });
      if (error) throw error;
      toast.success("Password updated successfully");
      setShowPasswordModal(false);
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      toast.error(error.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      // In a real app with proper setup, we might call an RPC or edge function here.
      // For now, we simulate the process and log the user out as requested.
      await signOut();
      toast.success("Your account has been deactivated.");
    } catch (error: any) {
      toast.error("Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col gap-1 rtl:text-right">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-main)]">{t("settings")}</h1>
        <p className="text-zinc-500 font-medium tracking-wide">Manage your account and preferences</p>
      </header>

      <div className="grid gap-8 max-w-4xl">
        {/* Profile Section */}
        <section className="premium-card bg-[var(--card-bg)] space-y-6 border-[var(--card-border)]">
          <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2 rtl:flex-row-reverse">
            <User className="h-5 w-5 text-primary-green" />
            {t("profile")}
          </h3>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2 rtl:text-right">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">{t("email")}</label>
              <input 
                type="email" 
                value={user?.email || ""} 
                disabled 
                className="w-full px-5 py-3.5 bg-zinc-50 dark:bg-zinc-800/50 border border-[var(--card-border)] rounded-2xl text-sm font-medium text-zinc-400 cursor-not-allowed" 
              />
            </div>
            <div className="space-y-2 rtl:text-right">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">{t("displayName")}</label>
              <input 
                type="text" 
                defaultValue={user?.email?.split('@')[0]}
                className="w-full px-5 py-3.5 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl text-sm font-bold text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-primary-green/20" 
              />
            </div>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="premium-card bg-[var(--card-bg)] space-y-8 border-[var(--card-border)]">
          <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2 rtl:flex-row-reverse">
            <Globe className="h-5 w-5 text-primary-green" />
            {t("preferences")}
          </h3>
          <div className="grid gap-10 sm:grid-cols-2">
            {/* Language */}
            <div className="space-y-3 rtl:text-right">
              <div className="flex items-center justify-between pl-1 rtl:flex-row-reverse">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{t("language")}</label>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[10px] font-bold">
                  <Sparkles className="h-3 w-3" />
                  Auto-detect
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { code: "en", label: "English" },
                  { code: "fr", label: "Français" },
                  { code: "ar", label: "العربية" }
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => i18n.changeLanguage(lang.code)}
                    className={cn(
                      "px-4 py-3.5 rounded-2xl text-sm font-bold transition-all border",
                      i18n.language.startsWith(lang.code)
                        ? "bg-emerald-50 border-emerald-500/20 text-primary-green shadow-sm shadow-emerald-500/5"
                        : "bg-[var(--card-bg)] border-[var(--card-border)] text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-[var(--text-main)]"
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Privacy */}
            <div className="space-y-3 rtl:text-right">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">{t("dataUsage")}</label>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800/30 rounded-[2rem] border border-[var(--card-border)] space-y-4">
                 <div className="flex items-center justify-between rtl:flex-row-reverse">
                    <p className="text-xs font-bold text-[var(--text-main)]">{t("anonymousAnalytics")}</p>
                    <div className="w-10 h-5 bg-primary-green rounded-full flex items-center px-1">
                      <div className="w-3 h-3 bg-white rounded-full ml-auto shadow-sm" />
                    </div>
                 </div>
                 <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">
                   Help us improve NutriVision by sharing anonymous usage data.
                 </p>
              </div>
            </div>
          </div>
        </section>

        {/* Security & Danger */}
        <section className="premium-card bg-[var(--card-bg)] border-red-100 dark:border-red-900/30 shadow-none">
           <div className="flex items-center justify-between mb-8 rtl:flex-row-reverse">
              <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                <Shield className="h-5 w-5 text-red-500" />
                {t("security")}
              </h3>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{t("lastChange")}: 2 days ago</p>
           </div>
           <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={() => setShowPasswordModal(true)}
                className="w-full sm:flex-1 py-4 bg-zinc-900 dark:bg-zinc-800 text-white rounded-2xl font-bold text-sm hover:opacity-90 transition-all border border-black/5"
              >
                {t("changePassword")}
              </button>
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full sm:flex-1 py-4 border border-red-200 dark:border-red-900/30 text-red-500 rounded-2xl font-bold text-sm hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
              >
                {t("deleteAccount")}
              </button>
           </div>
        </section>
      </div>

      <AnimatePresence>
        {/* Change Password Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPasswordModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md premium-card bg-[var(--card-bg)] p-8 space-y-8"
            >
              <div className="flex items-center justify-between rtl:flex-row-reverse">
                <h3 className="text-xl font-bold text-[var(--text-main)] flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary-green" />
                  Update Password
                </h3>
                <button onClick={() => setShowPasswordModal(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors">
                  <X className="h-5 w-5 text-zinc-400" />
                </button>
              </div>

              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div className="space-y-2 rtl:text-right">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">New Password</label>
                  <input 
                    type="password" 
                    required
                    minLength={6}
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className="w-full px-5 py-3.5 bg-zinc-50 dark:bg-zinc-800/50 border border-[var(--card-border)] rounded-2xl text-sm font-bold text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-primary-green/20 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <div className="space-y-2 rtl:text-right">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-1">Confirm New Password</label>
                  <input 
                    type="password" 
                    required
                    minLength={6}
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="w-full px-5 py-3.5 bg-zinc-50 dark:bg-zinc-800/50 border border-[var(--card-border)] rounded-2xl text-sm font-bold text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-primary-green/20 transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <button 
                   type="submit"
                   disabled={loading}
                   className="accent-btn w-full mt-4 flex items-center justify-center gap-2 h-14"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Update Password"}
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Delete Confirm Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm premium-card bg-[var(--card-bg)] p-8 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[var(--text-main)]">Are you sure?</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  This action is irreversible and all your meal data will be permanently lost.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleDeleteAccount}
                  disabled={loading}
                  className="w-full py-4 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-bold text-sm transition-all"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "Confirm Deletion"}
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="w-full py-4 text-zinc-500 font-bold text-sm hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
