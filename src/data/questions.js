// Question bank grouped by knowledge-area key.
// Format per question: [question, [correct, ...distractors], explanation]
// The correct answer is always written first; options are shuffled when shown.
import * as part1 from './questions-1.js';
import * as part2 from './questions-2.js';
import * as part3 from './questions-3.js';

export const QRAW = { ...part1, ...part2, ...part3 };
