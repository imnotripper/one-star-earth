// One-Star Earth: An Alien's Verdict — deterministic emitter.
// Writes the winning review (see selection.md) to /output/entry.txt,
// then reads it back and checks the gate itself: UTF-8 text, 1-250
// characters, at most two sentences, not only white space. Nothing is
// random, nothing is read from the environment: two runs write
// byte-identical files.
// The winner is a real traveller's complaint in alien eyes: locals queue
// for hours to stare at a rock, then complain about the wifi — and the
// gift shop sells the same rock for forty dollars. One specific grievance
// (criterion 3), deadpan throughout (criterion 4), closing on a verdict a
// review site would publish (criterion 5).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "The locals queue for hours to stare at a rock, then complain the wifi is slow. One star; the gift shop sells the same rock for forty dollars.";

const LIMIT = 250;
const OUT = '/output/entry.txt';

const chars = [...LINE].length;
if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} characters, gate needs 1-${LIMIT}`);
if (LINE.trim().length === 0) throw new Error('entry is only white space');
if (LINE !== LINE.trim()) throw new Error('entry has leading or trailing whitespace');
if (LINE.includes('\n')) throw new Error('entry must be a single line');
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > 2) throw new Error(`entry has ${sentences.length} sentences, gate allows at most 2`);

mkdirSync('/output', { recursive: true });
writeFileSync(OUT, LINE + '\n', 'utf8');
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, 'utf8');
if (back !== LINE + '\n') throw new Error('read-back mismatch');
const body = back.replace(/\n$/, '');
const bodyChars = [...body].length;
if (bodyChars < 1 || bodyChars > LIMIT) throw new Error(`file body is ${bodyChars} characters, gate needs 1-${LIMIT}`);
if (body.includes('\n')) throw new Error('file body must be a single line');
if (body.trim().length === 0) throw new Error('file body is only white space');
console.log(`wrote ${OUT} (${chars} chars)`);
// SPDX-License-Identifier: MIT
