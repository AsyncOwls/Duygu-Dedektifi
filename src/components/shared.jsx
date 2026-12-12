import React from 'react';
import { GROUPS } from '../data/emotions';
import { STRINGS } from '../data/strings';

/* ─── RAINBOW RINGS ─────────────────────────────────────────── */
export function RainbowRings({ size = 12 }) {
  return (
    <span style={{
      display:'inline-block', width:size, height:size, borderRadius:'50%',
      background:'#FF4757', flexShrink:0,
      boxShadow:`0 0 0 ${size*0.2}px #FF8C42,0 0 0 ${size*0.4}px #FFC93C,0 0 0 ${size*0.6}px #2ED573,0 0 0 ${size*0.8}px #2E9CFF,0 0 0 ${size*1.0}px #3D5AFE,0 0 0 ${size*1.2}px #B14AED`
    }}/>
  );
}

/* ─── STEP DOTS ─────────────────────────────────────────────── */
function StepDots({ active }) {
  return (
    <div style={{ display:'flex', gap:8, justifyContent:'center', padding:'10px 0 0' }}>
      {[1,2].map(n => (
        <div key={n} style={{
          width:6, height:6, borderRadius:'50%',
          background:'#1A1A1A',
          opacity: active===n ? 1 : 0.18,
          transform: active===n ? 'scale(1.5)' : 'scale(1)',
          transition:'all 0.3s cubic-bezier(0.2,0.8,0.2,1)',
        }}/>
      ))}
    </div>
  );
}

/* ─── DECK VISUAL ───────────────────────────────────────────── */
function DeckVisual({ icon, label, sub, onClick, playerGrad }) {
  const [hovered, setHovered] = React.useState(false);
  const iconBg = playerGrad || 'linear-gradient(135deg,#B14AED,#3D5AFE)';
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position:'relative', width:'min(280px, 72vw)', aspectRatio:'5/7', cursor:'pointer', userSelect:'none' }}
    >
      {[
        { r:-6, tx:-10, ty:6, op:0.45 },
        { r: 4, tx:  8, ty:3, op:0.65 },
      ].map((c,i) => (
        <div key={i} style={{
          position:'absolute', inset:0, borderRadius:20,
          background:'#fff', border:'1px solid rgba(0,0,0,0.07)',
          transform:`rotate(${c.r}deg) translate(${c.tx}px,${c.ty}px)`,
          opacity:c.op,
        }}/>
      ))}
      <div style={{
        position:'absolute', inset:0, borderRadius:20,
        background:'#fff', border:'1px solid rgba(0,0,0,0.06)',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14,
        boxShadow:'0 24px 48px -16px rgba(0,0,0,0.14)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        transition:'transform 0.3s cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        <div style={{
          width:56, height:56, borderRadius:'50%', background:iconBg, color:'#fff',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, fontWeight:900,
          boxShadow:'0 8px 20px -6px rgba(0,0,0,0.25)',
        }}>{icon}</div>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontWeight:900, fontSize:'clamp(16px,4vw,20px)', color:'#1A1A1A', lineHeight:1.1 }}>{label}</div>
          <div style={{ fontSize:9, letterSpacing:'0.25em', color:'#A0A0A0', textTransform:'uppercase', marginTop:8 }}>{sub}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── ICON CHANGE BTN ───────────────────────────────────────── */
export function IconChangeBtn({ onClick, onMouseDown, onTouchStart, style, accentGrad, accentText, invertPress, label }) {
  const [hov, setHov] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);
  const hasAccent = !!accentGrad;
  const bg  = hasAccent ? accentGrad : '#fff';
  const col = hasAccent ? (accentText || '#fff') : '#5A5A5A';
  return (
    <button
      aria-label={label || 'Değiştir'}
      onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => { setHov(false); setPressed(false); }}
      onMouseDown={e => { setPressed(true); onMouseDown && onMouseDown(e); }}
      onMouseUp={() => setPressed(false)}
      onTouchStart={e => { setPressed(true); onTouchStart && onTouchStart(e); }}
      onTouchEnd={() => setPressed(false)}
      style={{
        width:42, height:42, borderRadius:'50%', flexShrink:0,
        background: bg,
        border: hasAccent ? 'none' : '1px solid rgba(0,0,0,0.1)',
        display:'flex', alignItems:'center', justifyContent:'center',
        cursor:'pointer', color: col,
        boxShadow: hov ? '0 6px 16px -4px rgba(0,0,0,0.28)' : '0 3px 8px -3px rgba(0,0,0,0.14)',
        transition: 'transform 0.2s cubic-bezier(0.2,0.8,0.2,1), box-shadow 0.2s',
        transform: pressed ? 'scale(0.84)' : hov ? 'scale(1.06)' : 'scale(1)',
        fontSize:17, lineHeight:1,
        ...style,
      }}
    >↻</button>
  );
}

/* ─── EMOTION CARD ──────────────────────────────────────────── */
function EmotionCard({ emotion, group, onShown, animKey, onRedraw }) {
  const [revealed, setRevealed] = React.useState(true);
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    setEntered(false); setRevealed(true);
    const t = setTimeout(() => { setEntered(true); if (onShown) onShown(); }, 60);
    return () => clearTimeout(t);
  }, [animKey]);
  const fontSize = emotion.length > 10 ? 'clamp(24px,7vw,34px)' : emotion.length > 7 ? 'clamp(30px,9vw,42px)' : 'clamp(36px,11vw,52px)';

  return (
    <div
      onClick={() => setRevealed(r => !r)}
      style={{
        width:'min(280px, 72vw)', aspectRatio:'5/7', borderRadius:24,
        background:group.grad,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        position:'relative', overflow:'hidden',
        boxShadow:'0 32px 64px -24px rgba(0,0,0,0.3)',
        userSelect:'none', cursor:'pointer',
        transform: entered ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.95)',
        opacity: entered ? 1 : 0,
        transition:'transform 0.5s cubic-bezier(0.2,0.8,0.2,1), opacity 0.5s',
      }}
    >
      <div style={{
        color:group.text, fontWeight:900, fontSize, lineHeight:1, textAlign:'center', padding:'0 20px',
        filter: revealed ? 'blur(0)' : 'blur(20px)',
        transition: revealed ? 'filter 0.18s ease-out' : 'filter 0.45s ease-in-out',
      }}>{emotion}</div>

      <div style={{
        position:'absolute', inset:0,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10,
        opacity: revealed ? 0 : 1, transition:'opacity 0.2s', pointerEvents:'none',
      }}>
        <div style={{
          width:40, height:40, borderRadius:'50%',
          border:`1.5px solid ${group.text==='white'?'rgba(255,255,255,0.8)':'rgba(58,42,0,0.6)'}`,
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <div style={{ width:11, height:11, borderRadius:'50%', background:group.text==='white'?'rgba(255,255,255,0.8)':'rgba(58,42,0,0.6)' }}/>
        </div>
        <div style={{
          fontSize:9, letterSpacing:'0.22em', textTransform:'uppercase', textAlign:'center', lineHeight:1.5,
          color:group.text==='white'?'rgba(255,255,255,0.85)':'rgba(58,42,0,0.65)',
        }}>Görmek için<br/>dokun</div>
      </div>

      {onRedraw && (
        <IconChangeBtn
          onClick={e => { e.stopPropagation(); onRedraw(); }}
          onMouseDown={e => e.stopPropagation()}
          onTouchStart={e => { e.stopPropagation(); }}
          style={{ position:'absolute', top:14, right:14 }}
        />
      )}
    </div>
  );
}

/* ─── MINI CHIP ─────────────────────────────────────────────── */
function MiniChip({ emotion, group }) {
  const [revealed, setRevealed] = React.useState(false);
  React.useEffect(() => { setRevealed(false); }, [emotion]);
  return (
    <div
      onClick={() => setRevealed(r => !r)}
      style={{
        borderRadius:20, overflow:'hidden',
        width:'min(280px, 72vw)',
        cursor:'pointer', userSelect:'none',
        boxShadow:`0 2px 8px -4px rgba(0,0,0,0.14)`,
      }}
    >
      <div style={{
        display:'flex', alignItems:'center', gap:12,
        padding:'12px 18px',
        background: group.grad,
        filter: revealed ? 'blur(0)' : 'blur(5px)',
        transition: revealed ? 'filter 0.18s ease-out' : 'filter 0.45s ease-in-out',
        willChange:'filter',
      }}>
        <div style={{
          width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,0.25)', flexShrink:0,
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <div style={{ width:17, height:17, borderRadius:'50%', background:'rgba(255,255,255,0.6)' }}/>
        </div>
        <span style={{
          fontWeight:900, fontStyle:'italic', fontSize:20, color: group.text,
          letterSpacing:'-0.01em', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
          userSelect:'none',
        }}>{emotion}</span>
      </div>
    </div>
  );
}

/* ─── SCENE CARD ────────────────────────────────────────────── */
// group verilmezse bant nötr kalır ve bandLabel gösterilir (İkili Sahne: herkese açık kart, duygu gizli).
// highlightGroup: kendi renginin noktası büyük gösterilsin mi (yalnız kart sahibine).
export function SceneCard({ scene, animKey, displayNum, onChangeScene, onChangeEmotion, group, dark, emotion, width, bandLabel, highlightGroup = true }) {
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    setEntered(false);
    const t = setTimeout(() => setEntered(true), 60);
    return () => clearTimeout(t);
  }, [animKey]);
  const emoFont = emotion && emotion.length > 12 ? 'clamp(24px,6.5vw,31px)'
    : emotion && emotion.length > 8 ? 'clamp(28px,7.5vw,37px)'
    : 'clamp(32px,9vw,44px)';

  // Beyaz alan: sahne metnine göre dinamik tipografi (duygu bandı sabit kalır)
  const bodyLen = (scene && scene.body) ? scene.body.length : 0;
  const tier = bodyLen <= 35 ? 0 : bodyLen <= 60 ? 1 : bodyLen <= 95 ? 2 : 3;
  const bodyFont   = ['clamp(22px,6.4vw,28px)','clamp(19px,5.4vw,24px)','clamp(16px,4.6vw,20px)','clamp(13.5px,4vw,16.5px)'][tier];
  const bodyLH     = [1.42, 1.36, 1.3, 1.26][tier];
  const contentGap = ['clamp(15px,3.8vw,20px)','clamp(12px,3vw,15px)','clamp(9px,2.3vw,12px)','clamp(7px,1.8vw,9px)'][tier];
  const qFont      = ['clamp(16px,5vw,20px)','clamp(15px,4.5vw,18px)','clamp(14px,4.1vw,16px)','clamp(13px,3.7vw,14.5px)'][tier];
  const qLH        = [1.5, 1.44, 1.38, 1.34][tier];

  // Soru aynen kalır — sesli okunduğu için duygu adı yazılmaz (gizli kalsın).
  const questionText = (scene && scene.question) ? scene.question : '';
  return (
    <div style={{
      width: width || 'min(280px, 72vw)', aspectRatio:'5/8.4',
      borderRadius:24, flexShrink:0,
      background: dark ? '#1A1A1A' : '#fff',
      boxShadow:'0 48px 96px -24px rgba(0,0,0,0.32), 0 16px 32px -12px rgba(0,0,0,0.12)',
      display:'flex', flexDirection:'column',
      position:'relative', overflow:'hidden',
      transform: entered ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.95)',
      opacity: entered ? 1 : 0,
      transition:'transform 0.5s cubic-bezier(0.2,0.8,0.2,1), opacity 0.5s',
    }}>
      {/* ÜST band: duygu kartı — görünür, sola hizalı, sabit yükseklik */}
      <div style={{
        flex:'0 0 auto', position:'relative',
        height:'clamp(104px,25vw,128px)',
        background: group ? group.grad : '#F7F4EE',
        padding:'0 clamp(22px,6vw,30px)',
        borderRadius:'24px 24px 0 0',
        display:'flex', alignItems:'center', justifyContent:'flex-start',
      }}>
        <span style={{
          fontWeight:900,
          fontSize: group ? emoFont : 'clamp(20px,5.6vw,26px)', lineHeight:1.15,
          letterSpacing:'-0.01em',
          color: group ? group.text : '#5A5A5A',
          textShadow: group && group.text === 'white' ? '0 1px 2px rgba(0,0,0,0.25)' : 'none',
          wordBreak:'break-word', textAlign:'left',
        }}>{group ? emotion : bandLabel}</span>
        {onChangeEmotion && (
          <IconChangeBtn
            label="Duyguyu değiştir"
            onClick={onChangeEmotion}
            style={{ position:'absolute', top:'clamp(14px,3.5vw,20px)', right:'clamp(14px,3.5vw,20px)' }}
          />
        )}
      </div>

      <div style={{
        margin:'0 clamp(22px,6vw,30px)',
        height:1,
        background: dark ? 'rgba(0,0,0,0.07)' : 'rgba(0,0,0,0.08)',
        flex:'0 0 auto',
      }}/>

      {/* ALT beyaz alan: sahne metni + soru */}
      <div style={{
        flex:1, position:'relative', minHeight:0, overflow:'hidden',
        padding:'clamp(20px,4.5vw,26px) clamp(22px,6vw,30px) clamp(12px,3vw,16px)',
        display:'flex', flexDirection:'column',
      }}>
        <div style={{
          position:'absolute', top:'clamp(12px,3vw,16px)', left:'clamp(16px,4vw,22px)',
          fontSize:8, letterSpacing:'0.28em', color: dark ? 'rgba(255,255,255,0.2)' : '#D0D0D0', textTransform:'uppercase', fontWeight:700,
        }}>
          {displayNum ? '№' + String(displayNum).padStart(2,'0') : ''}
        </div>

        {/* Ana içerik — dikey ortalı */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', gap:contentGap }}>
          {/* Birincil okuma: sahne anlatısı */}
          <p style={{
            fontSize:bodyFont,
            lineHeight:bodyLH,
            color: dark ? '#fff' : '#1A1A1A',
            fontWeight:700,
            margin:0,
            letterSpacing:'-0.015em',
          }}>
            {scene.body}
          </p>
          {questionText && <React.Fragment>
          {/* Renk kodlu ayraç — sahneden soruya geçiş */}
          <div style={{
            width:30, height:3, borderRadius:3, flexShrink:0,
            background: group ? group.grad : (dark ? 'rgba(255,255,255,0.25)' : '#E2DED6'),
            opacity:0.9,
          }}/>
          {/* İkincil okuma: yansıtma sorusu */}
          <p style={{
            fontWeight:600,
            fontStyle:'italic',
            fontSize:qFont,
            lineHeight:qLH,
            letterSpacing:'0',
            color: dark ? 'rgba(255,255,255,0.62)' : '#7C7C7C',
            margin:0,
          }}>
            {questionText}
          </p>
          </React.Fragment>}
        </div>

        {/* Alt satır: renk noktaları (sol) + sahne ↻ (sağ, üstteki ↻ ile aynı sağ kenar) */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, marginTop:'clamp(8px,2vw,12px)', marginRight:'calc(clamp(14px,3.5vw,20px) - clamp(22px,6vw,30px))', flexShrink:0 }}>
          <div style={{ display:'flex', gap:7, alignItems:'center' }}>
            {scene.groups && scene.groups.map(key => {
              const g = (typeof GROUPS !== 'undefined') && GROUPS.find(x => x.key === key);
              if (!g) return null;
              const active = highlightGroup && group && key === group.key;
              return <span key={key} title={g.family} aria-label={g.family} style={{
                width: active ? 15 : 11, height: active ? 15 : 11,
                borderRadius:'50%', background:g.grad, flexShrink:0,
                boxShadow: active
                  ? `0 0 0 2px ${dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.08)'}, 0 1px 3px rgba(0,0,0,0.22)`
                  : '0 1px 2px rgba(0,0,0,0.12)',
                transition:'all 0.2s',
              }}/>;
            })}
          </div>
          {onChangeScene && (
            <IconChangeBtn
              label="Sahneyi değiştir"
              onClick={onChangeScene}
              accentGrad={group && group.grad}
              accentText={dark ? '#1A1A1A' : (group && group.text)}
              invertPress={dark}
              style={{ flexShrink:0 }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── BTN ───────────────────────────────────────────────────── */
function Btn({ children, onClick, ghost, disabled }) {
  const [hov, setHov] = React.useState(false);
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:'Nunito', fontWeight:900, cursor: disabled ? 'default' : 'pointer',
        fontSize:15, letterSpacing:'0.06em', textTransform:'uppercase',
        padding:'16px 28px', borderRadius:100,
        background: disabled ? '#E8E6E1' : ghost ? 'transparent' : '#1A1A1A',
        color: disabled ? '#B0A898' : ghost ? '#5A5A5A' : '#fff',
        border: ghost ? '1px solid rgba(0,0,0,0.13)' : 'none',
        transform: (!disabled && hov) ? 'translateY(-2px)' : 'translateY(0)',
        transition:'transform 0.2s, box-shadow 0.2s',
        boxShadow: (!disabled && hov && !ghost) ? '0 8px 20px -6px rgba(0,0,0,0.35)' : 'none',
      }}
    >{children}</button>
  );
}

/* ─── AGE TOGGLE ────────────────────────────────────────────── */
function AgeToggle({ isYouth, onChange }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:10,
      background:'#fff', borderRadius:100,
      padding:'6px 14px 6px 10px',
      border:'1px solid rgba(0,0,0,0.08)',
      boxShadow:'0 2px 8px -3px rgba(0,0,0,0.1)',
      cursor:'pointer', userSelect:'none',
    }} onClick={() => onChange(!isYouth)}>
      <div style={{
        position:'relative', width:36, height:20, borderRadius:100,
        background: isYouth ? '#3D5AFE' : '#1A1A1A',
        transition:'background 0.25s',
        flexShrink:0,
      }}>
        <div style={{
          position:'absolute', top:3, left: isYouth ? 19 : 3,
          width:14, height:14, borderRadius:'50%', background:'#fff',
          transition:'left 0.25s cubic-bezier(0.2,0.8,0.2,1)',
          boxShadow:'0 1px 4px rgba(0,0,0,0.2)',
        }}/>
      </div>
      <span style={{
        fontSize:11, fontWeight:800, letterSpacing:'0.08em',
        color: isYouth ? '#3D5AFE' : '#1A1A1A',
        transition:'color 0.25s',
      }}>{isYouth ? STRINGS.scene.ageYouth : STRINGS.scene.ageAdult}</span>
    </div>
  );
}

/* ─── TURN HEADER (shared by EmotionScreen + SceneScreen) ───── */
export function TurnHeader({ playerName, playerGrad, playerAnimal, onScoreOpen, onListOpen, onHome, onSettingsOpen, groupName }) {
  return (
    <div style={{ padding:'calc(env(safe-area-inset-top,0px) + clamp(8px,2.5vw,12px)) clamp(12px,4vw,20px) 0', display:'flex', alignItems:'center', justifyContent:'space-between', position:'relative' }}>
      <button onClick={onHome} aria-label="Geri" style={{
        width:44, height:44, borderRadius:'50%', background:'#fff', border:'1px solid rgba(0,0,0,0.08)',
        display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        boxShadow:'0 4px 12px -4px rgba(0,0,0,0.1)', flexShrink:0, zIndex:1,
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M6 2L1 7L6 12" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="1" y1="7" x2="13" y2="7" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {playerName && (
        <div style={{
          position:'absolute', left:'50%', transform:'translateX(-50%)',
          display:'inline-flex', flexDirection:'column', alignItems:'center', gap:2,
          // Oyuncu rengi yalnız kenarda: aile renkleriyle karışmasın
          border:'3px solid transparent', background:`linear-gradient(#fff,#fff) padding-box, ${playerGrad || '#1A1A1A'} border-box`,
          borderRadius:16, padding:'5px 13px 6px 9px',
          boxShadow:'0 4px 14px -6px rgba(0,0,0,0.25)',
          maxWidth:'58%',
        }}>
          {groupName && (
            <span style={{ fontFamily:'Nunito', fontWeight:800, fontSize:9, letterSpacing:'0.18em', textTransform:'uppercase', color:'#6E6E6E', lineHeight:1 }}>
              {groupName}
            </span>
          )}
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ fontSize:18, lineHeight:1, flexShrink:0 }}>{playerAnimal}</span>
            <span style={{ fontFamily:'Nunito', fontWeight:900, fontSize:'clamp(13px,3.8vw,16px)', letterSpacing:'-0.01em', color:'#1A1A1A', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{playerName}</span>
          </div>
        </div>
      )}

      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
        <button onClick={onScoreOpen} aria-label="Skor" style={{
          width:44, height:44, borderRadius:'50%', background:'#fff', border:'1px solid rgba(0,0,0,0.08)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
          boxShadow:'0 4px 12px -4px rgba(0,0,0,0.1)', flexShrink:0,
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="8" width="3" height="7" rx="1" fill="#1A1A1A"/>
            <rect x="6" y="4" width="3" height="11" rx="1" fill="#1A1A1A"/>
            <rect x="11" y="1" width="3" height="14" rx="1" fill="#1A1A1A"/>
          </svg>
        </button>
        {onSettingsOpen && (
          <button onClick={onSettingsOpen} style={{
            width:44, height:44, borderRadius:'50%', background:'#fff', border:'1px solid rgba(0,0,0,0.08)',
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
            boxShadow:'0 4px 12px -4px rgba(0,0,0,0.1)', flexShrink:0,
          }}>
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="2.4" stroke="#1A1A1A" strokeWidth="1.5"/>
              <path d="M9 1.5V3M9 15v1.5M1.5 9H3M15 9h1.5M3.7 3.7l1.06 1.06M13.24 13.24l1.06 1.06M3.7 14.3l1.06-1.06M13.24 4.76l1.06-1.06" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
        <button onClick={onListOpen} aria-label="Duygu havuzu" style={{
          width:44, height:44, borderRadius:'50%', background:'#fff', border:'1px solid rgba(0,0,0,0.08)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
          boxShadow:'0 4px 12px -4px rgba(0,0,0,0.1)', flexShrink:0,
        }}>
          <RainbowRings size={10} />
        </button>
      </div>
    </div>
  );
}

/* ─── RENK NOKTALARI: sahnede çıkabilecek duygu aileleri ───────
   Geri sayım örtüsünde ve sonuç ekranında kullanılır. */
// labels: noktanın altına aile adı (renk körü oyuncular için ikinci ipucu)
export function ColorDots({ groups, size = 11, gap = 7, outline, labels }) {
  return (
    <div style={{ display:'flex', gap, alignItems: labels ? 'flex-start' : 'center', justifyContent:'center' }}>
      {(groups || []).map(key => {
        const g = GROUPS.find(x => x.key === key);
        if (!g) return null;
        const dot = <span title={g.family} aria-label={g.family} style={{
          width:size, height:size, borderRadius:'50%', background:g.grad, flexShrink:0,
          border: outline || 'none', boxSizing:'content-box',
          boxShadow:'0 1px 3px rgba(0,0,0,0.18)',
        }}/>;
        if (!labels) return <React.Fragment key={key}>{dot}</React.Fragment>;
        return (
          <span key={key} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, minWidth:size + 18 }}>
            {dot}
            <span style={{ fontFamily:'Nunito', fontWeight:800, fontSize:11, color:'#3A3A3A', lineHeight:1 }}>{g.family.replace(' Ailesi', '')}</span>
          </span>
        );
      })}
    </div>
  );
}

/* ─── SÜZÜLEN RENK BALONCUKLARI (salla ekranı + kart arka planı) ─── */
var FLOAT_BUBBLES = [
  { c:'#FF6B7A', x:'10%', y:'16%', s:58, d:'0s',   dur:'4.6s' },
  { c:'#FF8C42', x:'80%', y:'12%', s:42, d:'0.7s', dur:'5.3s' },
  { c:'#FFC93C', x:'86%', y:'58%', s:64, d:'1.2s', dur:'4.9s' },
  { c:'#2ED573', x:'6%',  y:'62%', s:48, d:'0.4s', dur:'5.7s' },
  { c:'#2E9CFF', x:'18%', y:'86%', s:38, d:'1.0s', dur:'4.3s' },
  { c:'#B14AED', x:'74%', y:'84%', s:52, d:'1.5s', dur:'5.1s' },
];
export function FloatingBubbles() {
  return (
    <React.Fragment>
      {FLOAT_BUBBLES.map((b, i) => (
        <span key={i} style={{
          position:'absolute', left:b.x, top:b.y, width:b.s, height:b.s,
          borderRadius:'50%', background:b.c, opacity:0.15, filter:'blur(1px)',
          pointerEvents:'none', zIndex:0,
          animation:`float-y ${b.dur} ease-in-out ${b.d} infinite`,
        }}/>
      ))}
    </React.Fragment>
  );
}

/* ─── DÜĞMELER (ilk versiyon): koyu pill ana düğme + beyaz pill ikincil ─── */
export function PillButton({ children, onClick, disabled, light, style }) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        width:'100%', maxWidth:360, height:56, borderRadius:100, border:'none',
        cursor: disabled ? 'default' : 'pointer',
        fontFamily:'Nunito', fontWeight:900, fontSize:15, letterSpacing:'0.06em', textTransform:'uppercase',
        background: disabled ? '#E8E6E1' : light ? '#fff' : '#1A1A1A',
        color: disabled ? '#B0A898' : light ? '#1A1A1A' : '#fff',
        boxShadow: disabled ? 'none' : '0 12px 28px -10px rgba(0,0,0,0.4)',
        transition:'transform 0.15s, box-shadow 0.15s',
        ...style,
      }}
    >{children}</button>
  );
}
