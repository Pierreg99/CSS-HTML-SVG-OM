import test from 'node:test';import assert from 'node:assert/strict';
import {defaultSite,validateSite,exportSite} from '../packages/cryo-html-components/site.mjs';
import {defaultProject} from '../packages/cryo-html-components/project.mjs';
import {defaultTimeline} from '../packages/cryo-motion/timeline.mjs';
import {sampleTracks} from '../packages/cryo-motion/tracks.mjs';
test('site export creates linked standalone pages',()=>{const s=defaultSite();s.pages.push({slug:'about',project:defaultProject()});const files=exportSite(s);assert.deepEqual(Object.keys(files),['index.html','about.html']);assert.match(files['index.html'],/href="about.html"/);assert.match(files['about.html'],/href="index.html"/);});
test('site rejects traversal and duplicate slugs',()=>{const s=defaultSite();s.pages.push({slug:'../x',project:defaultProject()});assert.throws(()=>validateSite(s));s.pages[1].slug='home';assert.throws(()=>validateSite(s));});
test('tracks sample independent offsets',()=>{const timeline=defaultTimeline();const r=sampleTracks([{id:'first',offset:0,timeline},{id:'second',offset:600,timeline}],600);assert.equal(r[0].x,10);assert.equal(r[1].x,0);});
