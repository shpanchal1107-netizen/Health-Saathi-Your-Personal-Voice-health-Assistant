import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  ImagePlus,
  Loader2,
  PlusCircle,
  Volume2,
  AlertCircle,
} from "lucide-react";
import { Language, MealTiming, PrescriptionAnalysis } from "../types";
import { UiStrings } from "../i18n/translations";
import { speakText } from "../utils/audio";

interface PrescriptionAssistantProps {
  language: Language;
  strings: UiStrings;
  onAddMedicine: (med: {
    name: string;
    dosage: string;
    time: string;
    mealTiming: MealTiming;
    notes?: string;
  }) => void;
  onBackHome: () => void;
}

export const PrescriptionAssistant: React.FC<PrescriptionAssistantProps> = ({
  language,
  strings,
  onAddMedicine,
  onBackHome,
}) => {
  const [prescriptionText, setPrescriptionText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>("");
  const [imageMimeType, setImageMimeType] = useState<string>("image/jpeg");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PrescriptionAnalysis | null>(null);
  const [addedIndexes, setAddedIndexes] = useState<number[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setImageMimeType(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      if (typeof result === "string") {
        setImagePreview(result);
        const commaIndex = result.indexOf(",");
        setImageBase64(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!prescriptionText.trim() && !imageBase64) return;
    setIsAnalyzing(true);
    setErrorMsg(null);
    setAddedIndexes([]);

    try {
      const resp = await fetch("/api/prescription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: prescriptionText,
          imageBase64,
          mimeType: imageMimeType,
          language,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || "Unable to read prescription.");
      }
      setAnalysis(data as PrescriptionAnalysis);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to analyze prescription."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleListenAll = () => {
    if (!analysis) return;
    const medLines = analysis.medicines
      .map(
        (m) =>
          `${m.name}, ${m.dosage}. ${m.simpleExplanation}. ${m.whenToTake}. ${m.precaution}.`
      )
      .join(" ");
    const fullScript = `${analysis.overview} ${medLines} ${analysis.doctorNote}`;
    void speakText(fullScript, language);
  };

  const handleAddMed = (idx: number) => {
    if (!analysis) return;
    const item = analysis.medicines[idx];
    if (!item || addedIndexes.includes(idx)) return;
    onAddMedicine({
      name: item.name,
      dosage: item.dosage,
      time: /^\d{2}:\d{2}$/.test(item.suggestedTime24h)
        ? item.suggestedTime24h
        : "08:30",
      mealTiming: (["before_meal", "after_meal", "with_meal", "anytime"].includes(
        item.mealTiming
      )
        ? item.mealTiming
        : "after_meal") as MealTiming,
      notes: item.whenToTake,
    });
    setAddedIndexes((prev) => [...prev, idx]);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="text-sm font-medium text-teal-800 hover:underline flex items-center gap-1.5 mb-2 min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{strings.prescription.backToHome}</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {strings.prescription.title}
          </h1>
          <p className="text-base text-slate-600 mt-1">
            {strings.prescription.subtitle}
          </p>
        </div>
      </div>

      {/* Input Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <label
              htmlFor="prescription-upload"
              className="block border-2 border-dashed border-slate-300 hover:border-teal-500 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50/70"
            >
              <ImagePlus className="w-9 h-9 text-teal-700 mx-auto mb-2.5" />
              <p className="text-base font-semibold text-slate-900">
                {strings.prescription.uploadLabel}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {strings.prescription.uploadHint}
              </p>
              <input
                id="prescription-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {imagePreview ? (
              <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={imagePreview}
                  alt="Uploaded prescription preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-contain bg-white"
                />
              </div>
            ) : (
              <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src="/src/assets/images/prescription_sample_guide_1795846512739.jpg"
                  alt="Prescription and pill organizer guide"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label
              htmlFor="prescription-text"
              className="text-base font-semibold text-slate-900 flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-teal-700" />
              <span>{strings.prescription.orPasteText}</span>
            </label>
            <button
              type="button"
              onClick={() => setPrescriptionText(strings.prescription.sampleText)}
              className="text-sm font-medium text-teal-800 hover:underline min-h-[36px] px-2"
            >
              {strings.prescription.useSample}
            </button>
          </div>

          <textarea
            id="prescription-text"
            rows={6}
            value={prescriptionText}
            onChange={(e) => setPrescriptionText(e.target.value)}
            placeholder={strings.prescription.textPlaceholder}
            className="w-full flex-1 p-4 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isAnalyzing || (!prescriptionText.trim() && !imageBase64)}
              onClick={() => void handleAnalyze()}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold text-base flex items-center gap-2 transition-colors"
            >
              {isAnalyzing && <Loader2 className="w-5 h-5 animate-spin" />}
              <span>
                {isAnalyzing
                  ? strings.prescription.analyzing
                  : strings.prescription.analyzeButton}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPrescriptionText("");
                setImagePreview(null);
                setImageBase64("");
                setAnalysis(null);
                setErrorMsg(null);
              }}
              className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-base transition-colors"
            >
              {strings.prescription.clearButton}
            </button>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Results */}
      {analysis && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {strings.prescription.overviewHeading}
              </h2>
              <p className="text-base text-slate-700 mt-1.5 leading-relaxed">
                {analysis.overview}
              </p>
            </div>
            <button
              type="button"
              onClick={handleListenAll}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              <span>{strings.prescription.listenAll}</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {analysis.medicines.map((item, idx) => {
              const added = addedIndexes.includes(idx);
              return (
                <div
                  key={`${item.name}-${idx}`}
                  className="py-5 first:pt-0 last:pb-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.name}{" "}
                      <span className="font-normal text-slate-600">
                        · {item.dosage}
                      </span>
                    </h3>
                    <p className="text-base text-slate-700 leading-relaxed">
                      {item.simpleExplanation}
                    </p>
                    <p className="text-sm text-slate-600">
                      <span className="font-semibold text-slate-900">
                        {strings.prescription.whenToTake}:
                      </span>{" "}
                      {item.whenToTake}
                    </p>
                    <p className="text-sm text-amber-800">
                      <span className="font-semibold">
                        {strings.prescription.precaution}:
                      </span>{" "}
                      {item.precaution}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        void speakText(
                          `${item.name}, ${item.dosage}. ${item.simpleExplanation}. ${item.whenToTake}. ${item.precaution}`,
                          language
                        )
                      }
                      className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{strings.voice.listen}</span>
                    </button>

                    <button
                      type="button"
                      disabled={added}
                      onClick={() => handleAddMed(idx)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                        added
                          ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                          : "bg-teal-700 hover:bg-teal-800 text-white"
                      }`}
                    >
                      {added ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <PlusCircle className="w-4 h-4" />
                      )}
                      <span>
                        {added
                          ? strings.prescription.addedToReminders
                          : strings.prescription.addToReminders}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="pt-4 border-t border-slate-100 text-sm text-slate-600">
            {analysis.doctorNote}
          </p>
        </div>
      )}
    </div>
  );
};
