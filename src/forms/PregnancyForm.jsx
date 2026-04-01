import { Save } from "lucide-react";

export default function PregnancyForm({ t, formData, setFormData, onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-5 rounded-3xl shadow-sm border border-slate-200"
    >
      {/* Patient Name */}
      <input
        required
        placeholder={t.patientName || "Pregnant Woman Name"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.patientName}
        onChange={(e) => handleChange("patientName", e.target.value)}
      />

      {/* Age */}
      <input
        type="number"
        required
        placeholder={t.age || "Age"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.age}
        onChange={(e) => handleChange("age", e.target.value)}
      />

      {/* Mobile */}
      <input
        type="tel"
        placeholder={t.mobile || "Mobile Number"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.mobile}
        onChange={(e) => handleChange("mobile", e.target.value)}
      />

      {/* Village */}
      <input
        placeholder={t.village || "Village"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.village}
        onChange={(e) => handleChange("village", e.target.value)}
      />

      {/* LMP */}
      <input
        type="date"
        placeholder={t.lmp || "LMP"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.lmp}
        onChange={(e) => handleChange("lmp", e.target.value)}
      />

      {/* Weight */}
      <input
        type="number"
        placeholder={t.weight || "Weight (kg)"}
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none"
        value={formData.weight}
        onChange={(e) => handleChange("weight", e.target.value)}
      />

      {/* Risk */}
      <select
        className="w-full p-3.5 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-300 outline-none bg-white"
        value={formData.risk}
        onChange={(e) => handleChange("risk", e.target.value)}
      >
        <option value="normal">{t.normal || "Normal"}</option>
        <option value="high">{t.high || "High Risk"}</option>
        <option value="emergency">{t.emergency || "Emergency"}</option>
      </select>

      {/* Save Button */}
      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition shadow-sm"
      >
        <Save size={18} /> {t.save || "Save"}
      </button>
    </form>
  );
}