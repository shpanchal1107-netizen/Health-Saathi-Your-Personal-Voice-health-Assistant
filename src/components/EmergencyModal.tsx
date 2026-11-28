import React from "react";
import { AlertTriangle, Phone, X } from "lucide-react";
import { UserProfile } from "../types";
import { UiStrings } from "../i18n/translations";

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  strings: UiStrings;
  profile: UserProfile;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  strings,
  profile,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="emergency-modal-title"
                className="text-xl font-bold text-slate-900"
              >
                {strings.emergencyModal.title}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                {strings.emergencyModal.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={strings.emergencyModal.close}
            className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <a
            href="tel:108"
            className="flex items-center justify-between gap-4 p-4 rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors"
          >
            <div>
              <p className="text-xl font-bold tabular-nums">108</p>
              <p className="text-sm text-red-100">
                {strings.emergencyModal.call108Desc}
              </p>
            </div>
            <span className="min-h-[44px] px-4 py-2 rounded-lg bg-white text-red-700 font-bold text-sm flex items-center gap-1.5 shrink-0">
              <Phone className="w-4 h-4" />
              <span>{strings.dashboard.callNow}</span>
            </span>
          </a>

          <a
            href="tel:112"
            className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-colors"
          >
            <div>
              <p className="text-xl font-bold tabular-nums">112</p>
              <p className="text-sm text-slate-300">
                {strings.emergencyModal.call112Desc}
              </p>
            </div>
            <span className="min-h-[44px] px-4 py-2 rounded-lg bg-white text-slate-900 font-bold text-sm flex items-center gap-1.5 shrink-0">
              <Phone className="w-4 h-4" />
              <span>{strings.dashboard.callNow}</span>
            </span>
          </a>

          <a
            href="tel:104"
            className="flex items-center justify-between gap-4 p-4 rounded-xl bg-teal-50 border border-teal-200 hover:bg-teal-100 text-slate-900 transition-colors"
          >
            <div>
              <p className="text-xl font-bold tabular-nums text-teal-900">104</p>
              <p className="text-sm text-slate-700">
                {strings.emergencyModal.call104Desc}
              </p>
            </div>
            <span className="min-h-[44px] px-4 py-2 rounded-lg bg-teal-700 text-white font-bold text-sm flex items-center gap-1.5 shrink-0">
              <Phone className="w-4 h-4" />
              <span>{strings.dashboard.callNow}</span>
            </span>
          </a>
        </div>

        {/* Saved Family Contact */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-sm font-bold text-slate-900 mb-2">
            {strings.emergencyModal.familyTitle}
          </p>
          {profile.emergencyContactPhone ? (
            <a
              href={`tel:${profile.emergencyContactPhone.replace(/\s+/g, "")}`}
              className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 hover:border-teal-500 transition-colors"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {profile.emergencyContactName} (
                  {profile.emergencyContactRelation})
                </p>
                <p className="text-sm text-slate-600 tabular-nums">
                  {profile.emergencyContactPhone}
                </p>
              </div>
              <span className="min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-100 text-slate-900 text-sm font-semibold flex items-center gap-1.5">
                <Phone className="w-4 h-4" />
                <span>{strings.dashboard.callNow}</span>
              </span>
            </a>
          ) : (
            <p className="text-sm text-slate-500">
              {strings.emergencyModal.noFamilySaved}
            </p>
          )}
        </div>

        {/* Warning Signs */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-sm font-bold text-slate-900 mb-2">
            {strings.emergencyModal.warningSignsTitle}
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700">
            {strings.emergencyModal.warningSigns.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-xs text-red-600 mt-1 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
