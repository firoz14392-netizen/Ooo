import React, { useState } from "react";
import { motion } from "motion/react";
import { Heart, X, Check, Sparkles, CheckCircle2, MessageCircleHeart } from "lucide-react";
import {
  GIRLFRIEND_MOODS,
  AFFECTION_NICKNAMES,
  GirlfriendMoodId,
  AffectionNickname,
  getMoodById,
} from "../data/girlfriendMoods";

interface GirlfriendMoodModalProps {
  assistantName?: string;
  userName?: string;
  isEnabled: boolean;
  currentMood: GirlfriendMoodId;
  currentNickname: AffectionNickname;
  onSave: (settings: {
    girlfriendMode: boolean;
    girlfriendMood: GirlfriendMoodId;
    affectionNickname: AffectionNickname;
  }) => void;
  onClose: () => void;
}

export default function GirlfriendMoodModal({
  assistantName,
  userName,
  isEnabled,
  currentMood,
  currentNickname,
  onSave,
  onClose,
}: GirlfriendMoodModalProps) {
  const [enabled, setEnabled] = useState<boolean>(isEnabled);
  const [selectedMood, setSelectedMood] = useState<GirlfriendMoodId>(currentMood);
  const [nickname, setNickname] = useState<AffectionNickname>(currentNickname);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const companionName = assistantName?.trim() || "Your companion";
  const activeMoodObj = getMoodById(selectedMood);

  const handleToggle = () => {
    setEnabled((prev) => !prev);
  };

  const handlePickMood = (moodId: GirlfriendMoodId) => {
    setSelectedMood(moodId);
    if (!enabled) {
      setEnabled(true);
    }
  };

  const handleSave = () => {
    onSave({
      girlfriendMode: enabled,
      girlfriendMood: selectedMood,
      affectionNickname: nickname,
    });
    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 320);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col justify-end sm:justify-center items-center p-0 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#141620] border border-white/15 rounded-t-[28px] sm:rounded-3xl shadow-2xl shadow-black/95 flex flex-col max-h-[92dvh] sm:max-h-[88dvh] overflow-hidden relative"
      >
        {/* Mobile drag indicator */}
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mt-2 sm:hidden shrink-0" />

        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose-500/15 blur-[110px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 blur-[100px] pointer-events-none rounded-full" />

        {/* 1. FIXED TOP HEADER */}
        <div className="shrink-0 px-4 py-3 sm:px-6 sm:py-3.5 border-b border-white/10 bg-[#161824] flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-rose-500 via-pink-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-rose-500/25 shrink-0">
              <Heart className="text-white fill-white/90" size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-base font-semibold text-white tracking-wide truncate">
                  Girlfriend Mood
                </h2>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 transition-colors ${
                    enabled
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                      : "bg-white/5 text-white/45 border-white/10"
                  }`}
                >
                  {enabled ? "ON" : "OFF"}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/50 truncate">
                {companionName} ka pyaar bhara mood aur baat karne ka andaaz chunein
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 active:bg-white/25 border border-white/10 text-white/80 hover:text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
            title="Close"
            aria-label="Close"
          >
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* 2. SCROLLABLE MIDDLE BODY */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-5 space-y-4 relative z-10">
          {/* Master Toggle Card */}
          <div
            onClick={handleToggle}
            role="switch"
            aria-checked={enabled}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleToggle();
              }
            }}
            className={`w-full rounded-2xl p-3.5 sm:p-4 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
              enabled
                ? "bg-gradient-to-r from-rose-500/20 via-pink-500/15 to-fuchsia-500/15 border-rose-500/50 shadow-lg shadow-rose-500/10"
                : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  enabled ? "bg-rose-500/30 text-rose-200" : "bg-white/10 text-white/50"
                }`}
              >
                <MessageCircleHeart size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-white">
                  {enabled ? "Girlfriend Mode Active" : "Girlfriend Mode Off"}
                </div>
                <p className="text-[11px] text-white/55 truncate">
                  {enabled
                    ? `${activeMoodObj.emoji} ${activeMoodObj.name} • Live call me bhi turant badlega`
                    : "Turn ON to switch into affectionate girlfriend vibe"}
                </p>
              </div>
            </div>

            <div
              className={`w-12 h-7 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                enabled ? "bg-gradient-to-r from-rose-500 to-pink-500 justify-end" : "bg-white/15 justify-start"
              }`}
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="w-6 h-6 rounded-full bg-white shadow-md"
              />
            </div>
          </div>

          {/* Nickname Picker */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-white/75 flex items-center gap-1.5">
                <Sparkles size={13} className="text-pink-400" />
                Wo aapko kya kehkar bulaaye?
              </label>
              <span className="text-[10px] text-white/40">
                {nickname === "default" ? userName || "Junnu" : nickname}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {AFFECTION_NICKNAMES.map((item) => {
                const isSelected = nickname === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNickname(item.id);
                      if (!enabled) setEnabled(true);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer active:scale-95 ${
                      isSelected
                        ? "bg-pink-500/25 border-pink-400/70 text-pink-200 shadow-sm shadow-pink-500/20"
                        : "bg-black/40 border-white/10 text-white/65 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.id === "default" ? userName || item.label : item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mood Cards Grid */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-white/75 flex items-center gap-1.5">
              <Heart size={13} className="text-rose-400 fill-rose-400" />
              Select Her Mood (मूड चुनें)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {GIRLFRIEND_MOODS.map((mood) => {
                const isSelected = enabled && selectedMood === mood.id;
                const isQueued = !enabled && selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => handlePickMood(mood.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between gap-2 active:scale-[0.98] ${
                      isSelected
                        ? mood.activeCardClass
                        : isQueued
                        ? "bg-white/[0.06] border-white/25"
                        : "bg-black/40 border-white/10 hover:border-white/25 hover:bg-white/5"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xl leading-none select-none shrink-0">
                            {mood.emoji}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-sm font-semibold text-white">
                                {mood.name}
                              </span>
                              <span className={`text-[11px] font-medium ${mood.badgeColor}`}>
                                {mood.hindiName}
                              </span>
                            </div>
                            <span className="text-[10px] text-white/45 block">
                              {mood.tagline}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center shrink-0 shadow-md shadow-rose-500/30">
                            <Check size={12} className="text-white stroke-[3]" />
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] text-white/65 leading-relaxed">
                        {mood.desc}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5">
                      <p className="text-[10.5px] italic text-white/55 line-clamp-2">
                        "{mood.sampleLine}"
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. ALWAYS VISIBLE STICKY FOOTER */}
        <div className="shrink-0 bg-[#161824] border-t border-white/10 px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between gap-3 safe-bottom z-20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs sm:text-sm font-semibold text-rose-200 truncate">
              {enabled
                ? `${activeMoodObj.emoji} ${activeMoodObj.name} Mood`
                : "Normal Companion Mode"}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white text-xs sm:text-sm font-medium border border-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 hover:from-rose-400 hover:to-fuchsia-400 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-rose-500/25 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              {savedSuccess ? (
                <>
                  <CheckCircle2 size={16} className="text-white" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Heart size={14} className="fill-white/90" />
                  <span>Apply Mood</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
