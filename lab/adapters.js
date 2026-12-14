// Offline fixture adapters; no platform endpoints or browser automation.
import {normalizeInventory} from './session.js';
export const adapters = Object.freeze({
  melon: rows => normalizeInventory(rows.map(r=>({id:r.seat,available:r.status==='OPEN'}))),
  interpark: rows => normalizeInventory(rows.map(r=>({id:r.label,available:r.remaining===1}))),
  yes24: rows => normalizeInventory(rows.map(r=>({id:r.number,available:r.bookable===true})))
});
export function adapt(platform, rows) {
  if (!Object.hasOwn(adapters,platform)) throw new Error('Unknown fixture format');
  if (!Array.isArray(rows)) throw new TypeError('Expected array');
  return adapters[platform](rows.filter(r=>r && typeof r==='object'));
}
