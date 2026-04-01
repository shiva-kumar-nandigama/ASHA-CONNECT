import { ArrowLeft, X } from "lucide-react";
import GeneralForm from "../forms/GeneralForm";
import PregnancyForm from "../forms/PregnancyForm";
import VaccinationForm from "../forms/VaccinationForm";

export default function FormSection({
  t,
  formType,
  formData,
  setFormData,
  onClose,
  onSave,
}) {
  const title =
    formType === "general"
      ? t.generalOPD
      : formType === "pregnancy"
      ? t.maternalCare
      : t.immunization;

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-2xl border flex justify-between items-center">
        <button onClick={onClose}><ArrowLeft /></button>
        <h2 className="font-bold">{title}</h2>
        <button onClick={onClose}><X /></button>
      </div>

      {formType === "general" && (
        <GeneralForm
          t={t}
          formData={formData}
          setFormData={setFormData}
          onSave={(data) => onSave("general", data)}
        />
      )}

      {formType === "pregnancy" && (
        <PregnancyForm
          t={t}
          formData={formData}
          setFormData={setFormData}
          onSave={(data) => onSave("pregnancy", data)}
        />
      )}

      {formType === "vaccination" && (
        <VaccinationForm
          t={t}
          formData={formData}
          setFormData={setFormData}
          onSave={(data) => onSave("vaccination", data)}
        />
      )}
    </div>
  );
}