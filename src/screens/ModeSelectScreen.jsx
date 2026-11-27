import React from 'react';
import { BackIcon } from '../components/shared';

export function ModeSelectScreen({ onSelect, onBack }) {
  const [pressed, setPressed] = React.useState(null);

  function handleSelect(value) {
    setPressed(value);
    setTimeout(() => onSelect(value), 140);
  }

  const options = [
    { value: 'group', emoji: '👥', title: 'Grup',     desc: 'Takımlar birbirine karşı', bar: 'var(--team-0)' },
    { value: 'solo',  emoji: '🧑', title: 'Bireysel', desc: 'Herkes kendine oynar',     bar: 'var(--team-1)' },
  ];

  return (
    <div className="dd-screen">
      {/* Üst bar + adım göstergesi */}
      <div className="dd-topbar">
        <button className="dd-icon-btn" onClick={onBack} aria-label="Geri"><BackIcon /></button>
        <div className="dd-dots" aria-label="Adım 1/2">
          <span className="dd-dot is-active" />
          <span className="dd-dot" />
        </div>
        <div style={{ width:44 }} />
      </div>

      <div className="dd-center enter" style={{ flex:1, minHeight:0, padding:'var(--sp-4) var(--sp-4) calc(var(--safe-b) + var(--sp-6))', gap:'var(--sp-6)' }}>
        <div className="dd-heading-block">
          <div className="dd-eyebrow">NASIL OYNUYORSUNUZ?</div>
          <div className="dd-title">Oyun Modu</div>
        </div>

        {/* İki dik kart */}
        <div style={{ display:'flex', gap:'var(--sp-3)', width:'100%', maxWidth:360 }}>
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={'dd-tile' + (pressed === opt.value ? ' is-pressed' : '')}
              style={{ flex:1, minWidth:0, aspectRatio:'var(--card-ratio)', maxHeight:'calc(100dvh - 300px)' }}
            >
              <span className="dd-tile__icon" style={{ fontSize:48 }}>{opt.emoji}</span>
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
