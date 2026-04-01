import { Clock } from "lucide-react";

export default function SyncBanner({ text }) {
  return (
    <div className="bg-sky-100 text-sky-700 py-3 px-4 rounded-2xl flex items-center justify-center gap-2 border border-sky-200">
      <Clock size={16} />
      <span className="font-medium">{text}</span>
    </div>
  );
}