// Local simulation only. No external network or booking integration.
export class Session {
  constructor(seats) { this.seats = new Set(seats); this.state = 'ready'; this.selected = null; }
  select(id) {
    if (this.state !== 'ready' || !this.seats.has(id)) return false;
    this.selected = id; this.state = 'selected'; return true;
  }
  update(seats) {
    this.seats = new Set(seats);
    if (this.state === 'selected' && !this.seats.has(this.selected)) this.reset();
  }
  confirm() {
    if (this.state !== 'selected' || !this.seats.has(this.selected)) return false;
    this.seats.delete(this.selected); this.state = 'confirmed'; return true;
  }
  reset() { this.selected = null; this.state = 'ready'; }
}
export function normalizeInventory(records) {
  if (!Array.isArray(records)) throw new TypeError('Expected inventory array');
  return [...new Set(records.filter(r => r && r.available === true && typeof r.id === 'string').map(r => r.id))];
}
