import test from 'node:test';import assert from 'node:assert/strict';import {simulate,availableAt} from './dist/model.js';
test('seed reproduces a sequence and preserves single-step prefixes',()=>{assert.deepEqual(simulate(.65,42,100),simulate(.65,42,100));assert.deepEqual(simulate(.65,42,1),simulate(.65,42,100).slice(0,1));assert.notDeepEqual(simulate(.65,43,100),simulate(.65,42,100));});
test('probability endpoints and sampling frequency',()=>{assert.equal(simulate(0,42,100).filter(Boolean).length,0);assert.equal(simulate(1,42,100).filter(Boolean).length,100);assert.ok(Math.abs(simulate(.65,42,100000).filter(Boolean).length/100000-.65)<.01);});
test('future statistics remain unavailable before their observation time',()=>{assert.equal(availableAt(2,0),false);assert.equal(availableAt(1,0),false);assert.equal(availableAt(1,1),true);assert.equal(availableAt(0,0),true);});
import {logLoss} from './dist/model.js';
test('log loss rewards assigned probability and penalizes confident errors',()=>{assert.equal(logLoss(.5,true),Math.log(2));assert.ok(logLoss(.9,false)>logLoss(.6,false));assert.ok(logLoss(.9,true)<logLoss(.6,true));assert.equal(logLoss(.25,false),logLoss(.75,true));});
