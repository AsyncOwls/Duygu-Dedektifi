import React from 'react';
import { MAX_PLAYERS, PLAYER_ANIMALS, AGES } from '../data/players';
import { STRINGS } from '../data/strings';
import { BackIcon, teamColor } from '../components/shared';

// Karma mod: yeni oyuncu için yaş seçimi (küçük segment)
function AgeSeg({ value, onChange }) {
  return (
    <div className="dd-seg dd-seg--sm">
      {STRINGS.settings.ageOptions.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={'dd-seg__opt' + (value === opt.value ? ' is-active' : '')}
        >{opt.label}</button>
      ))}
    </div>
  );
}

export function PlayerSetup({ onStart, onBack, ageMode, gameMode }) {
  const [gameName, setGameName] = React.useState('');
  const isMixed = ageMode === 'mixed';
  const isGroup = gameMode === 'group';

  // ── Bireysel mod ─────────────────────────────────────────
  const [players, setPlayers] = React.useState([]);
  const [name, setName] = React.useState('');
  const [newPlayerAge, setNewPlayerAge] = React.useState('yetiskin');
  const inputRef = React.useRef(null);

  function addPlayer() {
    const t = name.trim();
    if (!t || players.length >= MAX_PLAYERS) return;
    setPlayers(p => [...p, { name: t, age: isMixed ? newPlayerAge : 'yetiskin' }]);
    setName('');
    setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
  }
  function removePlayer(i) { setPlayers(p => p.filter((_, idx) => idx !== i)); }
  // Rozete dokununca sıradaki yaş kategorisine geçer (çocuk → genç → yetişkin → …).
  function togglePlayerAge(i) {
    setPlayers(p => p.map((pl, idx) => idx === i
      ? { ...pl, age: AGES[(AGES.indexOf(pl.age) + 1) % AGES.length] } : pl));
  }
  function handleSoloKey(e) { if (e.key === 'Enter') addPlayer(); }

  // ── Grup mod ─────────────────────────────────────────────
  const [groups, setGroups] = React.useState([
    { name: 'Takım 1', players: [] },
    { name: 'Takım 2', players: [] },
  ]);
  const [gInputs, setGInputs] = React.useState([
    { value: '', age: 'yetiskin' },
    { value: '', age: 'yetiskin' },
  ]);

  function addGroup() {
    if (groups.length >= 4) return;
    const n = groups.length + 1;
    setGroups(g => [...g, { name: `Takım ${n}`, players: [] }]);
    setGInputs(inp => [...inp, { value: '', age: 'yetiskin' }]);
  }
  function removeGroup(gi) {
    if (groups.length <= 2) return;
    setGroups(g => g.filter((_, i) => i !== gi));
    setGInputs(inp => inp.filter((_, i) => i !== gi));
  }
  function addPlayerToGroup(gi) {
    const val = (gInputs[gi] || {}).value && gInputs[gi].value.trim();
    if (!val) return;
    setGroups(g => g.map((grp, i) => i !== gi ? grp : {
      ...grp, players: [...grp.players, { name: val, age: gInputs[gi].age }],
    }));
    setGInputs(inp => inp.map((v, i) => i !== gi ? v : { ...v, value: '' }));
  }
  function removePlayerFromGroup(gi, pi) {
    setGroups(g => g.map((grp, i) => i !== gi ? grp : {
      ...grp, players: grp.players.filter((_, j) => j !== pi),
    }));
  }
  function setGroupName(gi, val) {
    setGroups(g => g.map((grp, i) => i !== gi ? grp : { ...grp, name: val }));
  }
  function setGVal(gi, val) {
    setGInputs(inp => inp.map((v, i) => i !== gi ? v : { ...v, value: val }));
  }
  function setGAge(gi, val) {
    setGInputs(inp => inp.map((v, i) => i !== gi ? v : { ...v, age: val }));
  }
  function handleGroupKey(e, gi) { if (e.key === 'Enter') addPlayerToGroup(gi); }

  // ── Doğrulama ve başlatma ─────────────────────────────────
  const canStart = isGroup
    ? groups.length >= 2 && groups.every(g => g.players.length >= 2)
    : players.length >= 3;

  const readyGroups = isGroup ? groups.filter(g => g.players.length >= 2).length : 0;
  const totalGroupPlayers = isGroup ? groups.reduce((s, g) => s + g.players.length, 0) : 0;

  const statusText = isGroup
    ? (canStart
        ? `${groups.length} takım · ${totalGroupPlayers} kişi hazır!`
        : `${readyGroups}/${groups.length} takım hazır (en az 2 kişi/takım)`)
    : (players.length === 0
        ? STRINGS.playerSetup.statusEmpty
        : players.length < 3
        ? STRINGS.playerSetup.statusNeedMore(3 - players.length)
        : STRINGS.playerSetup.statusReady(players.length));

  function handleStart() {
    if (!canStart) return;
    if (isGroup) {
      const entries = groups.flatMap((g, gi) =>
        g.players.map(p => ({ ...p, groupName: (g.name || '').trim() || `Takım ${gi + 1}`, groupIdx: gi }))
      );
      onStart(entries, gameName.trim());
    } else {
      onStart(players, gameName.trim());
    }
  }

  return (
    <div className="dd-screen">

      {/* Üst bar: geri + başlık + durum */}
      <div className="dd-topbar" style={{ minHeight:72 }}>
        <button className="dd-icon-btn" onClick={onBack} aria-label="Geri"><BackIcon /></button>
        <div style={{ position:'absolute', left:56, right:56, top:'50%', transform:'translateY(-40%)', textAlign:'center', pointerEvents:'none' }}>
          <div style={{ fontWeight:900, fontSize:'var(--fs-xl)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
            {STRINGS.playerSetup.titleLine1} <span style={{ fontWeight:600, fontStyle:'italic', color:'var(--ink-2)' }}>{STRINGS.playerSetup.titleLine2}</span>
          </div>
          <div style={{ fontSize:'var(--fs-xs)', fontWeight:700, marginTop:4, color: canStart ? 'var(--accent)' : 'var(--ink-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
            {statusText}
          </div>
        </div>
      </div>

      <div style={{ padding:'var(--sp-2) var(--sp-4) 0', flexShrink:0 }}>
        <input
          className="dd-input dd-narrow"
          value={gameName}
          onChange={e => setGameName(e.target.value)}
          placeholder={STRINGS.playerSetup.gameNamePlaceholder}
          maxLength={32}
          autoComplete="off"
          style={{ display:'block', textAlign:'center', minHeight:48, background:'transparent' }}
        />
      </div>

      {/* İçerik */}
      <div className="dd-body">
        <div className="dd-narrow">

        {/* ── GRUP MODU ── */}
        {isGroup ? (
          <div className="dd-stack" style={{ gap:'var(--sp-3)' }}>
            {groups.map((g, gi) => {
              const inp = gInputs[gi] || { value: '', age: 'yetiskin' };
              const canAdd = !!inp.value.trim();
              return (
                <div key={gi} className="dd-panel enter" style={{ padding:'var(--sp-2) var(--sp-3) var(--sp-3)' }}>
                  {/* Takım başlığı */}
                  <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-2)' }}>
                    <span className="dd-swatch" style={{ background: teamColor(gi), width:12, height:12 }} />
                    <input
                      className="dd-input dd-input--bare"
                      value={g.name}
                      onChange={e => setGroupName(gi, e.target.value)}
                      placeholder={`Takım ${gi + 1}`}
                      maxLength={20}
                      autoComplete="off"
                      style={{ flex:1, minWidth:0, fontWeight:900, fontSize:'var(--fs-md)' }}
                    />
                    <span className="dd-tag" style={g.players.length >= 2 ? { background:'var(--accent-soft)', color:'var(--accent)' } : undefined}>
                      {g.players.length < 2 ? `${g.players.length}/2` : `${g.players.length} kişi ✓`}
                    </span>
                    {groups.length > 2 && (
                      <button className="dd-icon-btn" onClick={() => removeGroup(gi)} aria-label="Takımı sil" style={{ color:'var(--ink-3)', marginRight:-8 }}>×</button>
                    )}
                  </div>

                  {/* Oyuncular */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:6, padding:'var(--sp-2) 0', minHeight:52, alignItems:'center' }}>
                    {g.players.length === 0 ? (
                      <span className="dd-muted" style={{ fontStyle:'italic' }}>Henüz kimse yok</span>
                    ) : g.players.map((p, pi) => (
                      <span key={pi} className="dd-chip">
                        {p.name}
                        {isMixed && <span className="dd-tag" style={{ background:'var(--surface)', minHeight:20, fontSize:9 }}>{STRINGS.scene.ageBadge[p.age]}</span>}
                        <button className="dd-chip__x" onClick={() => removePlayerFromGroup(gi, pi)} aria-label="Çıkar">×</button>
                      </span>
                    ))}
                  </div>

                  {/* Oyuncu ekle */}
                  <div style={{ display:'flex', gap:'var(--sp-2)' }}>
                    <input
                      className="dd-input"
                      value={inp.value}
                      onChange={e => setGVal(gi, e.target.value)}
                      onKeyDown={e => handleGroupKey(e, gi)}
                      placeholder="İsim ekle..."
                      maxLength={20}
                      autoComplete="off"
                      style={{ flex:1, minWidth:0, minHeight:44 }}
                    />
                    <button
                      className={'dd-round-btn' + (canAdd ? ' dd-round-btn--accent' : '')}
                      onClick={() => addPlayerToGroup(gi)}
                      disabled={!canAdd}
                      aria-label="Ekle"
                      style={{ fontSize:22 }}
                    >+</button>
                  </div>
                  {isMixed && (
                    <div style={{ marginTop:'var(--sp-2)' }}>
                      <AgeSeg value={inp.age} onChange={v => setGAge(gi, v)} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Takım ekle — sessiz metin butonu */}
            {groups.length < 4 && (
              <button className="dd-btn-text" onClick={addGroup} style={{ alignSelf:'center' }}>
                + Takım Ekle ({groups.length}/4)
              </button>
            )}
          </div>

        ) : (
          /* ── BİREYSEL MOD: sade oyuncu satırları ── */
          <div className="dd-stack">
            {players.length === 0 ? (
              <div className="dd-center" style={{ padding:'var(--sp-6) 0', gap:'var(--sp-3)' }}>
                <div style={{ fontSize:28, letterSpacing:6, opacity:0.5 }}>{PLAYER_ANIMALS.slice(0, 4).join('')}</div>
              </div>
            ) : (
              players.map((p, i) => (
                <div key={i} className="dd-row enter">
                  <span className="dd-avatar">{PLAYER_ANIMALS[i % PLAYER_ANIMALS.length]}</span>
                  <span className="dd-row__main"><span className="dd-row__name" style={{ display:'block' }}>{p.name}</span></span>
                  {isMixed && (
                    <button
                      className="dd-tag"
                      onClick={() => togglePlayerAge(i)}
                      style={{ minHeight:32, padding:'0 12px', cursor:'pointer' }}
                    >{STRINGS.scene.ageBadge[p.age]}</button>
                  )}
                  <button className="dd-icon-btn" onClick={() => removePlayer(i)} aria-label="Çıkar" style={{ color:'var(--ink-3)', fontSize:20 }}>×</button>
                </div>
              ))
            )}
          </div>
        )}
        </div>
      </div>

      {/* Bireysel mod: isim girişi */}
      {!isGroup && (
        <div style={{ padding:'var(--sp-3) var(--sp-4) 0', flexShrink:0 }}>
          <div className="dd-narrow" style={{ display:'flex', flexDirection:'column', gap:'var(--sp-2)' }}>
            {isMixed && <AgeSeg value={newPlayerAge} onChange={setNewPlayerAge} />}
            <div style={{ display:'flex', gap:'var(--sp-2)' }}>
              <input
                ref={inputRef}
                className="dd-input"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={handleSoloKey}
                placeholder={STRINGS.playerSetup.playerPlaceholder}
                maxLength={20}
                autoComplete="off"
                style={{ flex:1, minWidth:0 }}
              />
              <button
                className={'dd-round-btn' + (name.trim() ? ' dd-round-btn--accent' : '')}
                onClick={addPlayer}
                disabled={!name.trim()}
                aria-label="Ekle"
                style={{ width:52, height:52, borderRadius:'var(--r-ctl)', fontSize:24 }}
              >+</button>
            </div>
          </div>
        </div>
      )}

      {/* Başlat — tek birincil eylem */}
      <div className="dd-footer">
        <button className="dd-btn" onClick={handleStart} disabled={!canStart}>
          {canStart
            ? STRINGS.playerSetup.startBtn
            : (isGroup
                ? `Her takıma 2+ kişi ekle`
                : STRINGS.playerSetup.needMoreBtn(3 - players.length))}
        </button>
      </div>
    </div>
  );
}
