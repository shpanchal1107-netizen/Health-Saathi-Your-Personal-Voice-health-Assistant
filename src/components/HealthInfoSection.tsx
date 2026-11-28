import React, { useState } from "react";
import { Search, Volume2, MessageSquare } from "lucide-react";
import { HealthTopic, Language } from "../types";
import { HEALTH_TOPICS, UiStrings } from "../i18n/translations";
import { speakText } from "../utils/audio";

interface HealthInfoSectionProps {
  language: Language;
  strings: UiStrings;
  onAskVoiceAssistant: (topicQuestion: string) => void;
}

export const HealthInfoSection: React.FC<HealthInfoSectionProps> = ({
  language,
  strings,
  onAskVoiceAssistant,
}) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<
    "all" | "everyday" | "chronic" | "prevention"
  >("all");

  const filteredTopics = HEALTH_TOPICS.filter((topic) => {
    const matchesCategory = category === "all" || topic.category === category;
    const q = search.trim().toLowerCase();
    if (!q) return matchesCategory;
    const textMatch =
      topic.title[language].toLowerCase().includes(q) ||
      topic.summary[language].toLowerCase().includes(q) ||
      topic.title.en.toLowerCase().includes(q);
    return matchesCategory && textMatch;
  });

  const handleListenTopic = (topic: HealthTopic) => {
    const script = `${topic.title[language]}. ${topic.summary[language]} ${
      strings.healthInfo.keyStepsTitle
    }: ${topic.keySteps[language].join(". ")}. ${
      strings.healthInfo.seeDoctorTitle
    }: ${topic.whenToSeeDoctor[language]}`;
    void speakText(script, language);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {strings.healthInfo.title}
        </h1>
        <p className="text-base text-slate-600 mt-1">
          {strings.healthInfo.subtitle}
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={strings.healthInfo.searchPlaceholder}
            className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          {(
            [
              { id: "all", label: strings.healthInfo.categories.all },
              { id: "everyday", label: strings.healthInfo.categories.everyday },
              { id: "chronic", label: strings.healthInfo.categories.chronic },
              {
                id: "prevention",
                label: strings.healthInfo.categories.prevention,
              },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                category === cat.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-base text-slate-600">
            {strings.healthInfo.noResults}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTopics.map((topic) => (
            <article
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-teal-800 mb-1.5">
                  {strings.healthInfo.categories[topic.category]}
                </p>
                <h2 className="text-xl font-bold text-slate-900 text-balance">
                  {topic.title[language]}
                </h2>
                <p className="text-base text-slate-700 mt-2.5 leading-relaxed">
                  {topic.summary[language]}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900 mb-2">
                    {strings.healthInfo.keyStepsTitle}
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-base text-slate-700">
                    {topic.keySteps[language].map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-teal-800 mt-1 tabular-nums">
                          0{i + 1}.
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-amber-900 mb-1">
                    {strings.healthInfo.seeDoctorTitle}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {topic.whenToSeeDoctor[language]}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleListenTopic(topic)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{strings.healthInfo.listenGuide}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onAskVoiceAssistant(topic.title[language])}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:border-teal-300 bg-slate-50 text-slate-800 text-sm font-medium flex items-center gap-2 whitespace-nowrap transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{strings.healthInfo.askAssistant}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
