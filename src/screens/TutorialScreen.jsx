import React from 'react';
import { IS_IOS } from '../data/players';
import { STRINGS } from '../data/strings';


/* ─── Tutorial görsel parçaları — düz, sakin yüzeyler ─────────── */
function TBubble({ size, fs, children, style }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:'50%',
      background:'var(--bg-2)', flexShrink:0,
      display:'flex', alignItems:'center', justifyContent:'center', fontSize:fs, lineHeight:1,
      ...style,
    }}>{children}</div>
  );
}

function TArrow() {
  return <span style={{ fontSize:24, color:'var(--ink-3)', fontWeight:900, lineHeight:1 }}>→</span>;
}

// Konuşma grafiği — çizilmiş konuşma baloncuğu
function SpeechGraphic({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 46" fill="none" style={{ display:'block' }}>
      <rect x="4" y="4" width="40" height="28" rx="9" fill="var(--surface)"/>
      <path d="M15 29 L12.5 43 L27 29 Z" fill="var(--surface)"/>
      <line x1="13" y1="14" x2="35" y2="14" stroke="var(--accent)" strokeWidth="3.6" strokeLinecap="round"/>
      <line x1="13" y1="22" x2="29" y2="22" stroke="var(--accent)" strokeWidth="3.6" strokeLinecap="round"/>
    </svg>
  );
}

// Küçük kart simgesi (adım 1)
function TinyCard({ children, rotate }) {
  return (
    <div style={{
      width:48, aspectRatio:'var(--card-ratio)', borderRadius:8,
      background:'var(--surface)', border:'1px solid var(--line)', boxShadow:'var(--shadow)',
      display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, lineHeight:1,
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
    }}>{children}</div>
  );
}

// Her adımın görsel anlatımı (metin yerine ikon/grafik)
function SlideVisual({ index }) {
  // index 0 — karşılama: ikon yok, yalnızca tipografi (başlık aşağıda)
  if (index === 0) return null;

  if (index === 1) {
    return (
      <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-4)' }}>
        <TBubble size={96} fs={46}>📱</TBubble>
        <TArrow />
        <div style={{ display:'flex', gap:'var(--sp-2)' }}>
          <TinyCard rotate={-4}>🎭</TinyCard>
          <TinyCard rotate={4}>🧩</TinyCard>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'var(--sp-4)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-3)' }}>
          <TBubble size={92}><SpeechGraphic size={48} /></TBubble>
          <span style={{ fontSize:24, color:'var(--ink-3)', fontWeight:900, lineHeight:1 }}>+</span>
          <TBubble size={92} fs={44}>🎭</TBubble>
        </div>
        <div style={{ display:'flex', gap:'var(--sp-2)', flexWrap:'wrap', justifyContent:'center' }}>
          {STRINGS.tutorial.slides[index].pills.map(p => (
            <span key={p} className="dd-tag" style={{ minHeight:32, padding:'0 12px', fontSize:'var(--fs-sm)', textTransform:'none', letterSpacing:0 }}>{p}</span>
          ))}
        </div>
      </div>
    );
  }

  // index 3 — tahmin
  return <TBubble size={104} fs={52}>🔍</TBubble>;
}

// Slayt başına ince renk çizgisi (duygu renkleri sırayla)
var SLIDE_BAR = ['var(--emo-red)', 'var(--emo-purple)', 'var(--emo-green)', 'var(--emo-blue)'];

export function TutorialScreen({ onDone }) {
  const [slide, setSlide] = React.useState(0);
  const [animKey, setAnimKey] = React.useState(0);
  const [touchStart, setTouchStart] = React.useState(null);

  const total = STRINGS.tutorial.slides.length;
  const s = STRINGS.tutorial.slides[slide];
  const isLast = slide === total - 1;

  function goTo(idx) {
    if (idx < 0 || idx >= total) return;
    setSlide(idx);
    setAnimKey(k => k + 1);
  }

  function handleTouchStart(e) { setTouchStart(e.touches[0].clientX); }
  function handleTouchEnd(e) {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) goTo(diff > 0 ? slide + 1 : slide - 1);
    setTouchStart(null);
  }

  return (
    <div
      className="dd-screen"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Atla — sessiz metin butonu */}
      <div className="dd-topbar" style={{ justifyContent:'flex-end' }}>
        {!isLast && (
          <button className="dd-btn-text" onClick={onDone}>{STRINGS.tutorial.skip}</button>
        )}
      </div>

      {/* İçerik */}
      <div
        key={animKey}
        className="dd-center enter"
        style={{ flex:1, minHeight:0, overflowY:'auto', padding:'0 var(--sp-5)', gap:'var(--sp-5)' }}
      >
        <SlideVisual index={slide} />

        <div className="dd-heading-block">
          <div className="dd-eyebrow">{s.tag}</div>
          {slide === 0 ? (
            <h1 className="dd-hero">
              <span>{STRINGS.welcome.titleLine1}</span>
              <span className="dd-hero__accent">{STRINGS.welcome.titleLine2}</span>
            </h1>
          ) : (
            <div className="dd-title">{IS_IOS && s.titleIos ? s.titleIos : s.title}</div>
          )}
          {slide === 0 ? (
            <div className="dd-spectrum" aria-hidden="true" style={{ justifyContent:'center', marginTop:'var(--sp-3)' }}>
              {['red', 'orange', 'yellow', 'green', 'blue', 'navy', 'purple'].map(k => <span key={k} style={{ background:`var(--emo-${k})` }} />)}
            </div>
          ) : (
            <div style={{ width:32, height:4, borderRadius:4, background: SLIDE_BAR[slide % SLIDE_BAR.length], margin:'var(--sp-1) auto 0' }} />
          )}
          {s.caption && <div className="dd-sub" style={{ marginTop:'var(--sp-1)' }}>{s.caption}</div>}
        </div>

        {/* Puanlama (son slayt) — sade satırlar */}
        {s.scoring && (
          <div className="dd-stack" style={{ width:'100%', maxWidth:300 }}>
            {s.scoring.map(([icon, label, pts]) => (
              <div key={label} className="dd-row" style={{ minHeight:52 }}>
                <span style={{ fontSize:20, width:28, textAlign:'center' }}>{icon}</span>
                <span className="dd-row__main" style={{ fontWeight:700 }}>{label}</span>
                <span style={{ fontWeight:900, fontSize:'var(--fs-lg)', color:'var(--accent)' }}>{pts}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Alt gezinme */}
      <div className="dd-footer" style={{ gap:'var(--sp-2)' }}>
        <div className="dd-dots">
          {STRINGS.tutorial.slides.map((_, i) => (
            <button key={i} className="dd-dot-hit" onClick={() => goTo(i)} aria-label={`${i + 1}`}>
              <span className={'dd-dot' + (i === slide ? ' is-active' : '')} style={{ display:'block' }} />
            </button>
          ))}
        </div>
        <button className="dd-btn" onClick={() => isLast ? onDone() : goTo(slide + 1)} style={{ maxWidth:340 }}>
          {isLast ? STRINGS.tutorial.play : STRINGS.tutorial.next}
        </button>
      </div>
    </div>
  );
}
