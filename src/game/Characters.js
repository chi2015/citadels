import {
  Assassin, Thief, Magician, King, Bishop, Merchant, Architect, Warlord,
  Witch, TaxCollector, Wizard, Emperor, Abbot, Alchemist, Navigator, Diplomat,
  Queen, Artist
} from './Character.js';

// Keys in the `extended` list for the optional rank-9 character. Both are
// rank 9, so a game has at most one of them (Queen wins if both are listed).
export const EXT_QUEEN = 9;
export const EXT_ARTIST = 10;

export class Characters {
  constructor(config = {}) {
    this.extended = config.extended || [];
    this.content = [];
    const c = this.content;
    c.push(this._inExtended(1) ? new Witch() : new Assassin());
    c.push(this._inExtended(2) ? new TaxCollector() : new Thief());
    c.push(this._inExtended(3) ? new Wizard() : new Magician());
    c.push(this._inExtended(4) ? new Emperor() : new King());
    c.push(this._inExtended(5) ? new Abbot() : new Bishop());
    c.push(this._inExtended(6) ? new Alchemist() : new Merchant());
    c.push(this._inExtended(7) ? new Navigator() : new Architect());
    c.push(this._inExtended(8) ? new Diplomat() : new Warlord());
    if (this._inExtended(EXT_QUEEN)) c.push(new Queen());
    else if (this._inExtended(EXT_ARTIST)) c.push(new Artist());
  }

  // Highest rank in play: the last character called each round.
  get lastNumber() {
    return this.content.reduce((m, ch) => Math.max(m, ch.number), 0);
  }

  // With 9 characters, 2 are set aside each round (1 face up, 1 face down).
  get hasNinth() { return this.lastNumber >= 9; }

  _inExtended(number) {
    return this.extended.includes(number);
  }
}
