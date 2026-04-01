export default function HomeCard({ onClick, icon, title, subtitle, color }) {
  const colors = {
    mint: "bg-gradient-to-br from-emerald-50 to-teal-100 border-emerald-200",
    rose: "bg-gradient-to-br from-rose-50 to-pink-100 border-rose-200",
    violet: "bg-gradient-to-br from-violet-50 to-fuchsia-100 border-violet-200",
  };

  const iconColors = {
    mint: "bg-emerald-100 text-emerald-700",
    rose: "bg-rose-100 text-rose-700",
    violet: "bg-violet-100 text-violet-700",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full p-5 rounded-[28px] border shadow-sm hover:shadow-md transition-all active:scale-[0.98] text-left flex items-center gap-4 ${colors[color]}`}
    >
      <div className={`p-4 rounded-2xl ${iconColors[color]}`}>{icon}</div>

      <div className="flex-1">
        <h3 className="text-lg font-bold tracking-tight text-slate-800">
          {title}
        </h3>
        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
          {subtitle}
        </p>
      </div>
    </button>
  );
}