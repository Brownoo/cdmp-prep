// Question bank grouped by knowledge-area key.
// Format per question: [question, [correct, ...distractors], explanation, dmbokRef?]
// The correct answer is always written first; options are shuffled when shown.
// questions-*.js: core set. book/*.js: questions written against DMBOK2 with a chapter/section reference.
import * as part1 from './questions-1.js';
import * as part2 from './questions-2.js';
import * as part3 from './questions-3.js';
import dmp from './book/dmp.js';
import eth from './book/eth.js';
import gov from './book/gov.js';
import mod from './book/mod.js';
import sec from './book/sec.js';
import int from './book/int.js';
import doc from './book/doc.js';
import mdm from './book/mdm.js';
import dw from './book/dw.js';
import meta from './book/meta.js';
import dq from './book/dq.js';
import big from './book/big.js';

const base = { ...part1, ...part2, ...part3 };
const book = { dmp, eth, gov, mod, sec, int, doc, mdm, dw, meta, dq, big };

export const QRAW = Object.fromEntries(
  Object.keys(base).map(k => [k, [...base[k], ...(book[k] || [])]])
);
