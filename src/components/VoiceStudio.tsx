import React, { useRef, useState } from "react";
import {
  Mic,
  Square,
  Volume2,
  VolumeX,
  Send,
  PlusCircle,
  CheckCircle2,
  RotateCcw,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  Appointment,
  ChatMessage,
  Language,
  MealTiming,
  MedicineReminder,
  TabId,
  UserProfile,
} from "../types";
import { UiStrings } from "../i18n/translations";
import { blobToBase64, speakText, stopActiveSpeech } from "../utils/audio";

interface VoiceStudioProps {
  language: Language;
  strings: UiStrings;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  medicines: MedicineReminder[];
  appointments: Appointment[];
  profile: UserProfile;
  onAddMedicine: (med: {
    name: string;
    dosage: string;
    time: string;
    mealTiming: MealTiming;
    notes?: string;
  }) => void;
  onNavigate: (tab: TabId) => void;
}

export const VoiceStudio: React.FC<VoiceStudioProps> = ({
  language,
  strings,
  messages,
  setMessages,
  medicines,
  appointments,
  profile,
  onAddMedicine,
  onNavigate,
}) => {
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const handlePlaySpeech = async (text: string) => {
    await speakText(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const submitQuery = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isProcessing) return;

    setErrorMsg(null);
    setInputText("");
    stopActiveSpeech();

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setIsProcessing(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          language,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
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

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to reach assistant.");
      }

      const replyText: string =
        typeof data.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "I am here to help. Could you please ask again?";

      const suggestedMed =
        data.medicineToAdd &&
        data.medicineToAdd.shouldAdd &&
        data.medicineToAdd.name
          ? {
              name: String(data.medicineToAdd.name),
              dosage: String(data.medicineToAdd.dosage || "1 dose"),
              time: /^\d{2}:\d{2}$/.test(String(data.medicineToAdd.time || ""))
                ? String(data.medicineToAdd.time)
                : "08:00",
              mealTiming: (["before_meal", "after_meal", "with_meal", "anytime"].includes(
                data.medicineToAdd.mealTiming
              )
                ? data.medicineToAdd.mealTiming
                : "after_meal") as MealTiming,
              notes: data.medicineToAdd.notes
                ? String(data.medicineToAdd.notes)
                : undefined,
            }
          : undefined;

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        includeMedicalDisclaimer: Boolean(data.includeMedicalDisclaimer),
        suggestedMedicine: suggestedMed,
        medicineAdded: false,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (autoSpeak) {
        await handlePlaySpeech(replyText);
      }

      if (
        data.navigateTo &&
        ["medicines", "prescription", "health-info", "doctors", "profile"].includes(
          data.navigateTo
        )
      ) {
        // Only navigate automatically if user explicitly asked to open a section; otherwise keep them in chat
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to connect to HealthSaathi."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const startRecording = async () => {
    setErrorMsg(null);
    stopActiveSpeech();

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setErrorMsg(strings.voice.micUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      audioChunksRef.current = [];

      const preferredTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ];
      const mimeType =
        preferredTypes.find((type) => MediaRecorder.isTypeSupported(type)) || "";

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        const recordedType = recorder.mimeType || "audio/webm";
        const audioBlob = new Blob(audioChunksRef.current, { type: recordedType });
        if (audioBlob.size < 400) {
          return;
        }

        setIsProcessing(true);
        try {
          const base64 = await blobToBase64(audioBlob);
          const resp = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: recordedType.split(";")[0],
              language,
            }),
          });
          const data = await resp.json();
          if (!resp.ok) {
            throw new Error(data.error || "Transcription failed");
          }
          if (data.text && data.text.trim()) {
            setIsProcessing(false);
            await submitQuery(data.text.trim());
          } else {
            setIsProcessing(false);
          }
        } catch (err) {
          setIsProcessing(false);
          setErrorMsg(
            err instanceof Error ? err.message : "Could not understand audio."
          );
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMsg(strings.voice.micPermissionError);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleMicToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      void startRecording();
    }
  };

  const handleConfirmSuggestedMedicine = (messageId: string) => {
    const target = messages.find((m) => m.id === messageId);
    if (!target || !target.suggestedMedicine || target.medicineAdded) return;
    onAddMedicine(target.suggestedMedicine);
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, medicineAdded: true } : m))
    );
  };

  return (
    <section
      aria-label={strings.voice.heading}
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {strings.voice.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            {strings.voice.subheading}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              const next = !autoSpeak;
              setAutoSpeak(next);
              if (!next) {
                stopActiveSpeech();
                setIsSpeaking(false);
              }
            }}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors flex items-center gap-2 whitespace-nowrap ${
              autoSpeak
                ? "bg-teal-50 border-teal-200 text-teal-900"
                : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            {autoSpeak ? (
              <Volume2 className="w-4 h-4 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" />
            )}
            <span>{strings.voice.autoSpeak}</span>
          </button>

          {isSpeaking && (
            <button
              type="button"
              onClick={() => {
                stopActiveSpeech();
                setIsSpeaking(false);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap"
            >
              {strings.voice.stopAudio}
            </button>
          )}
        </div>
      </div>

      {/* Primary Voice Trigger & Sample Prompts */}
      <div className="py-6 flex flex-col items-center text-center border-b border-slate-100">
        <div className="relative flex items-center justify-center">
          {isRecording && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-red-500/20 animate-ping"
            />
          )}
          <button
            type="button"
            onClick={handleMicToggle}
            disabled={isProcessing}
            aria-label={
              isRecording ? strings.voice.listening : strings.voice.tapToSpeak
            }
            className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 ${
              isRecording
                ? "bg-red-600 text-white shadow-lg shadow-red-600/25"
                : isProcessing
                ? "bg-slate-200 text-slate-500 cursor-wait"
                : "bg-teal-700 hover:bg-teal-800 text-white shadow-lg shadow-teal-700/20"
            }`}
          >
            {isProcessing ? (
              <Loader2 className="w-10 h-10 animate-spin" />
            ) : isRecording ? (
              <Square className="w-8 h-8 fill-current" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </button>
        </div>

        <p className="mt-4 text-base font-semibold text-slate-900">
          {isRecording
            ? strings.voice.listening
            : isProcessing
            ? strings.voice.processing
            : isSpeaking
            ? strings.voice.speaking
            : strings.voice.tapToSpeak}
        </p>

        {/* Quick Voice Question Prompts */}
        <div className="mt-5 w-full">
          <p className="text-xs font-medium text-slate-500 mb-2.5">
            {strings.voice.tryAsking}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {strings.voice.prompts.map((promptText, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isProcessing || isRecording}
                onClick={() => void submitQuery(promptText)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-sm text-slate-800 text-left transition-colors"
              >
                “{promptText}”
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div
          role="alert"
          className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Conversation History */}
      {messages.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              {messages.length} messages
            </span>
            <button
              type="button"
              onClick={() => {
                stopActiveSpeech();
                setMessages([]);
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5 min-h-[36px] px-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{strings.voice.clearChat}</span>
            </button>
          </div>

          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 ${
                    msg.role === "user"
                      ? "bg-teal-700 text-white"
                      : "bg-slate-50 border border-slate-200 text-slate-900"
                  }`}
                >
                  <p className="text-base leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>

                  {msg.role === "assistant" && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 tabular-nums">
                        {msg.timestamp}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handlePlaySpeech(msg.text)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-300 text-xs font-semibold text-teal-800 flex items-center gap-1.5 transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{strings.voice.listen}</span>
                      </button>
                    </div>
                  )}

                  {msg.suggestedMedicine && (
                    <div className="mt-3 pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">
                          {msg.suggestedMedicine.name}
                        </span>{" "}
                        · {msg.suggestedMedicine.dosage} ·{" "}
                        <span className="tabular-nums">
                          {msg.suggestedMedicine.time}
                        </span>
                      </div>
                      {msg.medicineAdded ? (
                        <button
                          type="button"
                          onClick={() => onNavigate("medicines")}
                          className="min-h-[40px] px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{strings.voice.addedMedicine}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleConfirmSuggestedMedicine(msg.id)}
                          className="min-h-[40px] px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <PlusCircle className="w-4 h-4" />
                          <span>{strings.voice.addSuggestedMedicine}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {msg.includeMedicalDisclaimer && (
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                      {strings.voice.safetyInline}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Text Fallback Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submitQuery(inputText);
        }}
        className="mt-6 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={strings.voice.placeholder}
          disabled={isProcessing || isRecording}
          className="flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isProcessing || isRecording}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>{strings.voice.send}</span>
        </button>
      </form>
    </section>
  );
};
