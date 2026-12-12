import React from 'react';
import { MAX_PLAYERS, MIN_PLAYERS, PLAYER_ANIMALS, PLAYER_GRADS } from '../data/players';
import { STRINGS } from '../data/strings';

/* ─── OYUNCU KURULUMU (sade) ────────────────────────────────────
   Üstte başlık + durum, hemen altında isim kutusu; oyuncular küçük
   isim hapları olarak dizilir. Grup modunda her takım bir bölüm.
   Oyun adı sorulmaz: kayıt adı oyuncu isimlerinden türetilir. */

const INK = '#1A1A1A';
const MUTED = '#6E6E6E';
const MAX_TEAMS = 4;
const TEAM_GRADS = [
  'linear-gradient(135deg,#FF6B7A,#FF8C42)',
  'linear-gradient(135deg,#3D5AFE,#B14AED)',
  'linear-gradient(135deg,#14A88C,#2E9CFF)',
  'linear-gradient(135deg,#F4A400,#FF8C42)',
];

// İsim hapı: hayvan rozeti + isim + ×
function PlayerChip({ name, animal, grad, onRemove }) {
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6, maxWidth:'100%',
      background:'#fff', borderRadius:100, padding:'4px 2px 4px 4px',
      border:'1px solid rgba(0,0,0,0.07)', boxShadow:'0 4px 12px -6px rgba(0,0,0,0.18)',
      animation:'pop-in 0.3s cubic-bezier(0.2,0.8,0.2,1) both',
    }}>
      <span style={{ width:32, height:32, borderRadius:'50%', background:grad, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0 }}>{animal}</span>
      <span style={{ fontWeight:800, fontSize:15, color:INK, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{name}</span>
      <button onClick={onRemove} aria-label={`${name} çıkar`} style={{
        width:32, height:32, borderRadius:'50%', border:'none', background:'transparent',
        color:'#9A9A9A', fontSize:18, lineHeight:1, cursor:'pointer', flexShrink:0,
      }}>×</button>
    </span>
  );
}

// İsim kutusu + ekle düğmesi
function NameInput({ value, onChange, onAdd, placeholder, inputRef, small }) {
  const has = value.trim().length > 0;
  const h = small ? 44 : 52;
  return (
    <div style={{ display:'flex', gap:8, width:'100%' }}>
      <input
        ref={inputRef}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') onAdd(); }}
        placeholder={placeholder}
        enterKeyHint="done"
        autoCapitalize="words"
        maxLength={18}
        style={{
          flex:1, minWidth:0, height:h, borderRadius:100, padding:'0 18px',
          background:'#fff', border:'1.5px solid rgba(0,0,0,0.1)', outline:'none',
          fontFamily:'Nunito', fontWeight:700, fontSize:16, color:INK,
          userSelect:'text', WebkitUserSelect:'text',
        }}
      />
      <button onClick={onAdd} aria-label="Ekle" disabled={!has} style={{
        width:h, height:h, borderRadius:'50%', border:'none', flexShrink:0,
        background: has ? INK : '#E8E6E1', color: has ? '#fff' : '#B0A898',
        fontSize:24, fontWeight:700, lineHeight:1, cursor: has ? 'pointer' : 'default',
        transition:'background 0.2s',
      }}>+</button>
    </div>
  );
}

export function PlayerSetup({ onStart, onBack, gameMode }) {
  const isGroup = gameMode === 'group';

  // ── Bireysel ──
  const [players, setPlayers] = React.useState([]);
  const [name, setName] = React.useState('');
  const inputRef = React.useRef(null);

  function addPlayer() {
    const t = name.trim();
    if (!t || players.length >= MAX_PLAYERS) return;
    setPlayers(p => [...p, { name: t, age: 'yetiskin' }]);
    setName('');
    setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
  }

  // ── Grup ──
  const [groups, setGroups] = React.useState([
    { name: 'Takım 1', players: [] },
    { name: 'Takım 2', players: [] },
  ]);
  const [gInputs, setGInputs] = React.useState(['', '']);

  function addGroup() {
    if (groups.length >= MAX_TEAMS) return;
    setGroups(g => [...g, { name: `Takım ${g.length + 1}`, players: [] }]);
    setGInputs(v => [...v, '']);
  }
  function removeGroup(gi) {
    if (groups.length <= 2) return;
    setGroups(g => g.filter((_, i) => i !== gi));
    setGInputs(v => v.filter((_, i) => i !== gi));
  }
  function addPlayerToGroup(gi) {
    const t = (gInputs[gi] || '').trim();
    if (!t) return;
    setGroups(g => g.map((grp, i) => i !== gi ? grp : { ...grp, players: [...grp.players, { name: t, age: 'yetiskin' }] }));
    setGInputs(v => v.map((x, i) => i !== gi ? x : ''));
  }
  function removePlayerFromGroup(gi, pi) {
    setGroups(g => g.map((grp, i) => i !== gi ? grp : { ...grp, players: grp.players.filter((_, j) => j !== pi) }));
  }
  function setGroupName(gi, val) {
    setGroups(g => g.map((grp, i) => i !== gi ? grp : { ...grp, name: val }));
  }

  // ── Doğrulama ──
  const canStart = isGroup
    ? groups.every(g => g.players.length >= 2)
    : players.length >= MIN_PLAYERS;
  const readyTeams = groups.filter(g => g.players.length >= 2).length;

  const status = isGroup
    ? (canStart ? `${groups.length} takım hazır 🎉` : 'Her takıma en az 2 kişi')
    : (players.length >= MIN_PLAYERS
        ? STRINGS.playerSetup.statusReady(players.length)
        : STRINGS.playerSetup.statusEmpty);

  const btnLabel = canStart
    ? STRINGS.playerSetup.startBtn
    : isGroup
      ? `${readyTeams}/${groups.length} takım hazır`
      : STRINGS.playerSetup.needMoreBtn(MIN_PLAYERS - players.length);

  function handleStart() {
    if (!canStart) return;
    if (isGroup) {
      onStart(groups.flatMap((g, gi) =>
        g.players.map(p => ({ ...p, groupName: (g.name || '').trim() || `Takım ${gi + 1}`, groupIdx: gi }))
      ), '');
    } else {
      onStart(players, '');
    }
  }

  // Grup modunda hayvan/renk sırası oyun içindeki sırayla aynı (takımlar art arda)
  let flatIdx = 0;

  return (
    <div style={{ display:'flex', flexDirection:'column', flex:1, minHeight:0, background:'#FAF7F2', overflow:'hidden' }}>

      {/* Başlık */}
      <div style={{ padding:'calc(env(safe-area-inset-top,0px) + clamp(10px,3vw,16px)) clamp(20px,5vw,28px) 0', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={onBack} aria-label="Geri" style={{
            width:44, height:44, borderRadius:'50%', background:'#fff', border:'1px solid rgba(0,0,0,0.08)',
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
            boxShadow:'0 4px 12px -4px rgba(0,0,0,0.12)', flexShrink:0,
          }}>
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M7 1L1 7l6 6M1 7h16" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div style={{ minWidth:0 }}>
            <div style={{ fontWeight:900, fontSize:'clamp(26px,7.5vw,32px)', letterSpacing:'-0.03em', lineHeight:1, color:INK }}>
              <span style={{ background:'linear-gradient(120deg,#FF6B7A,#FF8C42)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{STRINGS.playerSetup.titleLine1}</span>{' '}
              <span style={{ fontStyle:'italic' }}>{STRINGS.playerSetup.titleLine2}</span>
            </div>
            <div style={{ fontSize:13, fontWeight:700, color: canStart ? '#14A88C' : MUTED, marginTop:6 }}>{status}</div>
          </div>
        </div>

        {!isGroup && (
          <div style={{ marginTop:18 }}>
            <NameInput value={name} onChange={setName} onAdd={addPlayer} placeholder={STRINGS.playerSetup.playerPlaceholder} inputRef={inputRef} />
          </div>
        )}
      </div>

      {/* Oyuncular */}
      <div style={{ flex:1, minHeight:0, overflowY:'auto', padding:'16px clamp(20px,5vw,28px) 12px' }}>
        {!isGroup ? (
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {players.map((p, i) => (
              <PlayerChip key={i} name={p.name}
                animal={PLAYER_ANIMALS[i % PLAYER_ANIMALS.length]}
                grad={PLAYER_GRADS[i % PLAYER_GRADS.length]}
                onRemove={() => setPlayers(ps => ps.filter((_, j) => j !== i))} />
            ))}
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
            {groups.map((g, gi) => {
              const ok = g.players.length >= 2;
              return (
                <div key={gi}>
                  {/* Takım başlığı: renk çizgisi + düzenlenebilir ad + sayaç */}
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                    <span style={{ width:6, height:24, borderRadius:6, background:TEAM_GRADS[gi % TEAM_GRADS.length], flexShrink:0 }} />
                    <input
                      value={g.name}
                      onChange={e => setGroupName(gi, e.target.value)}
                      aria-label={`Takım ${gi + 1} adı`}
                      maxLength={16}
                      style={{
                        flex:1, minWidth:0, border:'none', background:'transparent', outline:'none', padding:0,
                        fontFamily:'Nunito', fontWeight:900, fontSize:18, color:INK, userSelect:'text', WebkitUserSelect:'text',
                      }}
                    />
                    <span style={{ fontSize:12, fontWeight:800, color: ok ? '#14A88C' : MUTED, flexShrink:0 }}>
                      {ok ? `${g.players.length} kişi ✓` : `${g.players.length}/2`}
                    </span>
                    {groups.length > 2 && (
                      <button onClick={() => removeGroup(gi)} aria-label={`${g.name} takımını sil`} style={{
                        width:32, height:32, borderRadius:'50%', border:'none', background:'transparent',
                        color:'#9A9A9A', fontSize:18, cursor:'pointer', flexShrink:0,
                      }}>×</button>
                    )}
                  </div>
                  {g.players.length > 0 && (
                    <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:10 }}>
                      {g.players.map((p, pi) => {
                        const idx = flatIdx++;
                        return (
                          <PlayerChip key={pi} name={p.name}
                            animal={PLAYER_ANIMALS[idx % PLAYER_ANIMALS.length]}
                            grad={PLAYER_GRADS[idx % PLAYER_GRADS.length]}
                            onRemove={() => removePlayerFromGroup(gi, pi)} />
                        );
                      })}
                    </div>
                  )}
                  <NameInput small
                    value={gInputs[gi] || ''}
                    onChange={v => setGInputs(arr => arr.map((x, i) => i !== gi ? x : v))}
                    onAdd={() => addPlayerToGroup(gi)}
                    placeholder={STRINGS.playerSetup.playerPlaceholder} />
                </div>
              );
            })}
            {groups.length < MAX_TEAMS && (
              <button onClick={addGroup} style={{
                alignSelf:'flex-start', minHeight:44, padding:'0 16px', borderRadius:100,
                border:'1.5px dashed rgba(0,0,0,0.18)', background:'transparent', cursor:'pointer',
                fontFamily:'Nunito', fontWeight:800, fontSize:14, color:MUTED,
              }}>+ Takım ekle</button>
            )}
          </div>
        )}
      </div>

      {/* Başlat */}
      <div style={{ padding:'12px clamp(20px,5vw,28px) calc(env(safe-area-inset-bottom,0px) + 20px)', flexShrink:0 }}>
        <button onClick={handleStart} disabled={!canStart} style={{
          width:'100%', height:56, borderRadius:100, border:'none',
          fontFamily:'Nunito', fontWeight:900, fontSize:16, letterSpacing:'0.04em',
          background: canStart ? 'linear-gradient(135deg,#2ED573 0%,#2E9CFF 50%,#B14AED 100%)' : '#E8E6E1',
          color: canStart ? '#fff' : '#8A8478',
          boxShadow: canStart ? '0 10px 28px -6px rgba(80,160,255,0.45)' : 'none',
          cursor: canStart ? 'pointer' : 'default',
          transition:'all 0.3s cubic-bezier(0.2,0.8,0.2,1)',
        }}>{btnLabel}</button>
      </div>
    </div>
  );
}
