import { useState, useEffect, useMemo } from "react";
import translations from "./utils/translations";
import db from "./utils/db";

import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import SyncBanner from "./components/SyncBanner";

import HomeSection from "./sections/HomeSection";
import DashboardSection from "./sections/DashboardSection";
import AlertsSection from "./sections/AlertsSection";
import RecordsSection from "./sections/RecordsSection";
import FormSection from "./sections/FormSection";

export default function App() {
  const [lang, setLang] = useState("en");
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [activeTab, setActiveTab] = useState("home");
  const [records, setRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [formType, setFormType] = useState(null);
  const [formData, setFormData] = useState({});
  const [isSyncing, setIsSyncing] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleStatus = () => setIsOnline(navigator.onLine);

    window.addEventListener("online", handleStatus);
    window.addEventListener("offline", handleStatus);

    setRecords(db.get("records"));

    return () => {
      window.removeEventListener("online", handleStatus);
      window.removeEventListener("offline", handleStatus);
    };
  }, []);

  useEffect(() => {
    if (isOnline && records.some((r) => !r.synced)) {
      setIsSyncing(true);

      const timer = setTimeout(() => {
        const syncedRecords = records.map((r) => ({ ...r, synced: true }));
        setRecords(syncedRecords);
        db.set("records", syncedRecords);
        setIsSyncing(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isOnline, records]);

  const alerts = useMemo(() => {
    return records.filter(
      (r) =>
        (r.type === "pregnancy" &&
          (r.risk === "high" || r.risk === "emergency")) ||
        (r.type === "general" &&
          (parseInt(r.sys) >= 140 || parseInt(r.dia) >= 90))
    );
  }, [records]);

  const stats = useMemo(
    () => ({
      total: records.length,
      unsynced: records.filter((r) => !r.synced).length,
      pregnancy: records.filter((r) => r.type === "pregnancy").length,
      vaccination: records.filter((r) => r.type === "vaccination").length,
      general: records.filter((r) => r.type === "general").length,
      alerts: alerts.length,
      incentive:
        records.filter((r) => r.type === "pregnancy").length * 300 +
        records.filter((r) => r.type === "vaccination").length * 100,
    }),
    [records, alerts]
  );

  const filteredRecords = records
    .filter((r) => filterType === "all" || r.type === filterType)
    .filter(
      (r) =>
        r.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.village?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const openForm = (type) => {
    setFormType(type);
    setFormData({});
    setActiveTab("form");
  };

  const closeForm = () => {
    setFormType(null);
    setFormData({});
    setActiveTab("home");
  };

  const handleSave = async (type, data) => {
    await db.saveRecord(type, data);
    setRecords(db.get("records"));
    setFormType(null);
    setFormData({});
    setActiveTab("records");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 text-slate-900 pb-28">
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        isOnline={isOnline}
      />

      <main className="max-w-md mx-auto px-4 py-5 space-y-6">
        {isSyncing && <SyncBanner text={t.syncing} />}

        {activeTab === "home" && <HomeSection t={t} openForm={openForm} />}

        {activeTab === "dashboard" && (
          <DashboardSection t={t} stats={stats} />
        )}

        {activeTab === "alerts" && <AlertsSection t={t} alerts={alerts} />}

        {activeTab === "records" && (
          <RecordsSection
            t={t}
            records={filteredRecords}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterType={filterType}
            setFilterType={setFilterType}
          />
        )}

        {activeTab === "form" && (
          <FormSection
            t={t}
            formType={formType}
            formData={formData}
            setFormData={setFormData}
            onClose={closeForm}
            onSave={handleSave}
          />
        )}
      </main>

      <BottomNav
        t={t}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}