import { Home, Bell, LayoutDashboard, ClipboardList } from "lucide-react";
import NavButton from "./NavButton";

export default function BottomNav({ t, activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-lg flex justify-around py-2.5">
      <NavButton
        active={activeTab === "home"}
        onClick={() => setActiveTab("home")}
        icon={<Home size={20} />}
        label="Home"
      />
      <NavButton
        active={activeTab === "alerts"}
        onClick={() => setActiveTab("alerts")}
        icon={<Bell size={20} />}
        label={t.alerts}
      />
      <NavButton
        active={activeTab === "dashboard"}
        onClick={() => setActiveTab("dashboard")}
        icon={<LayoutDashboard size={20} />}
        label={t.stats}
      />
      <NavButton
        active={activeTab === "records"}
        onClick={() => setActiveTab("records")}
        icon={<ClipboardList size={20} />}
        label={t.logs}
      />
    </nav>
  );
}