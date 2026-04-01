import { Activity, Phone, CheckCircle2 } from "lucide-react";

export default function AlertsSection({ t, alerts }) {
  return (
    <div className="space-y-4">
      
      <h2 className="text-xl font-bold text-slate-800">{t.alerts}</h2>

      {alerts.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl text-center border shadow-sm">
          <CheckCircle2 size={40} className="mx-auto text-emerald-400 mb-3" />
          <p className="text-slate-500">All systems normal</p>
        </div>
      ) : (
        alerts.map((a, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border shadow-sm flex gap-4">
            <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
              <Activity />
            </div>

            <div className="flex-1">
              <p className="text-xs text-slate-500">{a.patientName}</p>
              <h3 className="font-semibold text-lg mb-2">
                {a.risk === "emergency" ? t.emergency : t.high}
              </h3>

              <button className="w-full bg-slate-800 text-white py-2 rounded-xl flex items-center justify-center gap-2">
                <Phone size={14} /> {t.call}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}