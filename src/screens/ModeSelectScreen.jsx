import React from 'react';
import { ChoiceScreen } from './ChoiceScreen';

/* Adım 1/2 — Grup / Bireysel */
export function ModeSelectScreen({ onSelect, onBack }) {
  return (
    <ChoiceScreen
      eyebrow="NASIL OYNUYORSUNUZ?"
      title="Oyun Modu"
      step={0} steps={2}
      onSelect={onSelect} onBack={onBack}
      options={[
        { value: 'group', emoji: '👥', title: 'Grup',     desc: 'Takımlar birbirine karşı',
          grad: 'linear-gradient(145deg,#FF6B7A,#FF8C42)', shadow: 'rgba(255,107,122,0.5)' },
        { value: 'solo',  emoji: '🧑', title: 'Bireysel', desc: 'Herkes kendine oynar',
          grad: 'linear-gradient(145deg,#3D5AFE,#B14AED)', shadow: 'rgba(61,90,254,0.5)' },
      ]}
    />
  );
}

/* Klasik / İkili Sahne seçimi — şu an akışta kullanılmıyor (yeni oyunlar hep
   İkili Sahne). Klasik modu yeniden açmak için App.jsx'te modeSelect ile
   ageSelect arasına 'playStyle' ekranı olarak eklenebilir. */
export function PlayStyleScreen({ onSelect, onBack, step = 1, steps = 3 }) {
  return (
    <ChoiceScreen
      eyebrow="NE OYNUYORUZ?"
      title="Oyun Tarzı"
      step={step} steps={steps}
      onSelect={onSelect} onBack={onBack}
      blobs={['linear-gradient(135deg,#FFC93C,#FF8C42)', 'linear-gradient(135deg,#2ED573,#2E9CFF)']}
      options={[
        { value: 'classic', emoji: '🎭', title: 'Klasik',      desc: 'Bir kişi anlatır, herkes tahmin eder',
          grad: 'linear-gradient(145deg,#FFC93C,#FF8C42)', shadow: 'rgba(255,140,66,0.5)' },
        { value: 'duet',    emoji: '👯', title: 'İkili Sahne', desc: 'İki kişi aynı olayı yaşar · aynı mı farklı mı?',
          grad: 'linear-gradient(145deg,#2ED573,#2E9CFF)', shadow: 'rgba(46,156,255,0.5)' },
      ]}
    />
  );
}
