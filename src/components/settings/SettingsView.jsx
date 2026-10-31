import React, { useState } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Trash2,
  Calendar,
  Save,
  FileSpreadsheet,
  FileCode,
  CalendarClock,
  Sparkles,
  Globe
} from 'lucide-react';
import { Button } from '@/components/common';
import { ImportModal } from '@/components/settings';
import {
  exportQuestionsToCsv,
  exportDueQuestionsToCsv,
  exportDatabaseToJson,
  PLATFORMS,
  DEFAULT_PLATFORM
} from '@/utils';
import { useEvaluatedQuestions, useTrackerStore } from '@/store';


export const SettingsView = () => {
  const [isImportOpen, setIsImportOpen] = useState(false);
  const settings = useTrackerStore((state) => state.settings);
  const updateGaps = useTrackerStore((state) => state.updateGaps);
  const setDefaultPlatform = useTrackerStore((state) => state.setDefaultPlatform);
  const resetToSeedData = useTrackerStore((state) => state.resetToSeedData);
  const loadStriverSheet = useTrackerStore((state) => state.loadStriverSheet);
  const clearAllData = useTrackerStore((state) => state.clearAllData);
  const questions = useEvaluatedQuestions();
  const rawQuestions = useTrackerStore((state) => state.questions);
  const streak = useTrackerStore((state) => state.streak);

  const [rev1, setRev1] = useState(settings?.revGaps?.rev1 ?? 2);
  const [rev2, setRev2] = useState(settings?.revGaps?.rev2 ?? 7);
  const [rev3, setRev3] = useState(settings?.revGaps?.rev3 ?? 21);
  const [defaultPlat, setDefaultPlat] = useState(settings?.defaultPlatform || DEFAULT_PLATFORM);

  const handleSaveGaps = (e) => {
    e.preventDefault();
    updateGaps({
      rev1: Number(rev1) || 2,
      rev2: Number(rev2) || 7,
      rev3: Number(rev3) || 21
    });
  };

  const handleDefaultPlatformChange = (p) => {
    setDefaultPlat(p);
    setDefaultPlatform(p);
  };

  const handleLoadStriverSheet = () => {
    if (
      window.confirm(
        "Load Striver's SDE Sheet & core takeuforward questions into your tracker? Existing questions will not be duplicated."
      )
    ) {
      loadStriverSheet();
    }
  };

  const handleResetSeed = () => {
    if (
      window.confirm(
        "Reset tracker to Striver's original reference sheet (8 takeuforward questions)? This replaces current questions."
      )
    ) {
      resetToSeedData();
    }
  };

  const handleClearAll = () => {
    const confirmation = window.prompt(
      'Type "DELETE" in capital letters to wipe all local data and reset streaks:'
    );
    if (confirmation === 'DELETE') {
      clearAllData();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      {/* Striver Sheet & Platform Engine Configuration */}
      <div className="bg-bg-surface border border-[#FF5722]/30 rounded-lg p-6 space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#FF5722]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="border-b border-border-subtle pb-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-2">
              <Sparkles size={16} className="text-[#FF5722]" />
              Striver's Sheet & Platform Engine
            </h2>
            <span className="text-[10px] font-mono font-bold bg-[#FF5722]/15 text-[#FF7043] border border-[#FF5722]/30 px-2 py-0.5 rounded">
              takeuforward Powered
            </span>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Optimized for Striver's Sheet on takeuforward.org, with native extensible support for other coding platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Default Platform Selector */}
          <div className="bg-bg-input border border-border-default rounded-md p-4 space-y-2">
            <label className="block text-xs font-semibold text-text-muted uppercase flex items-center gap-1.5">
              <Globe size={13} className="text-accent" />
              Primary / Default Platform
            </label>
            <p className="text-[11px] text-text-secondary">
              Newly logged problems and link templates will default to this platform.
            </p>
            <select
              value={defaultPlat}
              onChange={(e) => handleDefaultPlatformChange(e.target.value)}
              className="w-full bg-bg-surface border border-border-default rounded px-3 py-2 text-xs font-medium text-text-primary focus:border-accent outline-none"
            >
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} {p.id === 'striver' ? '(Recommended)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Striver Sheet Loader */}
          <div className="bg-bg-input border border-border-default rounded-md p-4 space-y-2 flex flex-col justify-between">
            <div>
              <span className="block text-xs font-semibold text-text-muted uppercase flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#FF5722]" />
                Curated Striver Sheet
              </span>
              <p className="text-[11px] text-text-secondary mt-1">
                Populate your tracker with 50+ curated questions from Striver's SDE & A2Z Sheet with takeuforward links.
              </p>
            </div>
            <div className="pt-2">
              <Button
                onClick={handleLoadStriverSheet}
                size="sm"
                icon={Sparkles}
                className="w-full justify-center bg-[#FF5722] hover:bg-[#F4511E] text-white border-none shadow-[0_0_15px_rgba(255,87,34,0.3)]"
              >
                Import Striver's Sheet Questions
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Revision Gap Configuration */}
      <div className="bg-bg-surface border border-border-default rounded-lg p-6 space-y-4">
        <div className="border-b border-border-subtle pb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-2">
            <Calendar size={15} className="text-accent" />
            Spaced-Repetition Gap Scheduling
          </h2>
          <p className="text-xs text-text-muted mt-1">
            Customise the intervals between revisions. Based on Ebbinghaus's forgetting curve model.
          </p>
        </div>

        <form onSubmit={handleSaveGaps} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-bg-input border border-border-default rounded-md p-3">
              <label className="block text-xs font-semibold text-text-muted uppercase mb-1">
                Round 1 Interval
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={rev1}
                  onChange={(e) => setRev1(e.target.value)}
                  className="w-20 bg-bg-surface border border-border-default rounded px-2.5 py-1 text-sm font-mono text-text-primary focus:border-accent outline-none"
                />
                <span className="text-xs text-text-muted">days after solve</span>
              </div>
            </div>

            <div className="bg-bg-input border border-border-default rounded-md p-3">
              <label className="block text-xs font-semibold text-text-muted uppercase mb-1">
                Round 2 Interval
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={rev2}
                  onChange={(e) => setRev2(e.target.value)}
                  className="w-20 bg-bg-surface border border-border-default rounded px-2.5 py-1 text-sm font-mono text-text-primary focus:border-accent outline-none"
                />
                <span className="text-xs text-text-muted">days after Rev 1</span>
              </div>
            </div>

            <div className="bg-bg-input border border-border-default rounded-md p-3">
              <label className="block text-xs font-semibold text-text-muted uppercase mb-1">
                Round 3 Interval
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={rev3}
                  onChange={(e) => setRev3(e.target.value)}
                  className="w-20 bg-bg-surface border border-border-default rounded px-2.5 py-1 text-sm font-mono text-text-primary focus:border-accent outline-none"
                />
                <span className="text-xs text-text-muted">days after Rev 2</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" size="sm" icon={Save}>
              Save Interval Changes
            </Button>
          </div>
        </form>
      </div>

      {/* Data Management & Portability */}
      <div className="bg-bg-surface border border-border-default rounded-lg p-6 space-y-4">
        <div className="border-b border-border-subtle pb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-text-heading flex items-center gap-2">
            <Download size={15} className="text-accent" />
            Data Backup & Portability
          </h2>
          <p className="text-xs text-text-muted mt-1">
            Export your data for offline viewing in Excel or full browser-to-browser restoration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => exportQuestionsToCsv(questions)}
            className="flex flex-col items-center justify-center p-4 bg-bg-input border border-border-default hover:border-accent rounded-lg text-center transition-all group"
          >
            <FileSpreadsheet className="w-6 h-6 text-status-success mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-text-heading">Export CSV</span>
            <span className="text-[10px] text-text-muted mt-0.5">All questions & platforms</span>
          </button>

          <button
            onClick={() => exportDueQuestionsToCsv(questions)}
            className="flex flex-col items-center justify-center p-4 bg-bg-input border border-border-default hover:border-accent rounded-lg text-center transition-all group"
          >
            <CalendarClock className="w-6 h-6 text-status-warning mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-text-heading">Export Due Today</span>
            <span className="text-[10px] text-text-muted mt-0.5">Today's target list</span>
          </button>

          <button
            onClick={() =>
              exportDatabaseToJson({
                questions: rawQuestions,
                settings,
                streak
              })
            }
            className="flex flex-col items-center justify-center p-4 bg-bg-input border border-border-default hover:border-accent rounded-lg text-center transition-all group"
          >
            <FileCode className="w-6 h-6 text-accent mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-text-heading">Backup JSON</span>
            <span className="text-[10px] text-text-muted mt-0.5">Full state snapshot</span>
          </button>

          <button
            onClick={() => setIsImportOpen(true)}
            className="flex flex-col items-center justify-center p-4 bg-bg-input border border-border-default hover:border-accent rounded-lg text-center transition-all group"
          >
            <Upload className="w-6 h-6 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-text-heading">Import CSV</span>
            <span className="text-[10px] text-text-muted mt-0.5">Append or replace</span>
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-bg-surface border border-status-danger/30 rounded-lg p-6 space-y-4">
        <div className="border-b border-border-subtle pb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-status-danger flex items-center gap-2">
            <Trash2 size={15} />
            Data Reset Options
          </h2>
          <p className="text-xs text-text-muted mt-1">
            Irreversible actions to restore defaults or clear question history.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-bold text-text-heading">
              Reset to Striver Starter Sheet
            </h4>
            <p className="text-xs text-text-muted">
              Replaces questions with Striver's 8 core sample problems (takeuforward).
            </p>
          </div>
          <Button
            onClick={handleResetSeed}
            variant="secondary"
            size="sm"
            icon={RotateCcw}
          >
            Reset to Striver Sample
          </Button>
        </div>

        <div className="pt-3 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-bold text-status-danger">Wipe All Records</h4>
            <p className="text-xs text-text-muted">
              Permanently purges all questions and active streak history from browser storage.
            </p>
          </div>
          <Button onClick={handleClearAll} variant="danger" size="sm" icon={Trash2}>
            Clear All Data
          </Button>
        </div>
      </div>

      {/* Import Modal */}
      <ImportModal isOpen={isImportOpen} onClose={() => setIsImportOpen(false)} />
    </div>
  );
};
