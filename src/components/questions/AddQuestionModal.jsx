import React, { useState, useEffect } from 'react';
import { Sparkles, Globe, ExternalLink, Trash2 } from 'lucide-react';
import { Modal, Button, ConfidenceStars, DeleteConfirmModal } from '@/components/common';
import {
  PREDEFINED_TOPICS,
  getTodayString,
  addDays,
  formatDate,
  PLATFORMS,
  DEFAULT_PLATFORM,
  detectPlatform,
  STRIVER_SHEET_QUESTIONS
} from '@/utils';
import { useTrackerStore } from '@/store';

export const AddQuestionModal = ({ isOpen, onClose, initialData = null }) => {
  const addQuestion = useTrackerStore((state) => state.addQuestion);
  const updateQuestion = useTrackerStore((state) => state.updateQuestion);
  const deleteQuestion = useTrackerStore((state) => state.deleteQuestion);
  const gaps = useTrackerStore((state) => state.settings.revGaps);
  const defaultPlatformSetting = useTrackerStore(
    (state) => state.settings?.defaultPlatform || DEFAULT_PLATFORM
  );

  const [question, setQuestion] = useState('');
  const [platform, setPlatform] = useState(DEFAULT_PLATFORM);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [link, setLink] = useState('');
  const [topic, setTopic] = useState('Arrays');
  const [customTopic, setCustomTopic] = useState('');
  const [pattern, setPattern] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [dateSolved, setDateSolved] = useState(getTodayString());
  const [notes, setNotes] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [errors, setErrors] = useState({});
  const [striverSearch, setStriverSearch] = useState('');

  useEffect(() => {
    if (initialData) {
      setQuestion(initialData.question || '');
      const detected = detectPlatform(initialData.link, initialData.platform);
      setPlatform(detected.name);
      setLink(initialData.link || '');
      if (PREDEFINED_TOPICS.includes(initialData.topic)) {
        setTopic(initialData.topic);
        setCustomTopic('');
      } else {
        setTopic('Other');
        setCustomTopic(initialData.topic || '');
      }
      setPattern(initialData.pattern || '');
      setDifficulty(initialData.difficulty || 'Easy');
      setDateSolved(initialData.dateSolved || getTodayString());
      setNotes(initialData.notes || '');
      setConfidence(initialData.confidence || 3);
    } else {
      setQuestion('');
      setPlatform(defaultPlatformSetting);
      setLink('');
      setTopic('Arrays');
      setCustomTopic('');
      setPattern('');
      setDifficulty('Easy');
      setDateSolved(getTodayString());
      setNotes('');
      setConfidence(3);
    }
    setErrors({});
    setStriverSearch('');
  }, [initialData, isOpen, defaultPlatformSetting]);

  // Handle URL change with auto platform detection
  const handleLinkChange = (newLink) => {
    setLink(newLink);
    if (newLink.trim()) {
      const detected = detectPlatform(newLink);
      // Auto-switch platform if a matching URL pattern is recognized
      if (detected.urlPattern) {
        setPlatform(detected.name);
      }
    }
  };

  // Quick-Pick from Striver's curated sheet
  const handleSelectStriverProblem = (selectedName) => {
    if (!selectedName) return;
    const found = STRIVER_SHEET_QUESTIONS.find(
      (sq) => sq.question.toLowerCase() === selectedName.toLowerCase()
    );
    if (found) {
      setQuestion(found.question);
      setLink(found.link);
      setPlatform('Striver (takeuforward)');
      if (PREDEFINED_TOPICS.includes(found.topic)) {
        setTopic(found.topic);
        setCustomTopic('');
      } else {
        setTopic('Other');
        setCustomTopic(found.topic);
      }
      setPattern(found.pattern || '');
      setDifficulty(found.difficulty || 'Medium');
      setStriverSearch(found.question);
    }
  };

  const validate = () => {
    const errs = {};
    if (!question.trim()) errs.question = 'Question name is required';
    if (!dateSolved) errs.dateSolved = 'Date solved is required';
    if (topic === 'Other' && !customTopic.trim()) errs.topic = 'Please specify custom topic';

    // Pattern and technique is now OPTIONAL per user requirement
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const finalTopic = topic === 'Other' ? customTopic.trim() : topic;

    const payload = {
      question,
      platform,
      link,
      topic: finalTopic,
      pattern: pattern.trim(), // Optional
      difficulty,
      dateSolved,
      notes,
      confidence
    };

    if (initialData) {
      updateQuestion(initialData.id, payload);
    } else {
      addQuestion(payload);
    }

    onClose();
  };

  const estimatedRev1Due = dateSolved ? addDays(dateSolved, gaps.rev1) : null;
  const currentPlatformInfo = detectPlatform(link, platform);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Problem' : 'Log Solved DSA Problem'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Striver Sheet Quick-Pick Bar (Only for new questions) */}
        {!initialData && (
          <div className="bg-gradient-to-r from-[#FF5722]/10 via-accent/5 to-transparent border border-[#FF5722]/30 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-[#FF7043] flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles size={14} className="text-[#FF5722]" />
                ⚡ Striver's Sheet Quick-Pick (takeuforward)
              </span>
              <span className="text-[10px] text-text-muted">Auto-fills link & details</span>
            </div>
            <select
              value={striverSearch}
              onChange={(e) => handleSelectStriverProblem(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-1.5 text-xs text-text-primary focus:border-[#FF5722] outline-none font-medium"
            >
              <option value="">-- Choose from Striver's Sheet (SDE / A2Z) --</option>
              {STRIVER_SHEET_QUESTIONS.map((sq) => (
                <option key={sq.question} value={sq.question}>
                  [{sq.topic}] {sq.question} ({sq.difficulty})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Platform Selection */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Globe size={13} className="text-accent" />
              Platform
            </span>
            <span className="text-[11px] text-text-muted lowercase font-normal">
              auto-detects from URL
            </span>
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            {PLATFORMS.map((plat) => {
              const isSelected = platform === plat.name;
              return (
                <button
                  key={plat.id}
                  type="button"
                  onClick={() => setPlatform(plat.name)}
                  className={`py-1.5 px-3 rounded-md text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'border-transparent shadow-sm'
                      : 'bg-bg-input text-text-secondary border-border-default hover:text-text-primary'
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: plat.bgColor,
                          borderColor: plat.borderColor,
                          color: plat.textColor,
                          boxShadow: `0 0 10px ${plat.bgColor}`
                        }
                      : {}
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: plat.color }}
                  />
                  {plat.shortName}
                  {plat.isDefault && (
                    <span className="text-[9px] uppercase tracking-wider opacity-75 font-mono">
                      (Default)
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Name & Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
              Problem Name <span className="text-status-danger">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Set Matrix Zeroes"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-2 text-xs text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none"
            />
            {errors.question && (
              <p className="text-[11px] text-status-danger mt-1">{errors.question}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1 flex items-center justify-between">
              <span>{currentPlatformInfo.shortName} Problem Link</span>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline flex items-center gap-0.5 text-[10px] lowercase"
                >
                  test <ExternalLink size={10} />
                </a>
              )}
            </label>
            <input
              type="url"
              placeholder={currentPlatformInfo.defaultUrlPlaceholder || 'https://...'}
              value={link}
              onChange={(e) => handleLinkChange(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-2 text-xs text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none"
            />
          </div>
        </div>

        {/* Topic & Pattern (Pattern is OPTIONAL) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
              Topic <span className="text-status-danger">*</span>
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-2 text-xs text-text-primary focus:border-accent outline-none font-medium"
            >
              {PREDEFINED_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
              <option value="Other">+ Custom Topic...</option>
            </select>
            {topic === 'Other' && (
              <input
                type="text"
                placeholder="Enter topic name..."
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                className="mt-2 w-full bg-bg-input border border-border-default rounded-md px-3 py-1.5 text-xs text-text-primary focus:border-accent outline-none"
              />
            )}
            {errors.topic && (
              <p className="text-[11px] text-status-danger mt-1">{errors.topic}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1 flex items-center justify-between">
              <span>Pattern / Technique</span>
              <span className="text-[10px] text-text-muted font-normal lowercase">
                (optional)
              </span>
            </label>
            <input
              type="text"
              placeholder="e.g. Dutch National Flag, Two Pointers, Monotonic Stack"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-2 text-xs text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none font-mono"
            />
          </div>
        </div>

        {/* Difficulty & Date Solved */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">
              Difficulty
            </label>
            <div className="flex items-center gap-2">
              {['Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`flex-1 py-1.5 px-3 rounded text-xs font-semibold border transition-all ${
                    difficulty === diff
                      ? diff === 'Easy'
                        ? 'bg-status-success-dim text-status-success border-status-success'
                        : diff === 'Medium'
                        ? 'bg-status-warning-dim text-status-warning border-status-warning'
                        : 'bg-status-danger-dim text-status-danger border-status-danger'
                      : 'bg-bg-input text-text-muted border-border-default hover:text-text-primary'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
              Date Solved <span className="text-status-danger">*</span>
            </label>
            <input
              type="date"
              value={dateSolved}
              onChange={(e) => setDateSolved(e.target.value)}
              className="w-full bg-bg-input border border-border-default rounded-md px-3 py-1.5 text-xs text-text-primary focus:border-accent outline-none font-mono"
            />
            {errors.dateSolved && (
              <p className="text-[11px] text-status-danger mt-1">{errors.dateSolved}</p>
            )}
          </div>
        </div>

        {/* Approach Notes */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
            Approach & Key Observations (In your own words)
          </label>
          <textarea
            rows={3}
            placeholder="What was the tricky edge case? What intuition would you forget in 7 days?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-bg-input border border-border-default rounded-md p-2.5 text-xs text-text-primary focus:border-accent focus:ring-1 focus:ring-accent outline-none font-mono resize-y"
          />
        </div>

        {/* Confidence Rating */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">
            Initial Confidence Rating
          </label>
          <div className="flex items-center gap-3">
            <ConfidenceStars value={confidence} onChange={setConfidence} size={18} />
            <span className="font-mono text-xs font-bold text-text-heading">
              {confidence} / 5
            </span>
          </div>
        </div>

        {/* Live Revision Schedule Preview Box */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-3 text-xs space-y-1 select-none">
          <p className="font-semibold text-accent flex items-center gap-1.5">
            Auto-Scheduled Retention Timeline
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px] text-text-secondary">
            <div>
              <span className="text-text-muted block text-[10px]">Round 1 (+{gaps.rev1}d)</span>
              <span className="text-text-primary font-bold">{formatDate(estimatedRev1Due)}</span>
            </div>
            <div>
              <span className="text-text-muted block text-[10px]">Round 2 (+{gaps.rev2}d)</span>
              <span className="text-text-muted">Auto on Rev 1</span>
            </div>
            <div>
              <span className="text-text-muted block text-[10px]">Round 3 (+{gaps.rev3}d)</span>
              <span className="text-text-muted">Auto on Rev 2</span>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className={`flex items-center ${initialData ? 'justify-between' : 'justify-end'} gap-2.5 pt-3 border-t border-border-subtle`}>
          {initialData ? (
            <Button
              variant="danger"
              size="md"
              type="button"
              icon={Trash2}
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Problem
            </Button>
          ) : null}

          <div className="flex items-center gap-2.5">
            <Button variant="secondary" size="md" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit">
              {initialData ? 'Save Changes' : 'Log Problem'}
            </Button>
          </div>
        </div>
      </form>

      {/* Delete Confirmation Modal for Existing Problem */}
      {initialData && (
        <DeleteConfirmModal
          isOpen={showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(false)}
          itemName={initialData.question}
          onConfirm={() => {
            deleteQuestion(initialData.id);
            setShowDeleteConfirm(false);
            onClose();
          }}
        />
      )}
    </Modal>
  );
};
