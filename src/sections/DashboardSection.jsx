import { IndianRupee, LayoutDashboard, Baby, Syringe, Stethoscope, AlertTriangle } from "lucide-react";
import StatCard from "../components/StatsCard";

export default function DashboardSection({ t, stats }) {
  return (
    <div className="space-y-6">

      {/* Incentive */}
      <div className="bg-white rounded-3xl p-5 border shadow-sm flex justify-between items-center">
        <div>
          <p className="text-sm text-slate-500">{t.bonus}</p>
          <div className="flex items-center gap-1 text-emerald-600 mt-1">
            <IndianRupee size={22} />
            <span className="text-3xl font-bold">{stats.incentive}</span>
          </div>
        </div>

        <div className="bg-emerald-100 p-3 rounded-2xl">
          <LayoutDashboard className="text-emerald-700" size={26} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard title={t.maternalCare} val={stats.pregnancy} icon={<Baby size={20} />} />
        <StatCard title={t.immunization} val={stats.vaccination} icon={<Syringe size={20} />} />
        <StatCard title={t.generalOPD} val={stats.general} icon={<Stethoscope size={20} />} />
        <StatCard title={t.alerts} val={stats.alerts} icon={<AlertTriangle size={20} />} highlight />
      </div>
    </div>
  );
}