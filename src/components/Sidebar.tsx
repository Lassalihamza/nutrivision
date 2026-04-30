import React from "react";
import { useTranslation } from "react-i18next";
import { 
  LayoutDashboard, 
  History, 
  LineChart, 
  Settings, 
  LogOut,
  Target,
  User as UserIcon,
  ChevronRight
} from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

interface SidebarProps {
  currentPage: "dashboard" | "history" | "analytics" | "settings";
  setPage: (page: "dashboard" | "history" | "analytics" | "settings") => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage }) => {
  const { t } = useTranslation();
  const { signOut, user } = useAuth();

  const menuItems = [
    { id: "dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { id: "history", label: t("history"), icon: History },
    { id: "analytics", label: t("analytics"), icon: LineChart },
    { id: "settings", label: t("settings"), icon: Settings },
  ];

  return (
    <aside className="w-20 lg:w-72 bg-white border-r border-black/5 flex flex-col h-screen sticky top-0 z-[60]">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary-green p-3 rounded-2xl text-white shadow-lg shadow-primary-green/20 shrink-0">
          <Target className="h-6 w-6" />
        </div>
        <div className="hidden lg:block">
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight leading-none">NutriVision</h1>
          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Premium</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id as any)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group relative",
              currentPage === item.id 
                ? "bg-emerald-50 text-primary-green" 
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            )}
          >
            <item.icon className={cn(
              "h-5 w-5 transition-transform group-hover:scale-110",
              currentPage === item.id ? "text-primary-green" : "text-zinc-400 group-hover:text-zinc-900"
            )} />
            <span className={cn(
              "hidden lg:block text-sm font-bold tracking-tight",
              currentPage === item.id ? "text-primary-green" : "text-zinc-500"
            )}>
              {item.label}
            </span>
            {currentPage === item.id && (
              <motion.div 
                layoutId="sidebar-active"
                className="absolute left-0 w-1 h-6 bg-primary-green rounded-r-full lg:hidden"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto space-y-4">
        <div className="hidden lg:block premium-card bg-zinc-50 border-none p-4 hover:translate-y-0 shadow-none">
           <div className="space-y-1 overflow-hidden">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest pl-0.5">{t("account")}</p>
              <p className="text-sm font-bold text-zinc-900 truncate">{user?.email}</p>
              <p className="text-[9px] font-bold text-primary-green uppercase tracking-widest mt-1 pl-0.5">{t("freePlan")}</p>
           </div>
           <button className="w-full mt-4 bg-zinc-900 text-white py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors">
              {t("upgrade")}
           </button>
        </div>

        <button
          onClick={signOut}
          className="w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3.5 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold text-sm tracking-tight"
        >
          <LogOut className="h-5 w-5" />
          <span className="hidden lg:block">{t("logout")}</span>
        </button>
      </div>
    </aside>
  );
};
