import test from 'node:test';
import assert from 'node:assert/strict';
import {Session,normalizeInventory} from '../lab/session.js';
test('reservation state transitions',()=>{const s=new Session(['A1']);assert.equal(s.select('A1'),true);assert.equal(s.confirm(),true);assert.equal(s.confirm(),false);assert.equal(s.seats.size,0)});
test('inventory loss invalidates selection',()=>{const s=new Session(['A1']);s.select('A1');s.update(['A2']);assert.equal(s.state,'ready');assert.equal(s.confirm(),false);assert.equal(s.select('A2'),true)});
test('unavailable seat rejected',()=>{const s=new Session([]);assert.equal(s.select('A1'),false)});
test('normalization deduplicates and filters',()=>assert.deepEqual(normalizeInventory([{id:'A',available:true},{id:'A',available:true},{id:'B',available:false},null]),['A']));
