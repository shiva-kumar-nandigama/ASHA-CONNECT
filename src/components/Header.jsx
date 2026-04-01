import { Database, Languages, Wifi, WifiOff } from "lucide-react";

export default function Header({ t, lang, setLang, isOnline }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 text-emerald-700 p-2.5 rounded-2xl">
            <Database size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800">
              {t.appName}
            </h1>
            <p className="text-xs text-slate-500">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
          >
            <Languages size={14} />
            {lang === "en" ? "తెలుగు" : "ENG"}
          </button>

          <div
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-semibold ${
              isOnline
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {isOnline ? <Wifi size={12} /> : <WifiOff size={12} />}
            {isOnline ? t.online : t.offline}
          </div>
        </div>
      </div>
    </header>
  );
}