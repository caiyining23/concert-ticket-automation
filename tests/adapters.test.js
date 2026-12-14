import test from 'node:test';
import assert from 'node:assert/strict';
import {adapt} from '../lab/adapters.js';
test('melon fixture',()=>assert.deepEqual(adapt('melon',[{seat:'A1',status:'OPEN'},{seat:'A2',status:'CLOSED'}]),['A1']));
test('interpark fixture',()=>assert.deepEqual(adapt('interpark',[{label:'A1',remaining:1},{label:'A2',remaining:0}]),['A1']));
test('yes24 fixture',()=>assert.deepEqual(adapt('yes24',[{number:'A1',bookable:true},{number:'A2',bookable:false}]),['A1']));
test('unknown format rejected',()=>assert.throws(()=>adapt('unknown',[])));
