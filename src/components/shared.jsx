import React from 'react';

/* ─── RENK YARDIMCILARI ─────────────────────────────────────────
   Veri (emotions.js) gradyan taşır; arayüz düz token renklerini kullanır. */
export function emoColor(group) { return group ? `var(--emo-${group.key})` : 'var(--ink)'; }
export function emoInk(group)   { return group ? `var(--emo-${group.key}-ink)` : 'var(--ink)'; }
export function onEmo(group)    { return group && group.text !== 'white' ? group.text : '#fff'; }
export function teamColor(idx)  { return `var(--team-${(idx || 0) % 4})`; }

/* ─── RAINBOW RINGS (duygu havuzu ikonu) ────────────────────── */
export function RainbowRings({ size = 10 }) {
  const keys = ['red', 'orange', 'yellow', 'green', 'blue', 'navy', 'purple'];
  const s = size * 0.16;
  return (
    <span style={{
      display:'inline-block', width:size * 0.4, height:size * 0.4, borderRadius:'50%',
      background:'var(--emo-red)', flexShrink:0,
      boxShadow: keys.slice(1).map((k, i) => `0 0 0 ${s * (i + 1)}px var(--emo-${k})`).join(','),
    }}/>
  );
}

/* ─── İKONLAR ───────────────────────────────────────────────── */
export function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M8.5 4L2.5 10l6 6M2.5 10h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
export function ScoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1" y="8" width="3" height="7" rx="1" fill="currentColor"/>
      <rect x="6.5" y="4" width="3" height="11" rx="1" fill="currentColor"/>
      <rect x="12" y="1" width="3" height="14" rx="1" fill="currentColor"/>
    </svg>
  );
}
export function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M9 1.5V3M9 15v1.5M1.5 9H3M15 9h1.5M3.7 3.7l1.06 1.06M13.24 13.24l1.06 1.06M3.7 14.3l1.06-1.06M13.24 4.76l1.06-1.06" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}
export function ArchiveIcon() {
  return (
    <svg width="18" height="16" viewBox="0 0 16 14" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="16" height="2.2" rx="1.1" fill="currentColor"/>
      <rect x="0" y="5.6" width="11" height="2.2" rx="1.1" fill="currentColor"/>
      <rect x="0" y="11.2" width="7" height="2.2" rx="1.1" fill="currentColor"/>
    </svg>
  );
}
export function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

/* ─── ↻ DEĞİŞTİR BUTONU ─────────────────────────────────────── */
export function IconChangeBtn({ onClick, onMouseDown, onTouchStart, style, label }) {
  return (
    <button
      className="dd-round-btn"
      onClick={onClick}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      aria-label={label || 'Değiştir'}
      style={{ background:'transparent', ...style }}
    >↻</button>
  );
}

/* ─── OYUN KARTI ────────────────────────────────────────────────
   İskambil kartı düzeni: köşe indeksleri (aile sembolü + baş harf),
   ortada büyük duygu adı, altında içerik. Düz beyaz yüz, tek gölge. */
export function CardCorner({ group, emotion, br }) {
  const initial = (emotion || '').charAt(0).toLocaleUpperCase('tr-TR');
  return (
    <div className={'dd-card__corner' + (br ? ' dd-card__corner--br' : '')} style={{ color: emoInk(group) }}>
      <span>{initial}</span>
      <span className="dd-card__corner-sym">{group && group.emoji}</span>
    </div>
  );
}

export function PlayingCard({ group, emotion, label, action, children, flipKey, style }) {
  const nameSize = emotion && emotion.length > 12 ? 'clamp(22px,6.4vw,28px)'
    : emotion && emotion.length > 8 ? 'clamp(26px,7.6vw,33px)'
    : undefined;
  return (
    <div key={flipKey} className="dd-card dd-card--flip" style={style}>
      <CardCorner group={group} emotion={emotion} />
      <CardCorner group={group} emotion={emotion} br />
      {action && <div className="dd-card__action">{action}</div>}
      <div className="dd-card__head">
        {group && group.family && <div className="dd-card__family">{group.family}</div>}
        <div className="dd-card__name" style={{ color: emoInk(group), fontSize: nameSize }}>{emotion}</div>
        <div className="dd-card__rule" style={{ background: emoColor(group) }} />
      </div>
      <div className="dd-card__body">
        {label && <div className="dd-eyebrow dd-card__label">{label}</div>}
        {children}
      </div>
    </div>
  );
}

export function CardBack({ onClick, children, style }) {
  return (
    <div className="dd-deck" style={style}>
      <button className="dd-card-back" onClick={onClick} aria-label="Kart çek">
        <span className="dd-card-back__emblem">{children || '🎭'}</span>
      </button>
    </div>
  );
}

export function MiniCard({ group, emotion }) {
  return (
    <div className="dd-mini-card dd-card--flip" style={{ color: emoInk(group) }}>
      <CardCorner group={group} emotion={emotion} />
      <CardCorner group={group} emotion={emotion} br />
      <span>{emotion}</span>
    </div>
  );
}

/* ─── TURN HEADER ───────────────────────────────────────────── */
export function TurnHeader({ playerName, playerAnimal, onScoreOpen, onListOpen, onHome, onSettingsOpen, groupName }) {
  return (
    <div className="dd-topbar">
      <button className="dd-icon-btn" onClick={onHome} aria-label="Geri"><BackIcon /></button>

      {playerName && (
        <div className="dd-topbar__center">
          <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:0 }}>
            <span style={{ fontSize:22, lineHeight:1, flexShrink:0 }}>{playerAnimal}</span>
            <div style={{ minWidth:0, display:'flex', flexDirection:'column' }}>
              {groupName && <span className="dd-eyebrow" style={{ fontSize:10, lineHeight:1.2 }}>{groupName}</span>}
              <span style={{ fontWeight:900, fontSize:'var(--fs-md)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{playerName}</span>
            </div>
          </div>
        </div>
      )}

      <div className="dd-topbar__group">
        <button className="dd-icon-btn" onClick={onScoreOpen} aria-label="Skor"><ScoreIcon /></button>
        {onSettingsOpen && (
          <button className="dd-icon-btn" onClick={onSettingsOpen} aria-label="Ayarlar"><GearIcon /></button>
        )}
        <button className="dd-icon-btn" onClick={onListOpen} aria-label="Duygu Havuzu"><RainbowRings size={10} /></button>
      </div>
    </div>
  );
}
