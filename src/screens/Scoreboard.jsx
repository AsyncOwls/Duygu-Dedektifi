import React from 'react';
import { GROUPS } from '../data/emotions';
import { PLAYER_ANIMALS } from '../data/players';
import { STRINGS } from '../data/strings';
import { teamColor, emoColor, CloseIcon, BackIcon } from '../components/shared';

// Toplanan renkler — 7 küçük çizgi (duygu ailesi başına bir tane)
function ColorBar({ guessedColors }) {
  const got = {};
  (guessedColors || []).forEach(k => { got[k] = (got[k] || 0) + 1; });
  return (
    <div className="dd-colorbar" aria-label={Object.keys(got).length + '/' + GROUPS.length}>
      {GROUPS.map(g => <span key={g.key} style={got[g.key] ? { background: emoColor(g) } : undefined} />)}
    </div>
  );
}

function Delta({ value }) {
  if (value === null || value === 0) return null;
  return <span className={'dd-delta' + (value > 0 ? ' is-up' : '')}>{value > 0 ? `+${value}` : value}</span>;
}

// Sıralı liste satırı — bireysel mod
function ScoreRow({ p, currentRank, rankDelta, scoreDelta, innerRef }) {
  const isFirst = currentRank === 0;
  return (
    <div ref={innerRef} className="dd-row" style={{ minHeight:64, ...(isFirst ? { borderColor:'var(--accent)', boxShadow:'inset 0 0 0 1px var(--accent)' } : null) }}>
      <span className="dd-rank" style={isFirst ? { color:'var(--accent)' } : undefined}>{currentRank + 1}</span>
      <span className="dd-avatar">{PLAYER_ANIMALS[p.originalIdx % PLAYER_ANIMALS.length]}</span>
      <div className="dd-row__main">
        <div style={{ display:'flex', alignItems:'center', gap:6, minWidth:0 }}>
          <span className="dd-row__name">{p.name}</span>
          {p.rainbowBonus && <span style={{ fontSize:13, flexShrink:0 }}>🌈</span>}
        </div>
        <div className="dd-row__meta">
          🎭 {p.told || 0}
          {(p.told || 0) > 0 && <> · ✅ {p.successTold || 0} · ❌ {p.failTold || 0}</>}
          {' · '}🎯 {p.guessed || 0}
        </div>
        <ColorBar guessedColors={p.guessedColors} />
      </div>
      <div className="dd-row__end" style={{ flexDirection:'column', alignItems:'flex-end', gap:0 }}>
        <Delta value={scoreDelta} />
        <span className="dd-score">{p.score}</span>
        {rankDelta !== null && rankDelta !== 0 && (
          <span style={{ fontSize:11, fontWeight:800, whiteSpace:'nowrap', color: rankDelta > 0 ? 'var(--emo-green-ink)' : 'var(--ink-3)' }}>
            {rankDelta > 0 ? STRINGS.scoreboard.rankUp(rankDelta) : STRINGS.scoreboard.rankDown(Math.abs(rankDelta))}
          </span>
        )}
      </div>
    </div>
  );
}

// Takım içi sade üye satırı — grup modu
function MemberRow({ p, scoreDelta }) {
  return (
    <div className="dd-row dd-row--quiet" style={{ minHeight:52, paddingLeft:'var(--sp-5)' }}>
      <span className="dd-avatar" style={{ width:32, height:32, fontSize:18 }}>{PLAYER_ANIMALS[p.originalIdx % PLAYER_ANIMALS.length]}</span>
      <div className="dd-row__main">
        <div style={{ display:'flex', alignItems:'center', gap:6, minWidth:0 }}>
          <span className="dd-row__name" style={{ fontSize:'var(--fs-sm)' }}>{p.name}</span>
          {p.rainbowBonus && <span style={{ fontSize:12, flexShrink:0 }}>🌈</span>}
        </div>
        <div className="dd-row__meta">🎭 {p.told || 0} · 🎯 {p.guessed || 0}</div>
        <ColorBar guessedColors={p.guessedColors} />
      </div>
      <div className="dd-row__end">
        <Delta value={scoreDelta} />
        <span style={{ fontWeight:900, fontSize:'var(--fs-lg)', fontVariantNumeric:'tabular-nums' }}>{p.score}</span>
      </div>
    </div>
  );
}

/* Ekran olarak (tur sonu / kayıtlı oyuna dönüş): "Sıradaki" ile telefon bir sonraki oyuncuya geçer.
   Örtü olarak (onClose): yalnız sıralamayı gösterir. */
export function Scoreboard({ players, prevPlayers, nextPlayer, nextAnimal, onContinue, onClose, onHome }) {
  const isOverlay = !!onClose;
  const totalRounds = players.reduce((sum, p) => sum + (p.told || 0), 0);
  const isGroup = players.some(p => p.groupIdx != null);

  const sorted = React.useMemo(() =>
    [...players].map((p, i) => ({ ...p, originalIdx: i })).sort((a, b) => b.score - a.score),
  [players]);

  const prevSorted = React.useMemo(() => prevPlayers
    ? [...prevPlayers].map((p, i) => ({ ...p, originalIdx: i })).sort((a, b) => b.score - a.score)
    : null,
  [prevPlayers]);

  const prevRankMap = React.useMemo(() => {
    const m = {};
    if (prevSorted) prevSorted.forEach((p, r) => { m[p.originalIdx] = r; });
    return m;
  }, [prevSorted]);

  const prevScoreMap = React.useMemo(() => {
    const m = {};
    if (prevPlayers) prevPlayers.forEach((p, i) => { m[i] = p.score; });
    return m;
  }, [prevPlayers]);

  // Grup modu: takımlara göre topla (takım toplam puanına göre sırala)
  const teams = React.useMemo(() => {
    if (!isGroup) return [];
    const map = {};
    players.forEach((p, i) => {
      const gi = p.groupIdx;
      if (gi == null) return;
      if (!map[gi]) map[gi] = { idx: gi, name: p.groupName || ('Takım ' + (gi + 1)), members: [], total: 0 };
      map[gi].members.push({ ...p, originalIdx: i });
      map[gi].total += p.score || 0;
    });
    const arr = Object.values(map);
    arr.forEach(t => t.members.sort((a, b) => b.score - a.score));
    arr.sort((a, b) => b.total - a.total);
    return arr;
  }, [players, isGroup]);

  // FLIP animation (yalnız bireysel mod)
  const [phase, setPhase] = React.useState(prevSorted ? 0 : 1);
  const itemRefs = React.useRef({});
  const snapshots = React.useRef({});
  const displayOrder = (phase === 0 && prevSorted) ? prevSorted : sorted;

  React.useLayoutEffect(() => {
    if (isGroup) return;
    if (phase === 0) {
      displayOrder.forEach(p => {
        const el = itemRefs.current[p.originalIdx];
        if (el) snapshots.current[p.originalIdx] = el.getBoundingClientRect().top;
      });
      setPhase(1);
    } else if (phase === 1 && Object.keys(snapshots.current).length > 0) {
      sorted.forEach(p => {
        const el = itemRefs.current[p.originalIdx];
        if (!el) return;
        const dy = (snapshots.current[p.originalIdx] ?? el.getBoundingClientRect().top) - el.getBoundingClientRect().top;
        if (Math.abs(dy) > 1) {
          el.style.transition = 'none';
          el.style.transform = `translateY(${dy}px)`;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.style.transition = 'transform 0.4s cubic-bezier(0.2,0.8,0.2,1)';
              el.style.transform = 'translateY(0)';
            });
          });
        }
      });
      snapshots.current = {};
    }
  }, [phase]);

  function memberScoreDelta(originalIdx, score) {
    return prevPlayers ? (score - (prevScoreMap[originalIdx] ?? score)) : null;
  }

  return (
    <div className={isOverlay ? 'dd-overlay' : 'dd-screen'}>

      {/* Başlık */}
      <div style={{ padding:`var(--sp-4) ${isOverlay ? 'var(--sp-2)' : 'var(--sp-4)'} var(--sp-3) ${onHome ? 'var(--sp-2)' : 'var(--sp-4)'}`, flexShrink:0, display:'flex', alignItems:'center', gap:'var(--sp-3)' }}>
        {onHome && (
          <button className="dd-icon-btn" onClick={onHome} aria-label="Ana menü"><BackIcon /></button>
        )}
        <div className="dd-h2" style={{ flex:1, minWidth:0 }}>{STRINGS.scoreboard.title}</div>
        {totalRounds > 0 && (
          <span className="dd-tag">{totalRounds} {STRINGS.scoreboard.rounds}</span>
        )}
        {isOverlay && (
          <button className="dd-icon-btn" onClick={onClose} aria-label="Kapat"><CloseIcon /></button>
        )}
      </div>

      {/* Liste */}
      <div className="dd-body" style={{ paddingTop:0 }}>
        <div className="dd-narrow dd-stack">
          {isGroup ? (
            /* ── GRUP MODU: takım toplamına göre sıralı ── */
            teams.map((t, ti) => (
              <div key={t.idx} className="dd-panel" style={{ overflow:'hidden' }}>
                <div className="dd-row dd-row--quiet" style={{ minHeight:60, borderBottom:'1px solid var(--line)', borderRadius:0 }}>
                  <span className="dd-rank" style={ti === 0 ? { color:'var(--accent)' } : undefined}>{ti + 1}</span>
                  <span className="dd-swatch" style={{ background: teamColor(t.idx), width:12, height:12 }} />
                  <div className="dd-row__main">
                    <div className="dd-row__name" style={{ fontWeight:900 }}>{t.name}</div>
                    <div className="dd-row__meta">{t.members.length} kişi</div>
                  </div>
                  <span className="dd-score">{t.total}</span>
                </div>
                {t.members.map(m => (
                  <MemberRow key={m.originalIdx} p={m} scoreDelta={memberScoreDelta(m.originalIdx, m.score)} />
                ))}
              </div>
            ))
          ) : (
            /* ── BİREYSEL MOD ── */
            displayOrder.map((p) => {
              const currentRank = sorted.findIndex(s => s.originalIdx === p.originalIdx);
              const prevRank = prevRankMap[p.originalIdx];
              const scoreDelta = memberScoreDelta(p.originalIdx, p.score);
              const rankDelta = prevSorted ? ((prevRank ?? currentRank) - currentRank) : null;
              return (
                <ScoreRow
                  key={p.originalIdx}
                  p={p}
                  currentRank={currentRank}
                  rankDelta={rankDelta}
                  scoreDelta={scoreDelta}
                  innerRef={el => { itemRefs.current[p.originalIdx] = el; }}
                />
              );
            })
          )}
        </div>
      </div>

      {!isOverlay && (
        <div className="dd-footer">
          <button className="dd-btn" onClick={onContinue}>
            {nextPlayer ? STRINGS.scoreboard.nextBtn(`${nextAnimal || ''} ${nextPlayer.name}`.trim()) : STRINGS.scoreboard.continueBtn}
          </button>
        </div>
      )}
      {isOverlay && <div style={{ height:'var(--safe-b)', flexShrink:0 }} />}
    </div>
  );
}
