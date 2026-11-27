import React from 'react';
import { GROUPS } from '../data/emotions';
import { STRINGS } from '../data/strings';
import { CloseIcon, emoColor } from '../components/shared';

export function EmotionListOverlay({ onClose }) {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setVisible(true), 30); return () => clearTimeout(t); }, []);

  return (
    <div className="dd-overlay" style={{
      zIndex:100, animation:'none',
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      opacity: visible ? 1 : 0,
      transition:'transform 220ms var(--ease), opacity 220ms var(--ease)',
    }}>
      <div style={{ padding:'var(--sp-4) var(--sp-2) var(--sp-2) var(--sp-4)', display:'flex', alignItems:'center', gap:'var(--sp-3)', flexShrink:0 }}>
        <div style={{ flex:1, minWidth:0 }}>
          <div className="dd-h2">{STRINGS.emotionList.title}</div>
          <div className="dd-eyebrow" style={{ marginTop:4 }}>{STRINGS.emotionList.subtitle}</div>
        </div>
        <button className="dd-icon-btn" onClick={onClose} aria-label="Kapat"><CloseIcon /></button>
      </div>

      <div className="dd-body" style={{ paddingBottom:'calc(var(--safe-b) + var(--sp-5))' }}>
        <div className="dd-narrow">
          {GROUPS.map((g, gi) => (
            <section key={gi} style={{ marginBottom:'var(--sp-4)' }}>
              <div className="dd-section-title">
                <span className="dd-swatch" style={{ background: emoColor(g), width:12, height:12 }} />
                <span className="dd-eyebrow" style={{ color:'var(--ink-2)' }}>{g.name} {STRINGS.emotionList.groupSuffix}</span>
              </div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'var(--sp-2)' }}>
                {g.emotions.map((e, ei) => (
                  <span key={ei} className="dd-emo-pill" style={{ borderLeft:`4px solid ${emoColor(g)}` }}>{e}</span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
