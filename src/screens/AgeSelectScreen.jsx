import React from 'react';
import { ChoiceScreen } from './ChoiceScreen';

/* Adım 2/2 — yaş grubu (yalnız Yetişkin ve Genç) */
export function AgeSelectScreen({ onSelect, onBack }) {
  return (
    <ChoiceScreen
      eyebrow="KİM OYNUYOR?"
      title="Yaş Grubu"
      step={1} steps={2}
      onSelect={onSelect} onBack={onBack}
      blobs={['linear-gradient(135deg,#FF6B7A,#FFC93C)', 'linear-gradient(135deg,#3D5AFE,#B14AED)']}
      options={[
        { value: 'adult', emoji: '🎯', title: 'Yetişkin', desc: '18+ yaş',
          grad: 'linear-gradient(145deg,#FF6B7A,#E63946)', shadow: 'rgba(230,57,70,0.45)' },
        { value: 'youth', emoji: '⭐', title: 'Genç',     desc: '13-17 yaş',
          grad: 'linear-gradient(145deg,#3D5AFE,#B14AED)', shadow: 'rgba(61,90,254,0.45)' },
      ]}
    />
  );
}
