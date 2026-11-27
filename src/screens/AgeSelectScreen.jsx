import React from 'react';
import { BackIcon } from '../components/shared';

export function AgeSelectScreen({ onSelect, onBack }) {
  const [pressed, setPressed] = React.useState(null);

  function handleSelect(value) {
    setPressed(value);
    setTimeout(() => onSelect(value), 150);
  }

  const options = [
    { value: 'adult', emoji: '🎯', title: 'Yetişkin', desc: '18+ yaş',          bar: 'var(--emo-red)' },
    { value: 'mixed', emoji: '🎭', title: 'Karma',    desc: 'Kişiye özel mod',  bar: 'var(--emo-orange)' },
    { value: 'youth', emoji: '⭐', title: 'Genç',     desc: '13-17 yaş',        bar: 'var(--emo-navy)' },
    { value: 'child', emoji: '🧸', title: 'Çocuk',    desc: '7-12 yaş',         bar: 'var(--emo-green)' },
  ];

  return (
    <div className="dd-screen">
      {/* Üst bar + adım göstergesi */}
      <div className="dd-topbar">
        <button className="dd-icon-btn" onClick={onBack} aria-label="Geri"><BackIcon /></button>
        <div className="dd-dots" aria-label="Adım 2/2">
          <span className="dd-dot" />
          <span className="dd-dot is-active" />
        </div>
        <div style={{ width:44 }} />
      </div>

      <div className="dd-center enter" style={{ flex:1, minHeight:0, overflowY:'auto', padding:'var(--sp-4) var(--sp-4) calc(var(--safe-b) + var(--sp-6))', gap:'var(--sp-6)' }}>
        <div className="dd-heading-block">
          <div className="dd-eyebrow">KİM OYNUYOR?</div>
          <div className="dd-title">Yaş Grubu</div>
        </div>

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
