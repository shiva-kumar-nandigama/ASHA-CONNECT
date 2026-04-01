export default function StatCard({ title, val, icon, highlight, color }) {
  return (
    <div
      className={`bg-white p-5 rounded-[24px] shadow-sm border ${
        highlight ? "border-amber-200 bg-amber-50/30" : "border-slate-200"
      } flex flex-col items-center text-center`}
    >
      <div className="mb-3 p-3 bg-slate-50 rounded-2xl">{icon}</div>
      <span
        className={`text-2xl font-bold leading-none mb-1 ${
          color === "red" ? "text-red-600" : "text-slate-800"
        }`}
      >
        {val}
      </span>
      <span className="text-[11px] font-medium text-slate-500 mt-1 leading-tight">
        {title}
      </span>
    </div>
  );
}