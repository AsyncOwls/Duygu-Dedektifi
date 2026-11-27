import React from 'react';
import { PLAYER_ANIMALS, playerAge } from '../data/players';
import { STRINGS } from '../data/strings';
import { RainbowRings, BackIcon, ScoreIcon, teamColor } from '../components/shared';

export function PlayerList({ players, currentPlayerIdx, sessionName, onPlayerTap, onGroupPlayerTap, onHome, onScoreOpen, onListOpen, onPlayerAgeChange, ageMode, settings, onSettingsChange }) {

  // Grup modu tespiti
  const isGroupMode = players.length > 0 && players[0] != null && players[0].groupIdx != null;

  // Grup verisini türet (hook olmadan, sade hesaplama)
  var groupList = [];
  if (isGroupMode) {
    var gmap = {};
    players.forEach(function(p, i) {
      var gi = p.groupIdx;
      if (gi == null) return;
      if (!gmap[gi]) gmap[gi] = { groupIdx: gi, groupName: p.groupName || ('Takım ' + (gi + 1)), members: [], totalScore: 0 };
      gmap[gi].members.push(Object.assign({}, p, { playerIdx: i }));
      gmap[gi].totalScore += p.score || 0;
    });
    groupList = Object.values(gmap).sort(function(a, b) { return a.groupIdx - b.groupIdx; });
  }

  var currentGroupIdx = isGroupMode ? (players[currentPlayerIdx] ? players[currentPlayerIdx].groupIdx : 0) : null;
  var currentGroup    = isGroupMode ? groupList.find(function(g) { return g.groupIdx === currentGroupIdx; }) : null;
  var otherGroups     = isGroupMode ? groupList.filter(function(g) { return g.groupIdx !== currentGroupIdx; }) : [];

  const current = players[currentPlayerIdx];

  return (
    <div className="dd-screen">

      {/* Üst bar */}
      <div className="dd-topbar">
        <button className="dd-icon-btn" onClick={onHome} aria-label="Ana menü"><BackIcon /></button>
        <div className="dd-topbar__group">
          <button className="dd-icon-btn" onClick={onScoreOpen} aria-label="Skor"><ScoreIcon /></button>
          <button className="dd-icon-btn" onClick={onListOpen} aria-label="Duygu Havuzu"><RainbowRings size={10} /></button>
        </div>
      </div>

      <div className="dd-body" style={{ paddingBottom:'calc(var(--safe-b) + var(--sp-5))' }}>
        <div className="dd-narrow" style={{ display:'flex', flexDirection:'column', gap:'var(--sp-2)' }}>

          {isGroupMode ? (
            /* ── GRUP MODU ── */
            <React.Fragment>
              <div className="dd-eyebrow" style={{ textAlign:'center', padding:'var(--sp-2) 0' }}>SIRADAKİ TAKIM</div>

              {/* Aktif takım — sırası gelen oyuncu tek birincil eylem */}
              <div className="dd-panel" style={{ padding:'var(--sp-3)', boxShadow:'var(--shadow)' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'var(--sp-2)', padding:'var(--sp-2) 0 var(--sp-3)' }}>
                  <span className="dd-swatch" style={{ background: teamColor(currentGroupIdx), width:12, height:12 }} />
                  <span className="dd-h2" style={{ fontSize:'var(--fs-lg)' }}>{currentGroup?.groupName}</span>
                </div>

                <div className="dd-stack">
                  {(currentGroup && currentGroup.members ? currentGroup.members : []).map(function(m, mi) {
                    var isCurrent = m.playerIdx === currentPlayerIdx;
                    var animal = PLAYER_ANIMALS[m.playerIdx % PLAYER_ANIMALS.length];

                    if (isCurrent) {
                      return (
                        <button
                          key={mi}
                          className="dd-row"
                          onClick={function() { onGroupPlayerTap(m.playerIdx); }}
                          style={{ minHeight:64, background:'var(--accent)', borderColor:'var(--accent)', color:'var(--on-accent)' }}
                        >
                          <span className="dd-avatar" style={{ background:'var(--on-accent-veil)', fontSize:26 }}>{animal}</span>
                          <span className="dd-row__main">
                            <span className="dd-row__name" style={{ display:'block', fontSize:'var(--fs-lg)', fontWeight:900 }}>{m.name}</span>
                          </span>
                          <span style={{ fontSize:11, letterSpacing:'0.12em', fontWeight:800, opacity:0.85, flexShrink:0 }}>ANLATIYOR →</span>
                        </button>
                      );
                    }

                    return (
                      <div key={mi} className="dd-row dd-row--quiet" style={{ minHeight:48, opacity:0.6 }}>
                        <span className="dd-avatar" style={{ width:32, height:32, fontSize:18 }}>{animal}</span>
                        <span className="dd-row__main"><span className="dd-row__name" style={{ display:'block', fontSize:'var(--fs-sm)' }}>{m.name}</span></span>
                        <span className="dd-tag">BEKLİYOR</span>
                      </div>
                    );
                  })}
                </div>

                <div className="dd-muted" style={{ textAlign:'center', paddingTop:'var(--sp-3)', fontSize:'var(--fs-xs)' }}>
                  {STRINGS.playerList.tapHint}
                </div>
              </div>

              {/* Diğer takımlar */}
              {otherGroups.map(g => {
                const memberNames = g.members.map(m => m.name);
                const nameStr = memberNames.length <= 2
                  ? memberNames.join(', ')
                  : memberNames.slice(0, 2).join(', ') + ` +${memberNames.length - 2}`;
                return (
                  <div key={g.groupIdx} className="dd-row" style={{ minHeight:60 }}>
                    <span className="dd-swatch" style={{ background: teamColor(g.groupIdx), width:12, height:12, marginLeft:4 }} />
                    <div className="dd-row__main">
                      <div className="dd-row__name">{g.groupName}</div>
                      <div className="dd-row__meta" style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{nameStr}</div>
                    </div>
                    <span style={{ fontWeight:900, fontSize:'var(--fs-md)', color:'var(--ink-2)', flexShrink:0, fontVariantNumeric:'tabular-nums' }}>
                      {g.totalScore > 0 ? `+${g.totalScore}` : g.totalScore}
                    </span>
                  </div>
                );
              })}
            </React.Fragment>

          ) : (
            /* ── BİREYSEL MOD: sıradaki oyuncu tek odak kartı, diğerleri sade satır ── */
            <React.Fragment>
              <div className="dd-eyebrow" style={{ textAlign:'center', padding:'var(--sp-2) 0' }}>
                {STRINGS.playerList.nextPlayer}
              </div>

              {current && (
                <div className="dd-center" style={{ paddingBottom:'var(--sp-4)' }}>
                  <button
                    onClick={onPlayerTap}
                    className="dd-card enter"
                    style={{
                      '--card-w':'min(220px, 58vw, calc((100dvh - 300px) * 0.714))',
                      alignItems:'center', justifyContent:'center', gap:'var(--sp-3)',
                      border:'2px solid var(--accent)', padding:'var(--sp-4)',
                    }}
                  >
                    <span className="dd-avatar dd-avatar--lg">{PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}</span>
                    <span style={{ fontWeight:900, fontSize:'var(--fs-xl)', letterSpacing:'-0.02em', lineHeight:1.1, textAlign:'center', wordBreak:'break-word' }}>{current.name}</span>
                    <span style={{ fontSize:'var(--fs-sm)', fontWeight:800, color:'var(--accent)' }}>{STRINGS.playerList.tapHint}</span>
                  </button>
                </div>
              )}

              {players.map((p, i) => {
                if (i === currentPlayerIdx) return null;
                return (
                  <div key={i} className="dd-row" style={{ minHeight:56 }}>
                    <span className="dd-avatar">{PLAYER_ANIMALS[i % PLAYER_ANIMALS.length]}</span>
                    <span className="dd-row__main"><span className="dd-row__name" style={{ display:'block' }}>{p.name}</span></span>
                    {ageMode === 'mixed' && (
                      <span className="dd-tag">{STRINGS.scene.ageBadge[playerAge(p)]}</span>
                    )}
                    <span style={{ fontWeight:900, fontSize:'var(--fs-md)', color:'var(--ink-2)', flexShrink:0, fontVariantNumeric:'tabular-nums' }}>
                      {p.score > 0 ? `+${p.score}` : p.score}
                    </span>
                  </div>
                );
              })}
            </React.Fragment>
          )}

        </div>
      </div>

    </div>
  );
}
