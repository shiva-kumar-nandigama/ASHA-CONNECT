export default function NavButton({ active, onClick, icon, label, badge }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex flex-col items-center py-1 transition-all relative ${
        active ? "text-emerald-700 font-semibold" : "text-slate-400"
      }`}
    >
      <div
        className={`transition-all duration-300 ${
          active
            ? "bg-emerald-100 p-2.5 rounded-2xl mb-1"
            : "p-2 rounded-xl"
        }`}
      >
        {icon}
      </div>

      <span className={`text-[10px] ${active ? "opacity-100" : "opacity-70"}`}>
        {label}
      </span>

      {badge > 0 && !active && (
        <span className="absolute top-0 right-4 bg-rose-500 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center font-bold border-2 border-white">
          {badge}
        </span>
      )}
    </button>
  );
}