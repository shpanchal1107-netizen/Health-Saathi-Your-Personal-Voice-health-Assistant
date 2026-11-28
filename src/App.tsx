import React, { useEffect, useState } from "react";
import {
  Check,
  Clock,
  FileText,
  HeartHandshake,
  Home,
  Phone,
  Pill,
  Stethoscope,
  User,
  Volume2,
  BookOpen,
} from "lucide-react";
import {
  Appointment,
  ChatMessage,
  Language,
  MealTiming,
  MedicineReminder,
  TabId,
  UserProfile,
} from "./types";
import { LANGUAGE_LABELS, UI_STRINGS } from "./i18n/translations";
import { DEFAULT_MEDICINES, DEFAULT_PROFILE } from "./data/doctors";
import { VoiceStudio } from "./components/VoiceStudio";
import { MedicineReminders } from "./components/MedicineReminders";
import { PrescriptionAssistant } from "./components/PrescriptionAssistant";
import { HealthInfoSection } from "./components/HealthInfoSection";
import { DoctorAppointments } from "./components/DoctorAppointments";
import { ProfileAndEmergency } from "./components/ProfileAndEmergency";
import { EmergencyModal } from "./components/EmergencyModal";
import { formatTime12h, speakText, stopActiveSpeech } from "./utils/audio";

const STORAGE_KEYS = {
  language: "healthsaathi_language_v1",
  medicines: "healthsaathi_medicines_v1",
  appointments: "healthsaathi_appointments_v1",
  profile: "healthsaathi_profile_v1",
};

function getTodayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    return saved === "gu" || saved === "hi" || saved === "en" ? saved : "gu";
  });

  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const [medicines, setMedicines] = useState<MedicineReminder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.medicines);
      if (!raw) return DEFAULT_MEDICINES;
      const parsed = JSON.parse(raw) as MedicineReminder[];
      const today = getTodayIso();
      return parsed.map((m) =>
        m.lastTakenDate === today ? m : { ...m, takenToday: false }
      );
    } catch {
      return DEFAULT_MEDICINES;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.appointments);
      return raw ? (JSON.parse(raw) as Appointment[]) : [];
    } catch {
      return [];
    }
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.profile);
      return raw ? (JSON.parse(raw) as UserProfile) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [dueAlertMedicine, setDueAlertMedicine] =
    useState<MedicineReminder | null>(null);

  const strings = UI_STRINGS[language];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.language, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.medicines, JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.appointments,
      JSON.stringify(appointments)
    );
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  // Check medicine schedule every 60 seconds for due notifications
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const hhmm = `${now.getHours().toString().padStart(2, "0")}:${now
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;
      const due = medicines.find((m) => !m.takenToday && m.time === hhmm);
      if (due) {
        setDueAlertMedicine(due);
        if (
          typeof Notification !== "undefined" &&
          Notification.permission === "granted"
        ) {
          new Notification(`HealthSaathi: ${due.name}`, {
            body: `${due.dosage} · ${strings.medicines.mealOptions[due.mealTiming]}`,
          });
        }
      }
    };
    const timer = setInterval(checkReminders, 60000);
    return () => clearInterval(timer);
  }, [medicines, strings.medicines.mealOptions]);

  const handleLanguageChange = (nextLang: Language) => {
    stopActiveSpeech();
    setLanguage(nextLang);
  };

  const handleAddMedicine = (med: {
    name: string;
    dosage: string;
    time: string;
    mealTiming: MealTiming;
    notes?: string;
  }) => {
    const newMed: MedicineReminder = {
      id: `med-${Date.now()}`,
      name: med.name,
      dosage: med.dosage,
      time: med.time,
      mealTiming: med.mealTiming,
      notes: med.notes,
      takenToday: false,
    };
    setMedicines((prev) => [...prev, newMed]);
  };

  const handleToggleTaken = (id: string) => {
    const today = getTodayIso();
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              takenToday: !m.takenToday,
              lastTakenDate: !m.takenToday ? today : undefined,
            }
          : m
      )
    );
    if (dueAlertMedicine?.id === id) {
      setDueAlertMedicine(null);
    }
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const handleBookAppointment = (
    booking: Omit<Appointment, "id" | "status">
  ) => {
    const next: Appointment = {
      ...booking,
      id: `appt-${Date.now()}`,
      status: "confirmed",
    };
    setAppointments((prev) => [next, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a))
    );
  };

  const handleAskTopicInAssistant = (topicTitle: string) => {
    const question =
      language === "gu"
        ? `મને "${topicTitle}" વિશે સરળ ભાષામાં સમજાવો.`
        : language === "hi"
        ? `मुझे "${topicTitle}" के बारे में सरल भाषा में समझाएँ।`
        : `Please explain "${topicTitle}" in simple terms.`;
    setActiveTab("home");
    void (async () => {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: question,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, userMsg]);
      try {
        const resp = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: question,
            language,
            history: [{ role: "user", text: question }],
            medicines,
            appointments: appointments.filter((a) => a.status === "confirmed"),
            profile,
            currentTime: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            }),
          }),
        });
        const data = await resp.json();
        if (resp.ok && data.reply) {
          const assistantMsg: ChatMessage = {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            includeMedicalDisclaimer: Boolean(data.includeMedicalDisclaimer),
          };
          setMessages((prev) => [...prev, assistantMsg]);
          void speakText(data.reply, language);
        }
      } catch {
        // User can retry from VoiceStudio
      }
    })();
  };

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: "home", label: strings.nav.home, icon: <Home className="w-5 h-5" /> },
    {
      id: "medicines",
      label: strings.nav.medicines,
      icon: <Pill className="w-5 h-5" />,
    },
    {
      id: "health-info",
      label: strings.nav.healthInfo,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: "doctors",
      label: strings.nav.doctors,
      icon: <Stethoscope className="w-5 h-5" />,
    },
    {
      id: "profile",
      label: strings.nav.profile,
      icon: <User className="w-5 h-5" />,
    },
  ];

  const pendingMedicines = [...medicines]
    .filter((m) => !m.takenToday)
    .sort((a, b) => a.time.localeCompare(b.time));
  const nextPendingMedicine = pendingMedicines[0];
  const takenCount = medicines.filter((m) => m.takenToday).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-slate-900 pb-20 md:pb-0">
      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className="text-xl font-extrabold tracking-tight text-teal-900 whitespace-nowrap shrink-0 text-left"
          >
            {strings.brandName}
          </button>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive =
                activeTab === item.id ||
                (activeTab === "prescription" && item.id === "home");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? "border-teal-700 text-teal-900"
                      : "border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setEmergencyModalOpen(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{strings.emergencyCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Due Medicine Banner (only when a reminder triggers at current minute) */}
      {dueAlertMedicine && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm sm:text-base font-semibold text-amber-950">
              {dueAlertMedicine.name} · {dueAlertMedicine.dosage} ·{" "}
              {strings.medicines.mealOptions[dueAlertMedicine.mealTiming]}
            </p>
            <button
              type="button"
              onClick={() => handleToggleTaken(dueAlertMedicine.id)}
              className="min-h-[40px] px-4 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-sm font-semibold"
            >
              {strings.medicines.markTaken}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Language Selection Toolbar (Always accessible right below header) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl"
          >
            {(["gu", "hi", "en"] as Language[]).map((langCode) => (
              <button
                key={langCode}
                type="button"
                onClick={() => handleLanguageChange(langCode)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm sm:text-base font-semibold whitespace-nowrap transition-colors ${
                  language === langCode
                    ? "bg-white text-teal-900 shadow-sm"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                {LANGUAGE_LABELS[langCode].native}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-600 hidden sm:block">
            {profile.name} · {profile.location}
          </p>
        </div>

        {activeTab === "home" && (
          <div className="space-y-8">
            {/* Hero Split — Balanced 2 Columns */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-teal-800">
                    {strings.hero.kicker}
                  </p>
                  <h1 className="mt-2.5 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                    {strings.hero.title}
                  </h1>
                  <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                    {strings.hero.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("prescription")}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm sm:text-base font-semibold flex items-center gap-2 whitespace-nowrap transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{strings.hero.prescriptionShortcut}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmergencyModalOpen(true)}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-800 hover:text-red-800 text-sm sm:text-base font-semibold flex items-center gap-2 whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-4 h-4 text-red-600" />
                    <span>{strings.hero.emergencyShortcut}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-teal-50 min-h-[220px]">
                {heroImgError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-teal-900">
                    <HeartHandshake className="w-12 h-12 mb-3 text-teal-700" />
                    <p className="font-bold text-lg">{strings.brandName}</p>
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/healthsaathi_hero_care_1795846509990.jpg"
                    alt="Indian doctor consulting warmly with an elderly patient"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                )}
              </div>
            </section>

            {/* Primary Interactive Workspace: Voice Assistant + Care Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8">
                <VoiceStudio
                  language={language}
                  strings={strings}
                  messages={messages}
                  setMessages={setMessages}
                  medicines={medicines}
                  appointments={appointments}
                  profile={profile}
                  onAddMedicine={handleAddMedicine}
                  onNavigate={setActiveTab}
                />
              </div>

              <aside className="lg:col-span-4 space-y-6">
                {/* Today's Medicines Summary */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        {strings.dashboard.todaysMedicines}
                      </h2>
                      <p className="text-sm text-slate-600 tabular-nums mt-0.5">
                        {takenCount} / {medicines.length}{" "}
                        {strings.dashboard.takenCountLabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("medicines")}
                      className="text-sm font-semibold text-teal-800 hover:underline min-h-[36px] whitespace-nowrap"
                    >
                      {strings.dashboard.viewAll}
                    </button>
                  </div>

                  {medicines.length === 0 ? (
                    <p className="py-4 text-sm text-slate-500">
                      {strings.dashboard.noMedicinesYet}
                    </p>
                  ) : nextPendingMedicine ? (
                    <div className="pt-4 space-y-3">
                      <p className="text-xs font-medium text-amber-800">
                        {strings.dashboard.nextDue}
                      </p>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-base font-bold text-slate-900">
                            {nextPendingMedicine.name}
                          </p>
                          <p className="text-sm text-slate-600 tabular-nums mt-0.5">
                            {formatTime12h(nextPendingMedicine.time)} ·{" "}
                            {nextPendingMedicine.dosage} ·{" "}
                            {
                              strings.medicines.mealOptions[
                                nextPendingMedicine.mealTiming
                              ]
                            }
                          </p>
                        </div>
                        <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleTaken(nextPendingMedicine.id)
                          }
                          className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          <span>{strings.medicines.markTaken}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void speakText(
                              `${nextPendingMedicine.name}, ${nextPendingMedicine.dosage}, ${formatTime12h(nextPendingMedicine.time)}, ${strings.medicines.mealOptions[nextPendingMedicine.mealTiming]}`,
                              language
                            )
                          }
                          aria-label={strings.medicines.speakReminder}
                          className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-4 flex items-center gap-2.5 text-emerald-800 text-sm font-medium">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>{strings.dashboard.allCaughtUp}</span>
                    </div>
                  )}
                </section>

                {/* Care Services Quick Actions */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 divide-y divide-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 pb-3">
                    {strings.dashboard.quickTools}
                  </h2>

                  <button
                    type="button"
                    onClick={() => setActiveTab("prescription")}
                    className="w-full py-4 text-left flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors rounded-lg px-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-base">
                        {strings.dashboard.prescriptionCardTitle}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                        {strings.dashboard.prescriptionCardDesc}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("doctors")}
                    className="w-full pt-4 pb-1 text-left flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors rounded-lg px-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-base">
                        {strings.dashboard.doctorCardTitle}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                        {strings.dashboard.doctorCardDesc}
                      </p>
                    </div>
                  </button>
                </section>

                {/* Emergency Strip */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
                  <h2 className="text-base font-bold text-slate-900 mb-3">
                    {strings.dashboard.emergencyStripTitle}
                  </h2>
                  <div className="space-y-2.5">
                    <a
                      href="tel:108"
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-between text-red-900 font-semibold text-sm transition-colors"
                    >
                      <span>{strings.dashboard.ambulance108}</span>
                      <span className="font-mono tabular-nums font-bold">
                        108
                      </span>
                    </a>
                    <a
                      href="tel:112"
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between text-slate-900 font-semibold text-sm transition-colors"
                    >
                      <span>{strings.dashboard.national112}</span>
                      <span className="font-mono tabular-nums font-bold">
                        112
                      </span>
                    </a>
                    {profile.emergencyContactPhone && (
                      <a
                        href={`tel:${profile.emergencyContactPhone.replace(
                          /\s+/g,
                          ""
                        )}`}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between gap-2 text-slate-900 text-sm transition-colors"
                      >
                        <span className="font-semibold truncate">
                          {profile.emergencyContactName}
                        </span>
                        <span className="font-mono tabular-nums text-xs text-slate-600 shrink-0">
                          {profile.emergencyContactPhone}
                        </span>
                      </a>
                    )}
                  </div>
                </section>
              </aside>
            </div>
          </div>
        )}

        {activeTab === "medicines" && (
          <MedicineReminders
            language={language}
            strings={strings}
            medicines={medicines}
            onAddMedicine={handleAddMedicine}
            onToggleTaken={handleToggleTaken}
            onDeleteMedicine={handleDeleteMedicine}
          />
        )}

        {activeTab === "prescription" && (
          <PrescriptionAssistant
            language={language}
            strings={strings}
            onAddMedicine={handleAddMedicine}
            onBackHome={() => setActiveTab("home")}
          />
        )}

        {activeTab === "health-info" && (
          <HealthInfoSection
            language={language}
            strings={strings}
            onAskVoiceAssistant={handleAskTopicInAssistant}
          />
        )}

        {activeTab === "doctors" && (
          <DoctorAppointments
            language={language}
            strings={strings}
            appointments={appointments}
            onBookAppointment={handleBookAppointment}
            onCancelAppointment={handleCancelAppointment}
          />
        )}

        {activeTab === "profile" && (
          <ProfileAndEmergency
            language={language}
            strings={strings}
            profile={profile}
            onSaveProfile={setProfile}
          />
        )}
      </main>

      {/* Medical Safety Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
            {strings.safetyFooter}
          </p>
          <p className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} {strings.brandName}
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb-zone navigation, compact height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 h-16"
      >
        {navItems.map((item) => {
          const isActive =
            activeTab === item.id ||
            (activeTab === "prescription" && item.id === "home");
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium px-1 ${
                isActive ? "text-teal-800 font-semibold" : "text-slate-500"
              }`}
            >
              {item.icon}
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Emergency Support Modal */}
      <EmergencyModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        strings={strings}
        profile={profile}
      />
    </div>
  );
}
