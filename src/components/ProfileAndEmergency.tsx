import React, { useState } from "react";
import { Check, Phone, Save, Volume2 } from "lucide-react";
import { Language, UserProfile } from "../types";
import { UiStrings } from "../i18n/translations";
import { speakText } from "../utils/audio";

interface ProfileAndEmergencyProps {
  language: Language;
  strings: UiStrings;
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
}

export const ProfileAndEmergency: React.FC<ProfileAndEmergencyProps> = ({
  language,
  strings,
  profile,
  onSaveProfile,
}) => {
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReadMedicalId = () => {
    const script =
      language === "gu"
        ? `નામ: ${form.name}, ઉંમર: ${form.age} વર્ષ, શહેર: ${form.location}. બ્લડ ગ્રુપ: ${form.bloodGroup}. બીમારી: ${form.conditions}. એલર્જી: ${form.allergies}. કટોકટી સંપર્ક: ${form.emergencyContactName}, ફોન નંબર ${form.emergencyContactPhone}.`
        : language === "hi"
        ? `नाम: ${form.name}, उम्र: ${form.age} वर्ष, स्थान: ${form.location}। ब्लड ग्रुप: ${form.bloodGroup}। स्वास्थ्य स्थिति: ${form.conditions}। एलर्जी: ${form.allergies}। आपातकालीन संपर्क: ${form.emergencyContactName}, फोन ${form.emergencyContactPhone}।`
        : `Patient name: ${form.name}, age ${form.age}, from ${form.location}. Blood group ${form.bloodGroup}. Conditions: ${form.conditions}. Allergies: ${form.allergies}. Emergency contact: ${form.emergencyContactName} at ${form.emergencyContactPhone}.`;
    void speakText(script, language);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {strings.profile.title}
          </h1>
          <p className="text-base text-slate-600 mt-1">
            {strings.profile.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReadMedicalId}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
        >
          <Volume2 className="w-4 h-4" />
          <span>{strings.profile.readMedicalId}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              {strings.profile.personalHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.nameLabel}
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {strings.profile.ageLabel}
                  </label>
                  <input
                    type="text"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {strings.profile.bloodGroupLabel}
                  </label>
                  <input
                    type="text"
                    value={form.bloodGroup}
                    onChange={(e) =>
                      setForm({ ...form, bloodGroup: e.target.value })
                    }
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.locationLabel}
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.conditionsLabel}
                </label>
                <input
                  type="text"
                  value={form.conditions}
                  onChange={(e) =>
                    setForm({ ...form, conditions: e.target.value })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.allergiesLabel}
                </label>
                <input
                  type="text"
                  value={form.allergies}
                  onChange={(e) =>
                    setForm({ ...form, allergies: e.target.value })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              {strings.profile.emergencyHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.contactNameLabel}
                </label>
                <input
                  type="text"
                  value={form.emergencyContactName}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactName: e.target.value })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.relationLabel}
                </label>
                <input
                  type="text"
                  value={form.emergencyContactRelation}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      emergencyContactRelation: e.target.value,
                    })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {strings.profile.phoneLabel}
                </label>
                <input
                  type="tel"
                  value={form.emergencyContactPhone}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactPhone: e.target.value })
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{strings.profile.saveButton}</span>
            </button>

            {savedNotice && (
              <span className="text-sm font-medium text-emerald-700 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>{strings.profile.savedMessage}</span>
              </span>
            )}
          </div>
        </form>

        {/* Emergency Helplines Card */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {strings.profile.emergencyDirectoryTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {strings.profile.emergencyDirectoryDesc}
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            <a
              href="tel:108"
              className="py-3.5 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="font-bold text-red-700 tabular-nums text-lg">
                  108
                </p>
                <p className="text-sm text-slate-700">
                  {strings.dashboard.ambulance108}
                </p>
              </div>
              <span className="min-h-[44px] px-4 py-2 rounded-xl bg-red-600 group-hover:bg-red-700 text-white text-sm font-semibold flex items-center gap-1.5">
                <Phone className="w-4 h-4" />
                <span>{strings.dashboard.callNow}</span>
              </span>
            </a>

            <a
              href="tel:112"
              className="py-3.5 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="font-bold text-slate-900 tabular-nums text-lg">
                  112
                </p>
                <p className="text-sm text-slate-700">
                  {strings.dashboard.national112}
                </p>
              </div>
              <span className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 group-hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5">
                <Phone className="w-4 h-4" />
                <span>{strings.dashboard.callNow}</span>
              </span>
            </a>

            <a
              href="tel:104"
              className="py-3.5 flex items-center justify-between gap-3 group"
            >
              <div>
                <p className="font-bold text-slate-900 tabular-nums text-lg">
                  104
                </p>
                <p className="text-sm text-slate-700">
                  {strings.dashboard.helpline104}
                </p>
              </div>
              <span className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 group-hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-1.5">
                <Phone className="w-4 h-4" />
                <span>{strings.dashboard.callNow}</span>
              </span>
            </a>

            {form.emergencyContactPhone && (
              <a
                href={`tel:${form.emergencyContactPhone.replace(/\s+/g, "")}`}
                className="pt-3.5 flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate">
                    {form.emergencyContactName || strings.dashboard.familyContact}
                  </p>
                  <p className="text-sm text-slate-600 tabular-nums">
                    {form.emergencyContactPhone}
                  </p>
                </div>
                <span className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 group-hover:border-teal-600 text-slate-900 text-sm font-semibold flex items-center gap-1.5 shrink-0">
                  <Phone className="w-4 h-4" />
                  <span>{strings.dashboard.callNow}</span>
                </span>
              </a>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
