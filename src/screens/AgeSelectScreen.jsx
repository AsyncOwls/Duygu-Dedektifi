import React from 'react';
import { STRINGS } from '../data/strings';
import { BackIcon } from '../components/shared';

/* ─── OYUN KURULUMU: mod + yaş grubu tek ekranda ───
   Mod son seçimle hazır gelir (segment); yaş kartına dokununca oyuncu kurulumuna geçilir. */
export function AgeSelectScreen({ gameMode, onSelect, onBack }) {
  const [pressed, setPressed] = React.useState(null);
  const [mode, setMode] = React.useState(gameMode === 'solo' ? 'solo' : 'group');

  function handleSelect(value) {
    setPressed(value);
    setTimeout(() => onSelect(value, mode), 150);
  }

  const modes = [
    { value: 'group', label: STRINGS.settings.modGroup, desc: 'Takımlar birbirine karşı' },
    { value: 'solo',  label: STRINGS.settings.modSolo,  desc: 'Herkes kendine oynar' },
  ];

  const options = [
    { value: 'adult', emoji: '🎯', title: 'Yetişkin', desc: '18+ yaş',          bar: 'var(--emo-red)' },
    { value: 'mixed', emoji: '🎭', title: 'Karma',    desc: 'Yetişkin + genç',  bar: 'var(--emo-orange)' },
    { value: 'youth', emoji: '⭐', title: 'Genç',     desc: '13-17 yaş',        bar: 'var(--emo-navy)' },
    { value: 'child', emoji: '🧸', title: 'Çocuk',    desc: '7-12 yaş',         bar: 'var(--emo-green)' },
  ];

  return (
    <div className="dd-screen">
      <div className="dd-topbar">
        <button className="dd-icon-btn" onClick={onBack} aria-label="Geri"><BackIcon /></button>
      </div>

      <div className="dd-center enter" style={{ flex:1, minHeight:0, overflowY:'auto', padding:'var(--sp-2) var(--sp-4) calc(var(--safe-b) + var(--sp-6))', gap:'var(--sp-5)' }}>
        {/* Mod: Grup / Bireysel */}
        <div style={{ width:'100%', maxWidth:360, display:'flex', flexDirection:'column', gap:'var(--sp-2)', textAlign:'center' }}>
          <div className="dd-seg">
            {modes.map(m => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={'dd-seg__opt' + (mode === m.value ? ' is-active' : '')}
                aria-pressed={mode === m.value}
              >{m.label}</button>
            ))}
          </div>
          <div className="dd-muted">{modes.find(m => m.value === mode).desc}</div>
        </div>

        <div className="dd-title">Yaş Grubu</div>

        {/* 2×2 kart ızgarası */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'var(--sp-3)', width:'100%', maxWidth:360 }}>
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={'dd-tile' + (pressed === opt.value ? ' is-pressed' : '')}
              style={{ minWidth:0, minHeight:148 }}
            >
              <span className="dd-tile__icon">{opt.emoji}</span>
              <span className="dd-tile__bar" style={{ background: opt.bar }} />
              <span className="dd-tile__title">{opt.title}</span>
              <span className="dd-tile__desc">{opt.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
