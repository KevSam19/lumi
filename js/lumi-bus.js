export const LumiBus = {
  companion:null,
  hero:null,
  react(state = 'celebrate', ms = 2200){
    const c = this.companion;
    if (!c || !c.visible) return;
    c.lumi.set(state);
    clearTimeout(this._t);
    this._t = setTimeout(() => { if (c.lumi.state === state) c.lumi.set('idle'); }, ms);
  },
  say(text, title = 'Lumi'){
    const c = this.companion;
    if (c && c.visible) { c.lumi.set('explain'); c.lumi.say(text, title); }
    else if (this.hero) { this.hero.set('explain'); this.hero.say(text, title); }
  }
};
