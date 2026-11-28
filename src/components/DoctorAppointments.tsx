import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Search,
  Stethoscope,
  Video,
  Volume2,
  X,
} from "lucide-react";
import { Appointment, Doctor, Language } from "../types";
import { DOCTORS_LIST } from "../data/doctors";
import { UiStrings } from "../i18n/translations";
import { speakText } from "../utils/audio";

interface DoctorAppointmentsProps {
  language: Language;
  strings: UiStrings;
  appointments: Appointment[];
  onBookAppointment: (booking: Omit<Appointment, "id" | "status">) => void;
  onCancelAppointment: (id: string) => void;
}

export const DoctorAppointments: React.FC<DoctorAppointmentsProps> = ({
  language,
  strings,
  appointments,
  onBookAppointment,
  onCancelAppointment,
}) => {
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] = useState<"all" | "clinic" | "video">(
    "all"
  );
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [timeSlot, setTimeSlot] = useState("10:00 AM");
  const [visitMode, setVisitMode] = useState<"clinic" | "video">("clinic");
  const [reason, setReason] = useState("");
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredDoctors = DOCTORS_LIST.filter((doc) => {
    const matchesMode =
      modeFilter === "all" || doc.modes.includes(modeFilter);
    const q = search.trim().toLowerCase();
    if (!q) return matchesMode;
    return (
      matchesMode &&
      (doc.name.toLowerCase().includes(q) ||
        doc.city.toLowerCase().includes(q) ||
        doc.specialty[language].toLowerCase().includes(q) ||
        doc.specialty.en.toLowerCase().includes(q))
    );
  });

  const openBooking = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setTimeSlot(doc.nextSlots[0] || "10:00 AM");
    setVisitMode(doc.modes[0] || "clinic");
    setReason("");
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    onBookAppointment({
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty[language],
      clinic: `${selectedDoctor.clinic[language]}, ${selectedDoctor.city}`,
      date,
      time: timeSlot,
      mode: visitMode,
      reason: reason.trim() || "General checkup",
    });
    setSelectedDoctor(null);
  };

  const activeAppointments = appointments.filter(
    (a) => a.status === "confirmed"
  );

  const speakAppointment = (appt: Appointment) => {
    const modeWord =
      appt.mode === "video"
        ? strings.doctors.videoMode
        : strings.doctors.clinicMode;
    const script =
      language === "gu"
        ? `તમારી એપોઇન્ટમેન્ટ ${appt.doctorName} સાથે તારીખ ${appt.date}, સમય ${appt.time} વાગે છે. પ્રકાર: ${modeWord}.`
        : language === "hi"
        ? `आपका अपॉइंटमेंट ${appt.doctorName} के साथ तारीख ${appt.date}, समय ${appt.time} पर है। माध्यम: ${modeWord}।`
        : `Your appointment with ${appt.doctorName} is confirmed on ${appt.date} at ${appt.time} via ${modeWord}.`;
    void speakText(script, language);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {strings.doctors.title}
        </h1>
        <p className="text-base text-slate-600 mt-1">
          {strings.doctors.subtitle}
        </p>
      </div>

      {/* Upcoming Appointments */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">
          {strings.doctors.upcomingTitle}
        </h2>
        {activeAppointments.length === 0 ? (
          <p className="text-sm text-slate-500">{strings.doctors.noUpcoming}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeAppointments.map((appt) => (
              <div
                key={appt.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-base font-bold text-slate-900">
                    {appt.doctorName}{" "}
                    <span className="font-normal text-slate-600">
                      · {appt.specialty}
                    </span>
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                    {appt.date} · {appt.time} ·{" "}
                    {appt.mode === "video"
                      ? strings.doctors.videoMode
                      : strings.doctors.clinicMode}{" "}
                    · {strings.doctors.confirmedStatus}
                  </p>
                  <p className="text-sm text-slate-500 mt-0.5">{appt.clinic}</p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakAppointment(appt)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{strings.doctors.hearDetails}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(appt.id)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-red-200 text-sm font-medium text-red-700 hover:bg-red-50 whitespace-nowrap"
                  >
                    {strings.doctors.cancelBooking}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={strings.doctors.searchPlaceholder}
            className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          {(
            [
              { id: "all", label: strings.doctors.allModes },
              { id: "clinic", label: strings.doctors.clinicMode },
              { id: "video", label: strings.doctors.videoMode },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setModeFilter(mode.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                modeFilter === mode.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
          >
            <div className="flex items-start gap-4">
              {imgErrors[doc.id] ? (
                <div className="w-20 h-20 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 text-teal-800">
                  <Stethoscope className="w-8 h-8" />
                </div>
              ) : (
                <img
                  src={doc.avatar}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [doc.id]: true }))
                  }
                  className="w-20 h-20 rounded-2xl object-cover bg-slate-100 shrink-0"
                />
              )}

              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                <p className="text-sm font-medium text-teal-800 mt-0.5">
                  {doc.specialty[language]}
                </p>
                <p className="text-sm text-slate-600 mt-1.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>
                    {doc.clinic[language]} · {doc.city}
                  </span>
                </p>
                <p className="text-xs text-slate-500 mt-2 tabular-nums">
                  {doc.experienceYears} {strings.doctors.experienceSuffix} ·{" "}
                  {strings.doctors.languagesLabel}: {doc.languages.join(", ")} ·{" "}
                  {strings.doctors.feeLabel}: ₹{doc.feeInr}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                {doc.modes.includes("clinic") && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-teal-700" />
                    <span>{strings.doctors.clinicMode}</span>
                  </span>
                )}
                {doc.modes.includes("video") && (
                  <span className="flex items-center gap-1">
                    <Video className="w-3.5 h-3.5 text-teal-700" />
                    <span>{strings.doctors.videoMode}</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => openBooking(doc)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                {strings.doctors.bookSlot}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedDoctor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2
                  id="booking-modal-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {strings.doctors.modalTitle}
                </h2>
                <p className="text-sm text-teal-800 font-medium mt-0.5">
                  {selectedDoctor.name} · {selectedDoctor.specialty[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label={strings.doctors.close}
                className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {strings.doctors.dateLabel}
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {strings.doctors.modeLabel}
                  </label>
                  <select
                    value={visitMode}
                    onChange={(e) =>
                      setVisitMode(e.target.value as "clinic" | "video")
                    }
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                  >
                    {selectedDoctor.modes.map((m) => (
                      <option key={m} value={m}>
                        {m === "video"
                          ? strings.doctors.videoMode
                          : strings.doctors.clinicMode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.doctors.timeLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {selectedDoctor.nextSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-sm font-medium tabular-nums border transition-colors ${
                        timeSlot === slot
                          ? "bg-teal-700 border-teal-700 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-300"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.doctors.reasonLabel}
                </label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={strings.doctors.reasonPlaceholder}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm"
                >
                  {strings.doctors.close}
                </button>
                <button
                  type="submit"
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors"
                >
                  {strings.doctors.confirmBooking}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
