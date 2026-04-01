import { Stethoscope, Baby, Syringe } from "lucide-react";
import HomeCard from "../components/HomeCard";

export default function HomeSection({ t, openForm }) {
  return (
    <div className="space-y-5">
      <div className="px-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">
          {t.namaste}
        </h2>
        <p className="text-sm text-slate-500 mt-1">{t.selectEntry}</p>
      </div>

      <div className="space-y-4">
        <HomeCard
          onClick={() => openForm("general")}
          icon={<Stethoscope size={28} />}
          title={t.generalOPD}
          subtitle={t.generalDesc}
          color="mint"
        />

        <HomeCard
          onClick={() => openForm("pregnancy")}
          icon={<Baby size={28} />}
          title={t.maternalCare}
          subtitle={t.maternalDesc}
          color="rose"
        />

        <HomeCard
          onClick={() => openForm("vaccination")}
          icon={<Syringe size={28} />}
          title={t.immunization}
          subtitle={t.vaxDesc}
          color="violet"
        />
      </div>
    </div>
  );
}