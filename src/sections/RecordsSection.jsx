import { Search, Baby, Stethoscope, Syringe, CheckCircle2, Clock } from "lucide-react";
import FilterButton from "../components/Filter";

export default function RecordsSection({
  t,
  records,
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
}) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-slate-400" size={16} />
        <input
          placeholder={t.search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border bg-white"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto">
        <FilterButton
          label={t.all}
          active={filterType === "all"}
          onClick={() => setFilterType("all")}
        />
        <FilterButton
          label="Pregnancy"
          active={filterType === "pregnancy"}
          onClick={() => setFilterType("pregnancy")}
        />
        <FilterButton
          label="OPD"
          active={filterType === "general"}
          onClick={() => setFilterType("general")}
        />
        <FilterButton
          label="Vaccination"
          active={filterType === "vaccination"}
          onClick={() => setFilterType("vaccination")}
        />
      </div>

      {/* List */}
      <div className="space-y-3">
        {records.map((r) => (
          <div
            key={r.id}
            className="bg-white p-4 rounded-2xl border shadow-sm flex justify-between items-center"
          >
            <div className="flex gap-3 items-center">
              <div className="bg-slate-100 p-2 rounded-lg">
                {r.type === "pregnancy" ? (
                  <Baby size={16} />
                ) : r.type === "general" ? (
                  <Stethoscope size={16} />
                ) : (
                  <Syringe size={16} />
                )}
              </div>

              <div>
                <h4 className="text-sm font-semibold">{r.patientName}</h4>
                <p className="text-xs text-slate-500">{r.village}</p>
              </div>
            </div>

            {r.synced ? (
              <CheckCircle2 className="text-emerald-500" size={16} />
            ) : (
              <Clock className="text-amber-500" size={16} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}