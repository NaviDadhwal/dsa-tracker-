import React, { useState } from 'react';
import { Upload, FileSpreadsheet, Check, AlertCircle } from 'lucide-react';
import { Modal, Button } from '@/components/common';
import { parseQuestionsCsv } from '@/utils';
import { useTrackerStore } from '@/store';


export const ImportModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [parsedRows, setParsedRows] = useState([]);
  const [mode, setMode] = useState('skip'); // 'skip' | 'overwrite' | 'append'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const importQuestions = useTrackerStore((state) => state.importQuestions);

  const handleFileChange = async (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setError('');
    setLoading(true);

    try {
      const rows = await parseQuestionsCsv(selected);
      if (rows.length === 0) {
        setError('No valid questions found in this CSV file. Ensure it contains a "Question" column header.');
      }
      setParsedRows(rows);
    } catch (err) {
      setError('Failed to parse CSV file: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmImport = () => {
    if (parsedRows.length === 0) return;
    importQuestions(parsedRows, mode);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Import Problems from CSV" maxWidth="max-w-2xl">
      <div className="space-y-4">
        {/* Upload Dropzone */}
        <div className="border-2 border-dashed border-border-default hover:border-accent/50 rounded-lg p-6 text-center transition-colors bg-bg-input">
          <input
            type="file"
            accept=".csv"
            id="csv-file-input"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="csv-file-input" className="cursor-pointer space-y-2 block">
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto text-accent">
              <Upload size={18} />
            </div>
            <p className="text-xs font-semibold text-text-heading">
              {file ? file.name : 'Click to select CSV file from your computer'}
            </p>
            <p className="text-[11px] text-text-muted">
              Standard format: Question, Topic, Pattern, Difficulty, Date Solved, Notes
            </p>
          </label>
        </div>

        {error && (
          <div className="p-3 bg-status-danger-dim border border-status-danger/30 rounded-md text-xs text-status-danger flex items-center gap-2">
            <AlertCircle size={15} />
            {error}
          </div>
        )}

        {/* Parsed Rows Preview */}
        {parsedRows.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-text-heading">
                Preview ({parsedRows.length} questions parsed)
              </span>
              <span className="text-[11px] text-text-muted">
                Showing first {Math.min(5, parsedRows.length)} rows
              </span>
            </div>

            <div className="max-h-40 overflow-y-auto border border-border-subtle rounded-md bg-bg-surface text-xs font-mono">
              <table className="w-full text-left">
                <thead className="bg-bg-elevated text-text-muted text-[10px] uppercase border-b border-border-subtle sticky top-0">
                  <tr>
                    <th className="p-2">Problem</th>
                    <th className="p-2">Topic</th>
                    <th className="p-2">Difficulty</th>
                    <th className="p-2">Date Solved</th>
                  </tr>
                </thead>
                <tbody>
                  {parsedRows.slice(0, 5).map((row, idx) => (
                    <tr key={idx} className="border-b border-border-subtle/50 text-text-secondary">
                      <td className="p-2 font-medium text-text-primary">{row.question}</td>
                      <td className="p-2">{row.topic}</td>
                      <td className="p-2">{row.difficulty}</td>
                      <td className="p-2">{row.dateSolved}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Duplicate strategy */}
            <div className="space-y-1.5 pt-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
                Duplicate Handling Strategy
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'skip', label: 'Skip Duplicates' },
                  { id: 'append', label: 'Keep Both' },
                  { id: 'overwrite', label: 'Overwrite Existing' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`py-1.5 px-3 rounded text-xs font-semibold border transition-all ${
                      mode === item.id
                        ? 'bg-accent/15 text-accent border-accent'
                        : 'bg-bg-input text-text-muted border-border-default hover:text-text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal actions */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-border-subtle">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            disabled={parsedRows.length === 0 || loading}
            onClick={handleConfirmImport}
          >
            Import {parsedRows.length} Questions
          </Button>
        </div>
      </div>
    </Modal>
  );
};
