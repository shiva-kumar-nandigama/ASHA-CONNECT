import { Save } from "lucide-react";

export default function GeneralForm({ t, formData, setFormData, onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-5 rounded-3xl shadow-sm border border-slate-200"
    >
      <input
        required
        placeholder={t.patientName}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, patientName: e.target.value })
        }
      />

      <input
        placeholder={t.mobile}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, mobile: e.target.value })
        }
      />

      <input
        placeholder={t.village}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, village: e.target.value })
        }
      />

      <input
        placeholder={t.bp}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, bp: e.target.value })
        }
      />

      <input
        placeholder={t.temp}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, temp: e.target.value })
        }
      />

      <input
        placeholder={t.symptom}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-400 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, symptom: e.target.value })
        }
      />

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition shadow-sm"
      >
        <Save size={18} /> {t.save}
      </button>
    </form>
  );
}