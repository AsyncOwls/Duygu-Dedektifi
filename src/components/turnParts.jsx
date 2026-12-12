import React from 'react';
import { IS_IOS } from '../data/players';
import { STRINGS } from '../data/strings';
import { FloatingBubbles, ColorDots } from './shared';

/* ─── TUR PARÇALARI (ilk versiyon tasarımı) ────────────────────
   Klasik ve İkili Sahne turları ortak kullanır: salla/dokun ekranı,
   gradyan sayaç + Tamamla, 3-2-1 geri sayım ve "Süre Doldu" örtüleri. */

// Gradyandan ilk düz renk (örtü ve gölgeler için)
export function gradColor(grad, fallback = '#1A1A1A') {
  return (grad && (grad.match(/#[0-9A-Fa-f]{6}/) || [])[0]) || fallback;
}

export function ShakePrompt({ playerGrad, playerAnimal, onDraw, title, sub, emoji = '📱', tapLabel, still }) {
  const [pressed, setPressed] = React.useState(false);
  const grad = playerGrad || 'linear-gradient(135deg,#B14AED,#3D5AFE)';
  return (
    <div
      onClick={onDraw}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        position:'relative', flex:1, width:'100%', overflow:'hidden',
        cursor:'pointer', userSelect:'none',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        gap:'clamp(8px,2.5vw,16px)',
      }}
    >
      {/* Süzülen renk çemberleri */}
      <FloatingBubbles />

      {/* Kahraman: oynayan telefon + genişleyen halkalar */}
      <div style={{
        position:'relative', display:'flex', alignItems:'center', justifyContent:'center',
        width:'clamp(150px,42vw,180px)', height:'clamp(150px,42vw,180px)',
        transform: pressed ? 'scale(0.92)' : 'scale(1)', transition:'transform 0.2s cubic-bezier(0.2,0.8,0.2,1)',
        zIndex:1,
      }}>
        {[0,1,2].map(i => (
          <span key={i} style={{
            position:'absolute', width:'100%', height:'100%', borderRadius:'50%',
            border:'2px solid rgba(120,120,140,0.18)',
            animation:`pulse-ring 2.4s ease-out ${i*0.8}s infinite`,
            pointerEvents:'none',
          }}/>
        ))}
        <div style={{
          width:'clamp(116px,32vw,140px)', height:'clamp(116px,32vw,140px)',
          borderRadius:'50%', background:grad,
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 22px 50px -12px rgba(0,0,0,0.34)',
          animation: (pressed || still) ? 'none' : (IS_IOS ? 'twist 2s ease-in-out infinite' : 'shake-wiggle 1.5s ease-in-out infinite'),
        }}>
          <span style={{ fontSize:'clamp(50px,14vw,64px)', lineHeight:1, filter:'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}>{emoji}</span>
        </div>
      </div>

      {/* Başlık: gökkuşağı */}
      <div style={{ textAlign:'center', padding:'0 20px', zIndex:1, animation:'pop-in 0.5s cubic-bezier(0.2,0.8,0.2,1) both' }}>
        <div style={{
          fontWeight:900, fontSize:'clamp(28px,8.5vw,42px)', lineHeight:1.05, letterSpacing:'-0.025em',
          background:'linear-gradient(120deg,#FF6B7A,#FF8C42,#FFC93C,#2ED573,#2E9CFF,#B14AED)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
        }}>{title || (IS_IOS ? STRINGS.turn.rotateTitle : STRINGS.turn.shakeTitle)}</div>
        <div style={{ fontSize:'clamp(13px,3.8vw,15px)', color:'#8A8A8A', marginTop:10, fontWeight:700 }}>
          {sub || STRINGS.turn.shakeSub}
        </div>
      </div>

      {/* Dokun ipucu — zıplayan hap (her iki platformda yedek) */}
      <div style={{
        marginTop:'clamp(4px,1.5vw,10px)', zIndex:1,
        display:'inline-flex', alignItems:'center', gap:9,
        background:'#fff', borderRadius:100, padding:'13px 24px',
        boxShadow:'0 10px 26px -8px rgba(0,0,0,0.2)',
        animation:'bob 1.9s ease-in-out infinite',
      }}>
        <span style={{ fontSize:19, lineHeight:1 }}>👆</span>
        <span style={{ fontWeight:800, fontSize:'clamp(14px,4vw,16px)', color:'#1A1A1A', letterSpacing:'0.01em' }}>
          {tapLabel || STRINGS.turn.shakeTap}
        </span>
      </div>
    </div>
  );
}

/* Alt bar: gradyan sayaç hapı + beyaz "Tamamla" hapı */
export function TimerBar({ timeLeft, grad, finishLabel, onFinish, width = 'min(280px, 72vw)' }) {
  const isUrgent = timeLeft <= 10;
  const timeStr = `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`;
  const color = gradColor(grad);
  return (
    <div style={{ width, height:52, display:'flex', gap:10 }}>
      <div role="timer" style={{
        flex:1, height:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10,
        background: isUrgent ? 'linear-gradient(135deg,#FF3B30,#FF6B35)' : (grad || '#1A1A1A'),
        borderRadius:100, transition:'background 0.6s',
        boxShadow: isUrgent ? '0 6px 18px -4px rgba(255,59,48,0.55)' : `0 6px 20px -6px ${color}99`,
      }}>
        <span style={{ fontSize:22, lineHeight:1 }}>⏳</span>
        <span style={{ fontFamily:'Nunito', fontWeight:900, fontSize:20, letterSpacing:'-0.01em', color:'#fff', fontVariantNumeric:'tabular-nums' }}>{timeStr}</span>
      </div>
      <button onClick={onFinish} style={{
        height:'100%', flexShrink:0, padding:'0 22px',
        display:'flex', alignItems:'center', justifyContent:'center', gap:7,
        background:'#fff', color:'#1A1A1A',
        border:'1px solid rgba(0,0,0,0.08)', borderRadius:100, cursor:'pointer',
        fontFamily:'Nunito', fontWeight:900, fontSize:15, letterSpacing:'-0.01em',
        boxShadow:'0 6px 18px -8px rgba(0,0,0,0.25)',
      }}>{finishLabel}</button>
    </div>
  );
}

/* Ana eylem hapı (Başla, Gördüm ...) — gradyan, kart genişliğinde */
export function GradPill({ children, onClick, grad, textColor = '#fff', width = 'min(280px, 72vw)' }) {
  const color = gradColor(grad);
  return (
    <button onClick={onClick} style={{
      width, height:52, borderRadius:100, border:'none', cursor:'pointer',
      background: grad || '#1A1A1A', color: textColor,
      fontFamily:'Nunito', fontWeight:900, fontSize:16, letterSpacing:'-0.01em',
      boxShadow:`0 6px 20px -6px ${color}99`,
    }}>{children}</button>
  );
}

/* Alt bar kabı */
export function BottomBar({ children }) {
  return (
    <div style={{
      padding:'12px clamp(16px,5vw,24px) calc(env(safe-area-inset-bottom,0px) + 16px)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10,
      borderTop:'1px solid rgba(0,0,0,0.06)', background:'#FAF7F2', flexShrink:0,
    }}>{children}</div>
  );
}

/* 3-2-1 geri sayım: renkli örtü, pump halkaları; altında sahnede çıkabilecek renkler */
export function CountdownCover({ count, color, groups, caption, labels }) {
  return (
    <div style={{
      position:'absolute', inset:0, zIndex:20,
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18,
      background: color + 'D9', backdropFilter:'blur(4px)', WebkitBackdropFilter:'blur(4px)',
    }}>
      <div key={count} style={{
        position:'relative', display:'flex', alignItems:'center', justifyContent:'center',
        width:'clamp(200px,62vw,300px)', height:'clamp(200px,62vw,300px)',
      }}>
        {[0, 0.25].map((d, i) => (
          <span key={i} style={{
            position:'absolute', width:'100%', height:'100%', borderRadius:'50%',
            border:'4px solid rgba(255,255,255,0.7)',
            animation:`count-ring 1s ease-out ${d}s both`,
          }}/>
        ))}
        <span style={{
          fontFamily:'Nunito', fontWeight:900, lineHeight:1, color:'#fff',
          fontSize:'clamp(120px,40vw,200px)', textShadow:'0 8px 30px rgba(0,0,0,0.25)',
          animation:'count-pump 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        }}>{count}</span>
      </div>
      {groups && groups.length > 0 && (
        <div style={{
          display:'flex', flexDirection:'column', alignItems:'center', gap:10,
          background:'rgba(255,255,255,0.95)', borderRadius: labels ? 24 : 100, padding:'12px 22px',
          boxShadow:'0 12px 32px -8px rgba(0,0,0,0.28)',
          animation:'pop-in 0.5s cubic-bezier(0.2,0.8,0.2,1) both',
        }}>
          <ColorDots groups={groups} size={20} gap={10} labels={labels} />
          {caption && <span style={{ fontFamily:'Nunito', fontWeight:800, fontSize:12, letterSpacing:'0.04em', color:'#5A5A5A' }}>{caption}</span>}
        </div>
      )}
    </div>
  );
}

/* Süre doldu örtüsü */
export function TimeUpCover({ color, buttonLabel, onContinue }) {
  return (
    <div style={{
      position:'absolute', inset:0, zIndex:20,
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:28,
      background: color + 'D9', backdropFilter:'blur(4px)', WebkitBackdropFilter:'blur(4px)',
    }}>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:14 }}>
        <span style={{ fontSize:80, lineHeight:1, animation:'count-pump 0.6s cubic-bezier(0.2,0.8,0.2,1) both' }}>⏳</span>
        <span style={{
          fontFamily:'Nunito', fontWeight:900, fontSize:'clamp(30px,9vw,44px)', color:'#fff', letterSpacing:'-0.02em',
          textShadow:'0 4px 20px rgba(0,0,0,0.25)', animation:'pop-in 0.5s cubic-bezier(0.2,0.8,0.2,1) both',
        }}>Süre Doldu!</span>
      </div>
      <button onClick={onContinue} style={{
        fontFamily:'Nunito', fontWeight:900, fontSize:16, letterSpacing:'0.04em',
        padding:'16px 52px', borderRadius:100, background:'#fff', color:'#1A1A1A',
        border:'none', cursor:'pointer', boxShadow:'0 12px 32px -8px rgba(0,0,0,0.28)',
        animation:'pop-in 0.5s 0.15s cubic-bezier(0.2,0.8,0.2,1) both',
      }}>{buttonLabel}</button>
    </div>
  );
}
