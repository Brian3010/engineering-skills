#!/usr/bin/env node
// Run from the downloaded project. No external packages or network required.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const skills = ['debug-mentor', 'feature-mentor', 'test-mentor', 'code-review', 'explain-concept'];
const requested = process.argv.slice(2);
const selected = requested.length ? [...new Set(requested)] : skills;
if (selected.some(name => !skills.includes(name))) {
  console.error('Pass any of these skill names, or no arguments to link all five.\n' + skills.join(' '));
  process.exit(1);
}
const parent = path.join(os.homedir(), '.agents', 'skills');
fs.mkdirSync(parent, {recursive: true});
for (const name of selected) {
  const source = path.join(__dirname, name);
  const target = path.join(parent, name);
  try {
    for (const file of ['SKILL.md', 'agents/openai.yaml']) fs.accessSync(path.join(source, file), fs.constants.R_OK);
    if (fs.lstatSync(target, {throwIfNoEntry: false})) {
      let current;
      try { current = fs.realpathSync(target); } catch {}
      if (current === fs.realpathSync(source)) console.log('Already linked ' + name);
      else console.warn('Skipped existing path ' + target);
      continue;
    }
    fs.symlinkSync(source, target, process.platform === 'win32' ? 'junction' : 'dir');
    if (fs.realpathSync(target) !== fs.realpathSync(source)) throw new Error('Could not verify ' + target);
    console.log('Linked ' + name);
  } catch (error) {
    console.error(name + ' — ' + error.message);
    process.exitCode = 1;
  }
}
