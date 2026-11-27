import React from 'react';
import { PLAYER_ANIMALS } from '../data/players';
import { STRINGS } from '../data/strings';
import { getEmotionCard } from '../data/emotionCards';
import { MiniCard, teamColor, emoInk } from '../components/shared';

export function RoundResult({ players, currentPlayerIdx, emotionData, onConfirm, onRetry }) {
  // Çoklu seçim: birden fazla oyuncu bilebilir.
  const [selectedPlayers, setSelectedPlayers] = React.useState([]);
  // Özel seçim: 'none' (kimse bilmedi) | 'retry' (ikinci şans) | null
  const [special, setSpecial] = React.useState(null);

  const hasPlayers = selectedPlayers.length > 0;
  const hasSelection = special !== null || hasPlayers;

  // Oyuncu seç/kaldır — özel seçim (kimse bilmedi / ikinci şans) varsa iptal edilir.
  function togglePlayer(idx) {
    setSpecial(null);
    setSelectedPlayers(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  }

  // 'none'/'retry' seç — oyuncu seçimlerini ve diğer özel seçimi iptal eder.
  function toggleSpecial(kind) {
    setSelectedPlayers([]);
    setSpecial(prev => prev === kind ? null : kind);
  }

  function handleConfirm() {
    if (special === 'retry') { onRetry(); return; }
    if (special === 'none') { onConfirm('none'); return; }
    if (hasPlayers) onConfirm(selectedPlayers);
  }

  // ── Satır render yardımcıları: tek tip seçilebilir liste satırı ──
  function selectRow({ key, selected, onClick, icon, name, italic, label }) {
    return (
      <button
        key={key}
        className={'dd-row' + (selected ? ' is-selected' : '')}
        onClick={onClick}
        aria-pressed={selected}
        aria-label={label}
      >
        <span className="dd-avatar">{icon}</span>
        <span className="dd-row__main">
          <span className="dd-row__name" style={{ display:'block', fontStyle: italic ? 'italic' : 'normal' }}>{name}</span>
        </span>
        <span className="dd-check">✓</span>
      </button>
    );
  }

  function playerButton(p) {
    return selectRow({
      key: String(p.originalIdx),
      selected: selectedPlayers.includes(p.originalIdx),
      onClick: () => togglePlayer(p.originalIdx),
      icon: PLAYER_ANIMALS[p.originalIdx % PLAYER_ANIMALS.length],
      name: p.name,
    });
  }

  function noneButton() {
    return selectRow({
      key: 'none', selected: special === 'none', onClick: () => toggleSpecial('none'),
      icon: '🤷', name: STRINGS.roundResult.nobody, italic: true,
    });
  }

  function retryButton() {
    return selectRow({
      key: 'retry', selected: special === 'retry', onClick: () => toggleSpecial('retry'),
      icon: '🎲', name: STRINGS.roundResult.retry + ' 🤞', label: STRINGS.roundResult.retry,
    });
  }

  // ── Grup modu: tahmin edebilecekler takımlara göre toplanır ──
  const isGroup = players.some(p => p.groupIdx != null);
  let teams = [];
  if (isGroup) {
    const map = {};
    players.forEach((p, i) => {
      if (i === currentPlayerIdx) return; // anlatıcı hariç
      const gi = p.groupIdx;
      if (gi == null) return;
      if (!map[gi]) map[gi] = { idx: gi, name: p.groupName || ('Takım ' + (gi + 1)), members: [] };
      map[gi].members.push({ ...p, originalIdx: i });
    });
    teams = Object.values(map).sort((a, b) => a.idx - b.idx);
  }

  const others = [
    ...players
      .map((p, i) => ({ ...p, originalIdx: i }))
      .filter((_, i) => i !== currentPlayerIdx),
    { name: STRINGS.roundResult.nobody, originalIdx: 'none', isNone: true },
    { name: STRINGS.roundResult.retry, originalIdx: 'retry', isRetry: true },
  ];

  const noteCard = emotionData && emotionData.group ? getEmotionCard(emotionData.emotion, emotionData.age) : null;
  const narrator = players[currentPlayerIdx];

  return (
    <div className="dd-screen">

      <div style={{ padding:'var(--sp-5) var(--sp-4) var(--sp-3)', flexShrink:0 }}>
        <div className="dd-narrow">
          <div className="dd-h2" style={{ textAlign:'center', marginBottom:'var(--sp-4)' }}>
            {STRINGS.roundResult.header} {STRINGS.roundResult.headerHL}
          </div>

          {/* Açılan kart + anlatıcı + dedektif notu */}
          <div style={{ display:'flex', gap:'var(--sp-4)', alignItems:'center' }}>
            {emotionData && emotionData.group && (
              <MiniCard group={emotionData.group} emotion={emotionData.emotion} />
            )}
            <div style={{ flex:1, minWidth:0, display:'flex', flexDirection:'column', gap:'var(--sp-2)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-2)', minWidth:0 }}>
                <span style={{ fontSize:20, lineHeight:1 }}>{PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}</span>
                <span style={{ fontWeight:900, fontSize:'var(--fs-md)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{narrator.name}</span>
                <span className="dd-muted" style={{ fontSize:'var(--fs-xs)', flexShrink:0 }}>{STRINGS.roundResult.telling}</span>
              </div>
              {noteCard && (
                <div className="enter">
                  <div className="dd-eyebrow" style={{ color: emoInk(emotionData.group) }}>🔍 {STRINGS.roundResult.noteTitle}</div>
                  <div style={{ fontSize:'var(--fs-sm)', lineHeight:1.45, color:'var(--ink-2)', fontWeight:600, marginTop:2 }}>{noteCard.not}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="dd-body" style={{ paddingTop:'var(--sp-2)' }}>
        <div className="dd-narrow dd-stack">
          {isGroup ? (
            /* ── GRUP MODU: tahmin edenler takım başlıkları altında ── */
            <React.Fragment>
              {teams.map(t => (
                <React.Fragment key={t.idx}>
                  <div className="dd-section-title" style={{ paddingTop: 'var(--sp-2)' }}>
                    <span className="dd-swatch" style={{ background: teamColor(t.idx) }} />
                    <span className="dd-eyebrow" style={{ color:'var(--ink-2)' }}>{t.name}</span>
                  </div>
                  {t.members.map(m => playerButton(m))}
                </React.Fragment>
              ))}
              <div style={{ height:'var(--sp-2)' }} />
              {noneButton()}
              {retryButton()}
            </React.Fragment>
          ) : (
            /* ── BİREYSEL MOD ── */
            others.map(p => p.isRetry ? retryButton() : p.isNone ? noneButton() : playerButton(p))
          )}
        </div>
      </div>

      <div className="dd-footer">
        <button className="dd-btn" onClick={handleConfirm} disabled={!hasSelection}>
          {STRINGS.roundResult.confirm}
        </button>
      </div>
    </div>
  );
}
