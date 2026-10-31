import Papa from 'papaparse';
import dayjs from 'dayjs';
import { detectPlatform, DEFAULT_PLATFORM } from './platforms';

/**
 * Downloads a string or blob as a local file
 */
export const downloadFile = (content, filename, mimeType = 'text/csv;charset=utf-8;') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Exports all questions as a clean CSV format
 */
export const exportQuestionsToCsv = (questions) => {
  const rows = questions.map((q, idx) => ({
    '#': idx + 1,
    Question: q.question,
    Platform: q.platform || detectPlatform(q.link).name || DEFAULT_PLATFORM,
    Link: q.link || '',
    Topic: q.topic || '',
    Pattern: q.pattern || '',
    Difficulty: q.difficulty || 'Easy',
    'Date Solved': q.dateSolved || '',
    'Notes': q.notes || '',
    'Confidence (1-5)': q.confidence || 3,
    'Rev 1 Due': q.rev1Due || '',
    'Rev 1 Done': q.rev1Done || '',
    'Rev 2 Due': q.rev2Due || '',
    'Rev 2 Done': q.rev2Done || '',
    'Rev 3 Due': q.rev3Due || '',
    'Rev 3 Done': q.rev3Done || '',
    Status: q.status || ''
  }));

  const csv = Papa.unparse(rows);
  const dateStr = dayjs().format('YYYY-MM-DD');
  downloadFile(csv, `dsa_tracker_export_${dateStr}.csv`);
};

/**
 * Exports only questions due today
 */
export const exportDueQuestionsToCsv = (questions) => {
  const dueOnly = questions.filter((q) => q.status.includes('Due'));
  const rows = dueOnly.map((q, idx) => ({
    '#': idx + 1,
    Question: q.question,
    Platform: q.platform || detectPlatform(q.link).name || DEFAULT_PLATFORM,
    Link: q.link || '',
    Topic: q.topic || '',
    Pattern: q.pattern || '',
    Difficulty: q.difficulty || 'Easy',
    Status: q.status || '',
    'Due Date': q.activeDueDate || '',
    'Confidence': q.confidence || 3,
    'Notes': q.notes || ''
  }));

  const csv = Papa.unparse(rows);
  const dateStr = dayjs().format('YYYY-MM-DD');
  downloadFile(csv, `dsa_revisions_due_${dateStr}.csv`);
};

/**
 * Exports raw database JSON for full restore
 */
export const exportDatabaseToJson = (data) => {
  const json = JSON.stringify(data, null, 2);
  const dateStr = dayjs().format('YYYY-MM-DD');
  downloadFile(json, `dsa_tracker_backup_${dateStr}.json`, 'application/json');
};

/**
 * Parses user-uploaded CSV file into standardized question objects
 */
export const parseQuestionsCsv = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsed = results.data.map((row, idx) => {
            const questionName = row.Question || row.question || row['Problem Name'] || row.Name || '';
            const link = row.Link || row.link || row.URL || '';
            const rawPlatform = row.Platform || row.platform || '';
            const detectedPlat = detectPlatform(link, rawPlatform);
            const topic = row.Topic || row.topic || 'Arrays';
            const pattern = row.Pattern || row.pattern || '';
            const difficulty = row.Difficulty || row.difficulty || 'Medium';
            const dateSolved = row['Date Solved'] || row.dateSolved || dayjs().format('YYYY-MM-DD');
            const notes = row.Notes || row.notes || '';
            const confidence = Number(row['Confidence (1-5)'] || row.Confidence || row.confidence) || 3;

            return {
              id: 'imported-' + Date.now() + '-' + idx,
              question: questionName.trim(),
              platform: detectedPlat.name,
              link: link.trim(),
              topic: topic.trim(),
              pattern: pattern.trim(),
              difficulty: difficulty.trim(),
              dateSolved: dateSolved.trim(),
              notes: notes.trim(),
              confidence,
              rev1Done: row['Rev 1 Done'] || row.rev1Done || null,
              rev2Done: row['Rev 2 Done'] || row.rev2Done || null,
              rev3Done: row['Rev 3 Done'] || row.rev3Done || null
            };
          }).filter((q) => q.question.length > 0);

          resolve(parsed);
        } catch (err) {
          reject(err);
        }
      },
      error: (err) => reject(err)
    });
  });
};
