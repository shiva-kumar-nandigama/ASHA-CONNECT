export default function FilterButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
        active
          ? "bg-slate-800 text-white shadow-sm"
          : "bg-white text-slate-600 border border-slate-200"
      }`}
    >
      {label}
    </button>
  );
}