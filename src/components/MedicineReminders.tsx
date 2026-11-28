import React, { useState } from "react";
import {
  Bell,
  Check,
  Clock,
  Plus,
  Trash2,
  Volume2,
} from "lucide-react";
import { Language, MealTiming, MedicineReminder } from "../types";
import { UiStrings } from "../i18n/translations";
import { formatTime12h, speakText } from "../utils/audio";

interface MedicineRemindersProps {
  language: Language;
  strings: UiStrings;
  medicines: MedicineReminder[];
  onAddMedicine: (med: {
    name: string;
    dosage: string;
    time: string;
    mealTiming: MealTiming;
    notes?: string;
  }) => void;
  onToggleTaken: (id: string) => void;
  onDeleteMedicine: (id: string) => void;
}

export const MedicineReminders: React.FC<MedicineRemindersProps> = ({
  language,
  strings,
  medicines,
  onAddMedicine,
  onToggleTaken,
  onDeleteMedicine,
}) => {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("1 Tablet");
  const [time, setTime] = useState("08:00");
  const [mealTiming, setMealTiming] = useState<MealTiming>("after_meal");
  const [notes, setNotes] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "taken">("all");
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() =>
    typeof Notification !== "undefined" && Notification.permission === "granted"
  );

  const handleEnableAlerts = async () => {
    if (typeof Notification === "undefined") return;
    const perm = await Notification.requestPermission();
    setNotificationsEnabled(perm === "granted");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMedicine({
      name: name.trim(),
      dosage: dosage.trim() || "1 dose",
      time,
      mealTiming,
      notes: notes.trim() || undefined,
    });
    setName("");
    setDosage("1 Tablet");
    setNotes("");
  };

  const sorted = [...medicines].sort((a, b) => a.time.localeCompare(b.time));
  const filtered = sorted.filter((m) => {
    if (filter === "pending") return !m.takenToday;
    if (filter === "taken") return m.takenToday;
    return true;
  });

  const speakMedicine = (med: MedicineReminder) => {
    const mealText = strings.medicines.mealOptions[med.mealTiming];
    const spokenTime = formatTime12h(med.time);
    const script =
      language === "gu"
        ? `${med.name}, માત્રા ${med.dosage}. સમય ${spokenTime}, ${mealText}. ${med.notes ? med.notes : ""}`
        : language === "hi"
        ? `${med.name}, खुराक ${med.dosage}। समय ${spokenTime}, ${mealText}। ${med.notes ? med.notes : ""}`
        : `${med.name}, ${med.dosage}, scheduled at ${spokenTime}, ${mealText}. ${med.notes ? med.notes : ""}`;
    void speakText(script, language);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {strings.medicines.title}
          </h1>
          <p className="text-base text-slate-600 mt-1">
            {strings.medicines.subtitle}
          </p>
        </div>

        {typeof Notification !== "undefined" && (
          <button
            type="button"
            onClick={() => void handleEnableAlerts()}
            className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
              notificationsEnabled
                ? "bg-teal-50 border-teal-200 text-teal-900"
                : "bg-white border-slate-200 text-slate-700 hover:border-teal-300"
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>
              {notificationsEnabled
                ? strings.medicines.alertsEnabled
                : strings.medicines.enableAlerts}
            </span>
          </button>
        )}
      </div>

      {/* Add Medicine Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
      >
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          {strings.medicines.addTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {strings.medicines.nameLabel}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={strings.medicines.namePlaceholder}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {strings.medicines.dosageLabel}
            </label>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder={strings.medicines.dosagePlaceholder}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {strings.medicines.timeLabel}
            </label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {strings.medicines.mealLabel}
            </label>
            <select
              value={mealTiming}
              onChange={(e) => setMealTiming(e.target.value as MealTiming)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            >
              {(Object.keys(strings.medicines.mealOptions) as MealTiming[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {strings.medicines.mealOptions[key]}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {strings.medicines.notesLabel}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={strings.medicines.notesPlaceholder}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-5 h-5" />
            <span>{strings.medicines.addButton}</span>
          </button>
        </div>
      </form>

      {/* Filter Bar & List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: "all", label: strings.medicines.filterAll },
                { id: "pending", label: strings.medicines.filterPending },
                { id: "taken", label: strings.medicines.filterTaken },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-sm text-slate-500 tabular-nums">
            {medicines.filter((m) => m.takenToday).length} / {medicines.length}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-base font-semibold text-slate-800">
              {strings.medicines.emptyTitle}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {strings.medicines.emptyDesc}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((med) => (
              <li
                key={med.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      med.takenToday
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {med.takenToday ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <Clock className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-lg font-bold ${
                        med.takenToday
                          ? "text-slate-500 line-through"
                          : "text-slate-900"
                      }`}
                    >
                      {med.name}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                      {formatTime12h(med.time)} · {med.dosage} ·{" "}
                      {strings.medicines.mealOptions[med.mealTiming]}
                    </p>
                    {med.notes && (
                      <p className="text-sm text-slate-500 mt-1">{med.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => speakMedicine(med)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 text-sm font-medium text-slate-700 hover:text-teal-900 flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{strings.medicines.speakReminder}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleTaken(med.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                      med.takenToday
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        : "bg-teal-700 hover:bg-teal-800 text-white"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {med.takenToday
                        ? strings.medicines.takenDone
                        : strings.medicines.markTaken}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteMedicine(med.id)}
                    aria-label={strings.medicines.deleteLabel}
                    className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-red-700 hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
