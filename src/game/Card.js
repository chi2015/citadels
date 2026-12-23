export class Card {
  constructor(data = {}) {
    this.name = data.name || '';
    this.desc = data.desc || data.name || '';
    this.color = data.color || '';
    this.pic = data.pic || '';
    this.cost = data.cost || 0;
    this.status = data.status || 'in_deck';
    this.player = data.player || null;
    this.isChecked = data.isChecked || false;
    // Set by the Artist. A beautified district's cost (and so its points and
    // the price to destroy / swap it) is 1 higher; `cost` already includes it.
    this.beautified = data.beautified || false;
  }

  get onChoose() { return this.status === 'on_choice'; }
  get onWizard() { return this.status === 'on_wizard'; }
  get inDeck() { return this.status === 'in_deck'; }

  beautify() {
    if (this.beautified) return;
    this.beautified = true;
    this.cost++;
  }

  // A district that leaves the city (destroyed, rescued by the Graveyard)
  // goes back to its printed cost.
  unbeautify() {
    if (!this.beautified) return;
    this.beautified = false;
    this.cost--;
  }

  serialize() {
    return {
      name: this.name,
      desc: this.desc,
      color: this.color,
      pic: this.pic,
      cost: this.cost,
      status: this.status,
      beautified: this.beautified,
      player: this.player ? this.player.name : null
    };
  }
}
