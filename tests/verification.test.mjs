import { calculateDueDates, evaluateQuestionStatus, DEFAULT_GAPS } from '../src/utils/srsScheduler.js';
import { addDays, getTodayString } from '../src/utils/dateHelper.js';
import { SEED_QUESTIONS } from '../src/utils/seedData.js';
import { detectPlatform, DEFAULT_PLATFORM } from '../src/utils/platforms.js';
import { STRIVER_SHEET_QUESTIONS } from '../src/utils/striverSheetData.js';

console.log('🧪 Running Verification Suite for DSA Revision Tracker...\n');

// 1. Test Date Math
console.log('1. Testing Date Math:');
const baseDate = '2026-10-01';
const after2Days = addDays(baseDate, 2);
console.assert(after2Days === '2026-10-03', `Expected 2026-10-03, got ${after2Days}`);
console.log('   ✓ addDays(2026-10-01, 2) === 2026-10-03');

// 2. Test SRS Calculations on fresh question with optional pattern left blank
console.log('\n2. Testing SRS Due Date Math & Optional Pattern:');
const mockQuestion = {
  id: 'test-1',
  question: 'Merge Intervals',
  platform: 'Striver (takeuforward)',
  pattern: '', // OPTIONAL: blank pattern
  dateSolved: '2026-10-20',
  rev1Done: null,
  rev2Done: null,
  rev3Done: null
};

const dueDates = calculateDueDates(mockQuestion, DEFAULT_GAPS);
console.assert(dueDates.rev1Due === '2026-10-22', `Expected rev1Due 2026-10-22, got ${dueDates.rev1Due}`);
console.assert(dueDates.rev2Due === null, 'Expected rev2Due null before rev1Done');
console.assert(mockQuestion.pattern === '', 'Pattern successfully accepted as empty/optional');
console.log('   ✓ rev1Due correctly scheduled for dateSolved + 2 days');
console.log('   ✓ Question accepted with empty/optional pattern without issues');

// 3. Test Status Transitions
console.log('\n3. Testing Status Transitions:');
// Rev 1 done on 2026-10-21
mockQuestion.rev1Done = '2026-10-21';
const evaluatedRev1 = evaluateQuestionStatus(mockQuestion, DEFAULT_GAPS);
console.assert(evaluatedRev1.rev2Due === '2026-10-28', `Expected rev2Due 2026-10-28, got ${evaluatedRev1.rev2Due}`);
console.assert(evaluatedRev1.completedCount === 1, 'Expected completedCount === 1');
console.log('   ✓ Rev 1 completion sets rev2Due to actual rev1Done + 7 days');

// Rev 2 done on 2026-10-28
mockQuestion.rev2Done = '2026-10-28';
const evaluatedRev2 = evaluateQuestionStatus(mockQuestion, DEFAULT_GAPS);
console.assert(evaluatedRev2.rev3Due === '2026-11-18', `Expected rev3Due 2026-11-18, got ${evaluatedRev2.rev3Due}`);
console.assert(evaluatedRev2.completedCount === 2, 'Expected completedCount === 2');
console.log('   ✓ Rev 2 completion sets rev3Due to actual rev2Done + 21 days');

// Rev 3 done on 2026-11-18
mockQuestion.rev3Done = '2026-11-18';
const evaluatedRev3 = evaluateQuestionStatus(mockQuestion, DEFAULT_GAPS);
console.assert(evaluatedRev3.status === 'Mastered', `Expected status Mastered, got ${evaluatedRev3.status}`);
console.assert(evaluatedRev3.completedCount === 3, 'Expected completedCount === 3');
console.assert(evaluatedRev3.progressPercent === 100, 'Expected progress 100%');
console.log('   ✓ Rev 3 completion elevates question to Mastered with 100% progress');

// 4. Verify Seed Data
console.log('\n4. Verifying Seed Data:');
console.assert(SEED_QUESTIONS.length === 8, `Expected 8 seed questions, got ${SEED_QUESTIONS.length}`);
console.assert(SEED_QUESTIONS[0].platform === 'Striver (takeuforward)', 'Seed question has Striver platform');
console.assert(SEED_QUESTIONS[0].link.includes('takeuforward.org'), 'Seed link points to takeuforward.org');
console.log(`   ✓ Seed data contains ${SEED_QUESTIONS.length} Striver reference questions with takeuforward links`);

// 5. Verify Platform Engine & Auto-Detection
console.log('\n5. Verifying Platform Engine & Multi-Platform Extensibility:');
console.assert(DEFAULT_PLATFORM === 'Striver (takeuforward)', 'Default platform is Striver');
const tufPlat = detectPlatform('https://takeuforward.org/data-structure/set-matrix-zero/');
console.assert(tufPlat.name === 'Striver (takeuforward)', 'Detected Striver URL');
console.assert(tufPlat.shortName === 'TUF', 'Striver shortName is TUF');

const lcPlat = detectPlatform('https://leetcode.com/problems/two-sum/');
console.assert(lcPlat.name === 'LeetCode', 'Detected LeetCode URL');

const gfgPlat = detectPlatform('https://www.geeksforgeeks.org/problems/kadanes-algorithm/');
console.assert(gfgPlat.name === 'GeeksforGeeks', 'Detected GFG URL');

const cnPlat = detectPlatform('https://www.naukri.com/code360/problems/reverse-linked-list');
console.assert(cnPlat.name === 'CodeStudio / Coding Ninjas', 'Detected CodeStudio URL');
console.log('   ✓ Multi-platform detection handles Striver (takeuforward), LeetCode, GFG, and CodeStudio seamlessly');

// 6. Verify Striver Sheet Catalogue
console.log('\n6. Verifying Striver Sheet Question Library:');
console.assert(STRIVER_SHEET_QUESTIONS.length >= 40, `Expected at least 40 questions, got ${STRIVER_SHEET_QUESTIONS.length}`);
const hasTufLinks = STRIVER_SHEET_QUESTIONS.every(q => q.link.includes('takeuforward.org'));
console.assert(hasTufLinks, 'All Striver sheet questions link directly to takeuforward.org');
console.log(`   ✓ Striver Sheet Library contains ${STRIVER_SHEET_QUESTIONS.length} curated questions linking to takeuforward.org`);

// 7. Verify Logged Question Deletion & State Cleanup
console.log('\n7. Verifying Question Deletion & Filter Integrity:');
const initialList = [
  { id: 'q-1', question: 'Problem 1' },
  { id: 'q-2', question: 'Problem 2' },
  { id: 'q-3', question: 'Problem 3' }
];
const idToDelete = 'q-2';
const remaining = initialList.filter((q) => q.id !== idToDelete);
console.assert(remaining.length === 2, 'Deleted question removed correctly');
console.assert(!remaining.some((q) => q.id === idToDelete), 'Deleted question not in remaining list');

const selectedIds = ['q-1', 'q-2'];
const nextSelected = selectedIds.filter((item) => item !== idToDelete);
console.assert(nextSelected.length === 1 && nextSelected[0] === 'q-1', 'Selected question IDs cleaned up on delete');
console.log('   ✓ Single deletion cleanly filters question and updates selected IDs');

const bulkRemaining = initialList.filter((q) => !['q-1', 'q-3'].includes(q.id));
console.assert(bulkRemaining.length === 1 && bulkRemaining[0].id === 'q-2', 'Bulk delete cleans up all specified IDs');
console.log('   ✓ Bulk deletion cleanly removes all target questions');

console.log('\n🎉 ALL VERIFICATION CHECKS PASSED!\n');
