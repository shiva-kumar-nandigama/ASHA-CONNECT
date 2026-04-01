import { Save } from "lucide-react";

export default function VaccinationForm({ t, formData, setFormData, onSave }) {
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
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-violet-300 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, patientName: e.target.value })
        }
      />

      <input
        placeholder={t.mobile}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-violet-300 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, mobile: e.target.value })
        }
      />

      <input
        placeholder={t.village}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-violet-300 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, village: e.target.value })
        }
      />

      <input
        placeholder={t.vaxName}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-violet-300 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, vaccine: e.target.value })
        }
      />

      <input
        placeholder={t.due}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-violet-300 outline-none"
        onChange={(e) =>
          setFormData({ ...formData, dueDate: e.target.value })
        }
      />

      <button
        type="submit"
        className="w-full bg-violet-500 hover:bg-violet-600 text-white py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition shadow-sm"
      >
        <Save size={18} /> {t.save}
      </button>
    </form>
  );
}