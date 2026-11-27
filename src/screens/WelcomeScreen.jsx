import React from 'react';
import { IS_IOS, PLAYER_ANIMALS } from '../data/players';
import { STRINGS } from '../data/strings';
import { BackIcon, CloseIcon, teamColor } from '../components/shared';
import { THEMES, loadTheme, applyTheme, nextTheme } from '../data/themes';
import { EmotionListOverlay } from './EmotionListOverlay';

function SwipeableSessionCard({ session, index, onContinue, onDelete, formatDate }) {
  const cardRef = React.useRef(null);
  const startX = React.useRef(null);
  const currentOffset = React.useRef(0);
  const isOpen = React.useRef(false);
  const DELETE_WIDTH = 72;

  const totalRounds = session.players.reduce((sum, p) => sum + (p.told || 0), 0);

  // Grup oyununu takım olarak göster (üye isimleriyle)
  const isGroup = session.players.some(p => p.groupIdx != null);
  let groupArr = [];
  if (isGroup) {
    const gmap = {};
    session.players.forEach(p => {
      if (p.groupIdx == null) return;
      if (!gmap[p.groupIdx]) gmap[p.groupIdx] = { idx: p.groupIdx, name: p.groupName || ('Takım ' + (p.groupIdx + 1)), members: [] };
      gmap[p.groupIdx].members.push(p.name);
    });
    groupArr = Object.values(gmap).sort((a, b) => a.idx - b.idx);
  }

  function setTransform(x, animate) {
    if (!cardRef.current) return;
    cardRef.current.style.transition = animate ? 'transform 0.25s cubic-bezier(0.2,0.8,0.2,1)' : 'none';
    cardRef.current.style.transform = `translateX(${x}px)`;
    currentOffset.current = x;
  }

  function handleTouchStart(e) {
    startX.current = e.touches[0].clientX;
  }

  function handleTouchMove(e) {
    if (startX.current === null) return;
    const dx = e.touches[0].clientX - startX.current;
    const base = isOpen.current ? -DELETE_WIDTH : 0;
    const next = Math.min(0, Math.max(-DELETE_WIDTH, base + dx));
    setTransform(next, false);
  }

  function handleTouchEnd() {
    startX.current = null;
    if (currentOffset.current < -DELETE_WIDTH / 2) {
      setTransform(-DELETE_WIDTH, true);
      isOpen.current = true;
    } else {
      setTransform(0, true);
      isOpen.current = false;
    }
  }

  function handleClick() {
    if (isOpen.current) {
      setTransform(0, true);
      isOpen.current = false;
    } else {
      onContinue(session);
    }
  }

  return (
    <div style={{ position:'relative', borderRadius:'var(--r-ctl)', overflow:'hidden', flexShrink:0 }}>
      {/* Silme alanı */}
      <div style={{
        position:'absolute', right:0, top:0, bottom:0, width:DELETE_WIDTH,
        background:'var(--danger)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <button
          onClick={() => onDelete(session.id)}
          aria-label="Sil"
          style={{ width:DELETE_WIDTH, height:'100%', display:'flex', alignItems:'center', justifyContent:'center' }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M8 5V3h4v2M6 5l1 12h6l1-12" stroke="var(--on-danger)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Kaydırılabilir satır */}
      <div
        ref={cardRef}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="dd-row"
        style={{ cursor:'pointer', position:'relative', zIndex:1, minHeight:64, alignItems:'flex-start', padding:'var(--sp-3) var(--sp-4)' }}
      >
        <div className="dd-row__main">
          <div className="dd-row__name">{session.name}</div>
          {isGroup ? (
            <div style={{ display:'flex', flexDirection:'column', gap:4, marginTop:6 }}>
              {groupArr.map(g => (
                <div key={g.idx} style={{ display:'flex', alignItems:'center', gap:6, minWidth:0, fontSize:'var(--fs-xs)' }}>
                  <span className="dd-swatch" style={{ background: teamColor(g.idx), width:8, height:8 }} />
                  <span style={{ fontWeight:800, flexShrink:0, maxWidth:120, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{g.name}</span>
                  <span style={{ flex:1, minWidth:0, color:'var(--ink-2)', fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{g.members.join(', ')}</span>
                </div>
              ))}
              {totalRounds > 0 && <span className="dd-row__meta">{totalRounds} tur</span>}
            </div>
          ) : (
            <div className="dd-row__meta" style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
              <span style={{ fontSize:15, letterSpacing:2 }}>
                {session.players.slice(0, 5).map((_, i) => PLAYER_ANIMALS[i % PLAYER_ANIMALS.length]).join('')}
              </span>
              {session.players.length > 5 && <span>+{session.players.length - 5}</span>}
              {totalRounds > 0 && <span>· {totalRounds} tur</span>}
            </div>
          )}
        </div>
        <span style={{ color:'var(--ink-3)', fontWeight:900, alignSelf:'center' }}>›</span>
      </div>
    </div>
  );
}

function SessionsArchive({ sessions, onContinue, onDelete, onClose, initialTab }) {
  const [activeTab, setActiveTab] = React.useState(initialTab || 'group');

  function formatDate(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    return d.toLocaleDateString('tr-TR', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' });
  }

  const groupCount = sessions.filter(s => (s.gameMode || 'group') === 'group').length;
  const soloCount  = sessions.filter(s => (s.gameMode || 'group') === 'solo').length;
  const filtered   = sessions.filter(s => (s.gameMode || 'group') === activeTab);

  const tabs = [
    { value: 'group', label: STRINGS.settings.modGroup, count: groupCount },
    { value: 'solo',  label: STRINGS.settings.modSolo,  count: soloCount  },
  ];

  return (
    <div className="dd-overlay">

      {/* Başlık */}
      <div style={{ padding:'var(--sp-2) var(--sp-4) var(--sp-3) var(--sp-2)', flexShrink:0, display:'flex', alignItems:'center', gap:'var(--sp-2)' }}>
        <button className="dd-icon-btn" onClick={onClose} aria-label="Geri"><BackIcon /></button>
        <div>
          <div className="dd-eyebrow">{STRINGS.welcome.archiveLabel}</div>
          <div className="dd-h2">{STRINGS.welcome.archiveTitle}</div>
        </div>
      </div>

      {/* Sekmeler */}
      <div style={{ padding:'0 var(--sp-4) var(--sp-3)', flexShrink:0 }}>
        <div className="dd-seg dd-narrow">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={'dd-seg__opt' + (activeTab === tab.value ? ' is-active' : '')}
            >
              {tab.label}{tab.count > 0 && <span style={{ color:'var(--ink-3)', marginLeft:6 }}>{tab.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Liste */}
      <div className="dd-body" style={{ paddingTop:'var(--sp-1)', paddingBottom:'calc(var(--safe-b) + var(--sp-6))' }}>
        <div className="dd-narrow dd-stack" style={{ minHeight:'100%' }}>
          {filtered.length === 0 ? (
            <div className="dd-center" style={{ flex:1, gap:'var(--sp-2)', paddingTop:60, textAlign:'center' }}>
              <div style={{ fontSize:40, opacity:0.6 }}>📂</div>
              <div style={{ fontSize:'var(--fs-md)', fontWeight:800, color:'var(--ink-2)' }}>{STRINGS.welcome.archiveEmpty}</div>
              <div className="dd-muted">{STRINGS.welcome.archiveEmptySub}</div>
            </div>
          ) : filtered.map((s, i) => (
            <SwipeableSessionCard
              key={s.id}
              session={s}
              index={i}
              onContinue={onContinue}
              onDelete={onDelete}
              formatDate={formatDate}
            />
          ))}
          {filtered.length > 0 && (
            <div className="dd-muted" style={{ textAlign:'center', marginTop:'var(--sp-2)', fontSize:'var(--fs-xs)' }}>
              {STRINGS.welcome.archiveSwipeHint}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Ayarlar paneli yardımcıları ─── */

function SegControl({ options, value, onChange }) {
  return (
    <div className="dd-seg">
      {options.map(o => (
        <button
          key={String(o.value)}
          onClick={() => onChange(o.value)}
          className={'dd-seg__opt' + (value === o.value ? ' is-active' : '')}
        >{o.label}</button>
      ))}
    </div>
  );
}

function SettingsToggle({ value, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={!!value}
      aria-label={label}
      onClick={() => onChange(!value)}
      className={'dd-switch' + (value ? ' is-on' : '')}
    />
  );
}

function SettingsPanel({ settings, onChange, onClose }) {
  const S = STRINGS.settings;

  function Row({ label, children }) {
    return (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'var(--sp-3)', minHeight:52 }}>
        <span style={{ fontWeight:800, fontSize:'var(--fs-md)' }}>{label}</span>
        {children}
      </div>
    );
  }

  return (
    <div className="dd-backdrop" onClick={onClose}>
      <div className="dd-sheet" onClick={e => e.stopPropagation()}>
        {/* Başlık */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'var(--sp-2)', marginRight:-12 }}>
          <span className="dd-h2" style={{ fontSize:'var(--fs-lg)' }}>{S.title}</span>
          <button className="dd-icon-btn" onClick={onClose} aria-label="Kapat"><CloseIcon /></button>
        </div>

        <Row label={S.soundLabel}>
          <SettingsToggle label={S.soundLabel} value={settings.sound} onChange={v => onChange({ sound: v })} />
        </Row>
        <Row label={S.vibLabel}>
          <SettingsToggle label={S.vibLabel} value={settings.vibration} onChange={v => onChange({ vibration: v })} />
        </Row>

        <div style={{ height:1, background:'var(--line)', margin:'var(--sp-3) 0 var(--sp-4)' }} />

        <div className="dd-eyebrow" style={{ marginBottom:'var(--sp-2)' }}>{S.timerLabel}</div>
        <SegControl
          options={[
            { value: 60,  label: '60 sn'  },
            { value: 90,  label: '90 sn'  },
            { value: 120, label: '120 sn' },
          ]}
          value={settings.timerDuration}
          onChange={v => onChange({ timerDuration: v })}
        />
      </div>
    </div>
  );
}

var SPECTRUM = ['red', 'orange', 'yellow', 'green', 'blue', 'navy', 'purple'];

export function WelcomeScreen({ onStart, sessions, onContinueSession, onDeleteSession, settings, onSettingsChange, initialShowArchive, initialArchiveTab }) {
  const [showArchive, setShowArchive] = React.useState(!!initialShowArchive);
  const [showList, setShowList] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);
  const [theme, setTheme] = React.useState(loadTheme);

  const W = STRINGS.welcome;
  const sessionCount = sessions ? sessions.length : 0;
  const hasSessions = sessionCount > 0;
  const steps = W.steps.map((label, i) => (i === 0 && IS_IOS ? W.stepRotate : label));

  function cycleTheme() {
    const t = nextTheme(theme);
    applyTheme(t);
    setTheme(t);
  }

  return (
    <div className="dd-screen">

      {/* Üst bar — yalnızca metin */}
      <div className="dd-topbar" style={{ padding:'var(--sp-2) var(--sp-2) 0' }}>
        <button className="dd-btn-text dd-btn-text--sm" onClick={() => setShowArchive(true)}>
          {W.archiveBtn}
          {hasSessions && <span className="dd-count">{sessionCount}</span>}
        </button>
        <button className="dd-btn-text dd-btn-text--sm" onClick={() => setShowSettings(true)}>
          {W.settingsBtn}
        </button>
      </div>

      {/* Orta: tipografik başlık + 3 adım */}
      <div className="dd-center enter" style={{ flex:1, minHeight:0, overflowY:'auto', gap:'var(--sp-6)', padding:'var(--sp-4) var(--sp-5)' }}>

        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'var(--sp-4)', textAlign:'center' }}>
          <h1 className="dd-hero">
            <span>{W.titleLine1}</span>
            <span className="dd-hero__accent">{W.titleLine2}</span>
          </h1>
          <div className="dd-spectrum" aria-hidden="true">
            {SPECTRUM.map(k => <span key={k} style={{ background:`var(--emo-${k})` }} />)}
          </div>
          <p className="dd-sub" style={{ fontWeight:700 }}>{W.tagline}</p>
        </div>

        {/* 3 adım — numara + kelime */}
        <ol className="dd-steps">
          {steps.map((label, i) => (
            <li key={i} className="dd-steps__item">
              <span className="dd-steps__num">{i + 1}</span>
              <span className="dd-steps__label">{label}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Tek birincil eylem */}
      <div className="dd-footer">
        <button className="dd-btn" onClick={onStart}>
          {hasSessions ? W.newGame : W.continueGame}
        </button>
        <div className="dd-footer__links">
          <button className="dd-btn-text dd-btn-text--sm" onClick={() => setShowList(true)}>{W.emotionListBtn}</button>
          <span className="dd-footer__sep" aria-hidden="true" />
          <button
            className="dd-btn-text dd-btn-text--sm"
            onClick={cycleTheme}
            aria-label={`${W.themeLabel} ${theme.name} (${THEMES.indexOf(theme) + 1}/${THEMES.length})`}
            style={{ gap:4 }}
          >
            <span>{W.themeLabel}</span><span style={{ color:'var(--accent)' }}>{theme.name}</span>
          </button>
        </div>
      </div>

      {showArchive && (
        <SessionsArchive
          sessions={sessions || []}
          onContinue={(s) => { setShowArchive(false); onContinueSession(s); }}
          onDelete={onDeleteSession}
          onClose={() => setShowArchive(false)}
          initialTab={initialArchiveTab}
        />
      )}

      {showSettings && settings && (
        <SettingsPanel
          settings={settings}
          onChange={onSettingsChange}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showList && (
        <EmotionListOverlay onClose={() => setShowList(false)} />
      )}
    </div>
  );
}
