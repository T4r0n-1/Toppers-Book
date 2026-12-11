import test from 'node:test';
import assert from 'node:assert/strict';
import { tests, validateTest, scoreTest, filterTests, uniqueSubjects, answerIndex } from '../assets/tests-data.js';

test('every MCQ test is valid and has a unique id', () => {
  assert.ok(tests.length > 0);
  assert.equal(new Set(tests.map(t => t.id)).size, tests.length);
  for (const t of tests) assert.deepEqual(validateTest(t), [], t.id);
});

const sample = { id: 'x-1', title: 'X', subject: 'Maths', classLevel: 'Class 10', chapter: 'Y', minutes: 5, added: '2026-12-11',
  questions: [{ q: '1+1', options: ['1', '2', '3', '4'], answer: 'B' }, { q: '2+2', options: ['4', '5', '6', '7'], answer: 'A' }, { q: '3+3', options: ['5', '6', '7', '8'], answer: 'B' }] };

test('validation catches common mistakes', () => {
  assert.deepEqual(validateTest(sample), []);
  assert.ok(validateTest({ ...sample, id: 'Bad Id' }).length);
  assert.ok(validateTest({ ...sample, subject: 'Physics' }).length);
  assert.ok(validateTest({ ...sample, questions: [{ q: 'a', options: ['1', '2', '3'], answer: 'A' }] }).some(p => p.includes('4 options')));
  assert.ok(validateTest({ ...sample, questions: [{ q: 'a', options: ['1', '2', '3', '4'], answer: 'E' }] }).some(p => p.includes('answer')));
  assert.ok(validateTest({ ...sample, questions: [{ q: 'a', options: ['1', '1', '3', '4'], answer: 'A' }] }).some(p => p.includes('repeat')));
});

test('scoring counts correct, wrong and skipped', () => {
  const r = scoreTest(sample, { 0: 1, 1: 3 });
  assert.equal(answerIndex(sample.questions[0]), 1);
  assert.deepEqual([r.correct, r.wrong, r.skipped, r.total, r.percent], [1, 1, 1, 3, 33]);
  assert.deepEqual(r.review.map(x => x.status), ['correct', 'wrong', 'skipped']);
  assert.equal(scoreTest(sample, { 0: 9 }).skipped, 3);
});

test('subject filter', () => {
  const list = [sample, { ...sample, id: 'y', subject: 'Science' }];
  assert.deepEqual(filterTests(list, { subject: 'Science' }).map(t => t.id), ['y']);
  assert.deepEqual(uniqueSubjects(list), ['Maths', 'Science']);
});
