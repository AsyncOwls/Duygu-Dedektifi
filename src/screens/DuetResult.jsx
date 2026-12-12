import React from 'react';
import { PLAYER_ANIMALS, PLAYER_GRADS } from '../data/players';
import { STRINGS } from '../data/strings';
import { getEmotionCard } from '../data/emotionCards';
import { ColorDots } from '../components/shared';

/* ─── İKİLİ SAHNE SONUCU (ilk versiyon tasarımı) ───────────────
   İki kart yan yana açılır (AYNI / FARKLI). Her tahminci için tek satır:
   A'nın duygusunu bildi mi, B'ninkini bildi mi, aynı/farklıyı bildi mi. */

const EYEBROW = { fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase', color:'#6E6E6E', fontWeight:800 };

// Küçük açılmış kart: üstte duygunun gradyan bandı + adı
function RevealCard({ emo, player, animal, grad }) {
  return (
    <div style={{ flex:1, minWidth:0, display:'flex', flexDirection:'column', alignItems:'center', gap:8, animation:'card-in 0.55s cubic-bezier(0.2,0.8,0.2,1) both' }}>
      <span style={{
        display:'inline-flex', alignItems:'center', gap:5, maxWidth:'100%',
        background:grad, borderRadius:100, padding:'5px 12px 5px 8px',
        boxShadow:'0 4px 12px -4px rgba(0,0,0,0.25)',
        color:'#fff', fontWeight:900, fontSize:13, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
      }}><span style={{ fontSize:15 }}>{animal}</span>{player.name}</span>
      <div style={{
        width:'100%', maxWidth:150, aspectRatio:'5/4', borderRadius:18, background:'#fff', overflow:'hidden',
        boxShadow:'0 18px 36px -14px rgba(0,0,0,0.3)', display:'flex', flexDirection:'column',
      }}>
        <div style={{ flex:'0 0 62%', background:emo.group.grad, display:'flex', alignItems:'center', padding:'0 14px' }}>
          <span style={{ fontWeight:900, fontSize: emo.emotion.length > 10 ? 17 : 21, lineHeight:1.1, color:emo.group.text, textShadow: emo.group.text === 'white' ? '0 1px 2px rgba(0,0,0,0.25)' : 'none' }}>{emo.emotion}</span>
        </div>
        <div style={{ flex:1, display:'flex', alignItems:'center', padding:'0 12px' }}>
          <span style={{ ...EYEBROW, fontSize:10, letterSpacing:'0.08em' }}>{emo.group.emoji} {emo.group.family}</span>
        </div>
      </div>
    </div>
  );
}

function Note({ emo, age }) {
  const note = getEmotionCard(emo.emotion, age);
  if (!note) return null;
  return (
    <div style={{
      display:'flex', gap:12, alignItems:'flex-start',
      background:'#fff', borderRadius:18, padding:'10px 14px',
      border:'1px solid rgba(0,0,0,0.06)', boxShadow:'0 4px 14px -6px rgba(0,0,0,0.12)',
      animation:'pop-in 0.45s cubic-bezier(0.2,0.8,0.2,1) both',
    }}>
      <span style={{ width:6, alignSelf:'stretch', borderRadius:6, background:emo.group.grad, flexShrink:0 }}/>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:8, flexWrap:'wrap' }}>
          <span style={{ fontWeight:900, fontSize:14, color:'#1A1A1A' }}>{emo.emotion}</span>
          <span style={{ ...EYEBROW, fontSize:10 }}>🔍 {STRINGS.roundResult.noteTitle}</span>
        </div>
        <div style={{ fontSize:12.5, lineHeight:1.4, color:'#5A5A5A', fontWeight:600, marginTop:2 }}>{note.not}</div>
      </div>
    </div>
  );
}

export function DuetResult({ players, aIdx, bIdx, data, onConfirm }) {
  const S = STRINGS.duet;
  const [marks, setMarks] = React.useState({}); // { [playerIdx]: { a, b, same } }
  const same = data.a.emotion === data.b.emotion;

  function toggle(idx, key) {
    setMarks(prev => {
      const cur = prev[idx] || {};
      return { ...prev, [idx]: { ...cur, [key]: !cur[key] } };
    });
  }

  function handleConfirm() {
    // Aynı duygu: tek duygu sütunu (+2 bir kez); App iki anlatıcıyı da sayar.
    const res = { a: [], b: [], same: [] };
    Object.keys(marks).forEach(k => {
      const m = marks[k], idx = Number(k);
      if (m.a) res.a.push(idx);
      if (m.b && !same) res.b.push(idx);
      if (m.same) res.same.push(idx);
    });
    onConfirm(res);
  }

  const guessers = players.map((p, i) => ({ ...p, idx: i })).filter(p => p.idx !== aIdx && p.idx !== bIdx);
  const animal = i => PLAYER_ANIMALS[i % PLAYER_ANIMALS.length];
  const grad = i => PLAYER_GRADS[i % PLAYER_GRADS.length];

  const pA = players[aIdx], pB = players[bIdx];
  // Sütunlar: A'nın duygusu, B'nin duygusu (aynıysa tek "Duygu"), aynı/farklı
  const cols = same
    ? [{ key:'a', head:S.colOne, label:'🎯', grad:data.a.group.grad }, { key:'same', head:S.colSame, label:'=', grad:'#1A1A1A' }]
    : [
        { key:'a', head:S.colFor(pA.name), label:animal(aIdx), grad:data.a.group.grad },
        { key:'b', head:S.colFor(pB.name), label:animal(bIdx), grad:data.b.group.grad },
        { key:'same', head:S.colSame, label:'≠', grad:'#1A1A1A' },
      ];
  const CHIP_W = 52;

  // Tahmin hapı: açıkken duygunun gradyanı + ✓
  function chip(on, onClick, label, onGrad, aria) {
    return (
      <button key={aria} onClick={onClick} aria-pressed={on} aria-label={aria} style={{
        width:CHIP_W, height:44, padding:0, borderRadius:100, cursor:'pointer',
        border: on ? 'none' : '1.5px solid rgba(0,0,0,0.1)',
        background: on ? onGrad : '#F4F1EB',
        color: on ? '#fff' : '#A0A0A0',
        fontFamily:'Nunito', fontWeight:900, fontSize:18, lineHeight:1,
        opacity: on ? 1 : 0.7,
        boxShadow: on ? '0 6px 14px -6px rgba(0,0,0,0.35)' : 'none',
        transition:'all 0.18s',
      }}>{on ? '✓' : label}</button>
    );
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', flex:1, minHeight:0, background:'#FAF7F2', overflow:'hidden' }}>
      <div style={{ padding:'calc(env(safe-area-inset-top,0px) + clamp(14px,4vw,22px)) clamp(20px,5vw,28px) 12px', flexShrink:0 }}>
        <div style={{ textAlign:'center', marginBottom:12 }}>
          <span style={{
            display:'inline-block', borderRadius:100, padding:'8px 18px',
            background:'#1A1A1A', color:'#fff', fontWeight:900, fontSize:13, letterSpacing:'0.08em', textTransform:'uppercase',
            boxShadow:'0 8px 20px -8px rgba(0,0,0,0.4)', animation:'pop-in 0.45s cubic-bezier(0.2,0.8,0.2,1) both',
          }}>{same ? S.sameBadge : S.diffBadge}</span>
        </div>
        <div style={{ display:'flex', gap:14, alignItems:'flex-start' }}>
          <RevealCard emo={data.a} player={players[aIdx]} animal={animal(aIdx)} grad={grad(aIdx)} />
          <RevealCard emo={data.b} player={players[bIdx]} animal={animal(bIdx)} grad={grad(bIdx)} />
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:12 }}>
          <Note emo={data.a} age={data.age} />
          {!same && <Note emo={data.b} age={data.age} />}
        </div>
      </div>

      <div style={{ flex:1, minHeight:0, overflowY:'auto', padding:'0 clamp(20px,5vw,28px)' }}>
        {/* Yansıtma sorusu (psikolog): isteğe bağlı, süre yok */}
        <div style={{ textAlign:'center', fontSize:14, fontWeight:800, color:'#1A1A1A', lineHeight:1.35, margin:'2px 0 12px' }}>
          💭 {same ? S.reflectSame : S.reflectDiff}
        </div>
        <div style={{ ...EYEBROW, textAlign:'center', margin:'0 0 4px' }}>{S.whoKnew}</div>
        <div style={{ textAlign:'center', fontSize:12, fontWeight:700, color:'#5A5A5A', marginBottom:8 }}>{S.guessRule}</div>
        {/* Sütun başlıkları */}
        <div style={{ display:'flex', justifyContent:'flex-end', gap:6, padding:'0 13px 6px' }}>
          {cols.map(c => (
            <span key={c.key} style={{ width:CHIP_W, textAlign:'center', fontSize:10, fontWeight:800, color:'#5A5A5A', lineHeight:1.15, overflow:'hidden', textOverflow:'ellipsis' }}>{c.head}</span>
          ))}
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {guessers.map(g => {
            const m = marks[g.idx] || {};
            return (
              <div key={g.idx} style={{
                display:'flex', alignItems:'center', gap:10, padding:'10px 12px',
                background:'#fff', borderRadius:22, border:'1px solid rgba(0,0,0,0.06)',
                boxShadow:'0 4px 14px -6px rgba(0,0,0,0.12)',
              }}>
                <span style={{ width:42, height:42, borderRadius:'50%', background:grad(g.idx), display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>{animal(g.idx)}</span>
                <span style={{ flex:1, minWidth:0, fontWeight:900, fontSize:15, color:'#1A1A1A', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{g.name}</span>
                <div style={{ display:'flex', gap:6, flexShrink:0 }}>
                  {cols.map(c => chip(!!m[c.key], () => toggle(g.idx, c.key), c.label, c.grad, `${g.name}: ${c.head}`))}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign:'center', fontSize:12, fontWeight:700, color:'#5A5A5A', margin:'12px 0 4px' }}>
          {S.legend}
        </div>
        {data.scene && data.scene.groups && (
          <div style={{ display:'flex', justifyContent:'center', margin:'6px 0 12px' }}>
            <ColorDots groups={data.scene.groups} size={10} gap={6} />
          </div>
        )}
      </div>

      <div style={{ padding:'14px clamp(20px,5vw,28px) calc(env(safe-area-inset-bottom,0px) + 20px)', flexShrink:0 }}>
        <button
          onClick={handleConfirm}
          style={{
            width:'100%', fontFamily:'Nunito', fontWeight:900, fontSize:'clamp(14px,4vw,17px)',
            letterSpacing:'0.06em', textTransform:'uppercase', padding:'17px 0', borderRadius:100,
            background:'linear-gradient(135deg,#2ED573 0%,#2E9CFF 50%,#B14AED 100%)', color:'#fff',
            border:'none', cursor:'pointer', boxShadow:'0 10px 28px -6px rgba(80,160,255,0.4)',
            textShadow:'0 1px 4px rgba(0,0,0,0.15)',
          }}
        >{STRINGS.roundResult.confirm}</button>
      </div>
    </div>
  );
}
