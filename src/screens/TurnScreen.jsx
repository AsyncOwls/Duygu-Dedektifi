import React from 'react';
import { GROUPS } from '../data/emotions';
import { IS_IOS } from '../data/players';
import { STRINGS } from '../data/strings';
import { getEmotionCard, isPlayable } from '../data/emotionCards';
import { TurnHeader, IconChangeBtn, PlayingCard, CardBack, emoColor, onEmo } from '../components/shared';

/* ─── TURN SCREEN ───────────────────────────────────────────────
   Telefon sallanınca (veya dokununca) oyunda daha önce çıkmamış bir duygu
   çekilir. Oyuncu kartın 5 öğesinden 3'ünü seçer, sayaç boyunca bu üçünü
   birbirine bağlayan bir hikâye anlatır. (Sahne kartı yok.) */

var ALL_EMOTIONS = GROUPS.flatMap(g => g.emotions.map(e => ({ emotion: e, group: g })));

// Hareket izni — bir kez verilince oturum boyu hatırlanır (TurnScreen her turda remount olur).
var MOTION_NEEDS_PERMISSION = typeof DeviceMotionEvent !== 'undefined'
  && typeof DeviceMotionEvent.requestPermission === 'function';
var motionGranted = !MOTION_NEEDS_PERMISSION; // Android/masaüstü: izne gerek yok

// iOS 13+ izin akışı — mutlaka bir kullanıcı hareketinden (tap) çağrılmalı.
// Hem hareket (Android sallama) hem yönelim (iOS döndürme) izni istenir.
export function ensureMotionPermission() {
  if (motionGranted) return Promise.resolve(true);
  var reqs = [];
  if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function')
    reqs.push(DeviceMotionEvent.requestPermission().catch(() => 'denied'));
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function')
    reqs.push(DeviceOrientationEvent.requestPermission().catch(() => 'denied'));
  if (!reqs.length) { motionGranted = true; return Promise.resolve(true); }
  return Promise.all(reqs)
    .then(res => { motionGranted = res.some(r => r === 'granted'); return motionGranted; })
    .catch(() => false);
}

// iOS haptik hile'si: <input type="checkbox" switch> toggle'ı sistem haptiği verir (iOS 17.4+).
var _hapticSwitch = null;
function iosHaptic() {
  try {
    if (!_hapticSwitch) {
      var label = document.createElement('label');
      label.setAttribute('aria-hidden', 'true');
      label.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
      var inp = document.createElement('input');
      inp.type = 'checkbox';
      inp.setAttribute('switch', '');
      label.appendChild(inp);
      document.body.appendChild(label);
      _hapticSwitch = inp;
    }
    _hapticSwitch.click(); // toggle → haptik
  } catch (e) {}
}

// Titreşim — Android: Vibration API; iOS: switch haptik hile'si.
function haptic(pattern) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(pattern); } catch (e) {}
  }
  if (IS_IOS) iosHaptic();
}

// Bu yaş kategorisinde oynanabilir, mümkünse oyunda henüz çıkmamış bir duygu.
function pickEmotion(age, usedKeys, excludeEmotion) {
  let pool = ALL_EMOTIONS.filter(it => isPlayable(it.emotion, age) && it.emotion !== excludeEmotion);
  if (!pool.length) pool = ALL_EMOTIONS.slice();
  const fresh = pool.filter(it => usedKeys.indexOf(it.emotion) === -1);
  if (fresh.length) pool = fresh;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ─── KELİME KARTI ───
   Oyun kartı: köşe indeksleri, ortada duygu adı, altında öğeler.
   picking: 5 öğe gösterilir, oyuncu 3'üne dokunur (seçilenler duygunun renginde).
   değilse: yalnız seçilen 3 öğe büyük yazılır — sayaç boyunca hikâyenin iskeleti. */
function WordCard({ emotion, group, card, picks, picking, onToggle, onChangeEmotion, flipKey }) {
  const full = picks.length >= 3;
  const shown = picking ? card.kelimeler.map((w, i) => i) : picks.slice().sort((a, b) => a - b);
  return (
    <PlayingCard
      flipKey={flipKey}
      group={group}
      emotion={emotion}
      label={picking ? STRINGS.turn.pickTitle : STRINGS.turn.storyTitle}
      action={picking ? <IconChangeBtn onClick={onChangeEmotion} /> : null}
    >
      {shown.map((i, n) => {
        if (!picking) {
          return (
            <React.Fragment key={i}>
              {n > 0 && <span className="dd-story-dot" style={{ background: emoColor(group) }} />}
              <div className="dd-story-word">{card.kelimeler[i]}</div>
            </React.Fragment>
          );
        }
        const sel = picks.includes(i);
        return (
          <button
            key={i}
            className={'dd-word' + (full && !sel ? ' is-dim' : '')}
            onClick={() => onToggle(i)}
            aria-pressed={sel}
            style={sel ? { background: emoColor(group), color: onEmo(group) } : undefined}
          >{card.kelimeler[i]}</button>
        );
      })}
    </PlayingCard>
  );
}

/* ─── BEKLEME: kapalı deste — salla/döndür ya da desteye dokun ─── */
function ShakePrompt({ onDraw }) {
  return (
    <div
      onClick={onDraw}
      className="dd-center enter"
      style={{ flex:1, width:'100%', gap:'var(--sp-5)', cursor:'pointer', padding:'var(--sp-4)' }}
    >
      <CardBack style={{ '--card-w':'min(200px, 52vw, calc((100dvh - 360px) * 0.714))' }}>📱</CardBack>
      <div className="dd-heading-block">
        <div className="dd-title">{IS_IOS ? STRINGS.turn.rotateTitle : STRINGS.turn.shakeTitle}</div>
        <div className="dd-sub">{STRINGS.turn.shakeSub}</div>
        <div className="dd-muted" style={{ marginTop:'var(--sp-1)' }}>👆 {STRINGS.turn.shakeTap}</div>
      </div>
    </div>
  );
}

export function TurnScreen({ playerName, playerGrad, playerAnimal, initialAge, allowAgeSwitch, onEmotionDrawn, onTurnEnd, onEmotionUsed, usedEmotions, onListOpen, onScoreOpen, onHome, timerDuration, vibrationEnabled, settings, onSettingsChange, groupName }) {
  /* ── Durum ── */
  const age = initialAge || 'yetiskin';   // 'cocuk' | 'genc' | 'yetiskin'
  const isYouth = age === 'genc';          // genç: koyu kart
  const [phase, setPhase] = React.useState('idle'); // 'idle' | 'revealed'
  const [emo, setEmo] = React.useState(null);        // { emotion, group }
  const [timeUp, setTimeUp] = React.useState(false);
  const emotion = emo && emo.emotion;
  const group = emo && emo.group;

  /* ── Kelime kartı: önce 5 öğeden 3'ü seçilir, sonra sayaç ── */
  const [picking, setPicking] = React.useState(false);
  const [picks, setPicks] = React.useState([]);   // seçilen öğelerin indeksleri (0-4)
  const [cardIdx, setCardIdx] = React.useState(0); // duygunun kartlarından hangisi
  const entry = emotion ? getEmotionCard(emotion, age) : null;
  const card = entry ? { kelimeler: entry.kartlar[cardIdx % entry.kartlar.length] } : null;

  /* ── Sayaç ── */
  const TOTAL = [60, 90, 120].includes(timerDuration) ? timerDuration : 90;
  const [started, setStarted] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(TOTAL);
  const [ended, setEnded] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0); // 3-2-1 geri sayım (0 = bitti)

  /* ── 3-2-1 geri sayım: bitince sayaç otomatik başlar ── */
  React.useEffect(() => {
    if (phase !== 'revealed' || started || picking) return;
    if (countdown <= 0) { setStarted(true); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown, started, picking]);

  function finishTurn() {
    if (emotion) onEmotionUsed(emotion); // oyunda çıkan duygular tekrar gelmesin
    setTimeUp(true);
    if (vibrationEnabled !== false) haptic([80, 60, 100, 60, 150]);
  }

  React.useEffect(() => {
    if (!started || ended) return;
    if (timeLeft <= 0) { setEnded(true); finishTurn(); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, timeLeft, ended]);

  function handleEnd() {
    if (ended) return;
    setEnded(true);
    finishTurn();
  }

  /* ── Yeni duygu göster: kelime seçimine dön, sayaç sıfırlanır ── */
  function showEmotion(e) {
    // Duygunun kartlarından biri rastgele (aynı duygu her seferinde farklı kelimelerle gelebilir)
    const ent = getEmotionCard(e.emotion, age);
    setCardIdx(ent ? Math.floor(Math.random() * ent.kartlar.length) : 0);
    setEmo(e);
    onEmotionDrawn({ emotion: e.emotion, group: e.group, age });
    setPhase('revealed');
    setPicks([]); setPicking(true);
    setStarted(false); setTimeLeft(TOTAL); setEnded(false); setCountdown(0);
  }

  /* ── Çekme: oyunda çıkmamış bir duygu ── */
  function drawNew() {
    showEmotion(pickEmotion(age, usedEmotions, null));
    if (vibrationEnabled !== false) haptic([0, 45, 30, 60]);
  }

  /* ── Kelime seç / bırak (en fazla 3) ── */
  function togglePick(k) {
    // Fonksiyonel güncelleme: hızlı art arda dokunuşlarda eski state okunmasın.
    setPicks(prev => prev.includes(k) ? prev.filter(x => x !== k)
      : prev.length < 3 ? [...prev, k] : prev);
    if (vibrationEnabled !== false) haptic(15);
  }

  /* ── 3 kelime seçildi → 3-2-1 geri sayım → sayaç ── */
  function startFromPick() {
    if (picks.length !== 3) return;
    setPicking(false);
    setCountdown(3);
  }

  /* ── Yeni tur: "Telefonu Döndür/Salla" ekranına geri dön ── */
  function backToIdle() {
    setPhase('idle');
    setEmo(null);
    setStarted(false); setTimeLeft(TOTAL); setEnded(false); setCountdown(0);
    setPicking(false); setPicks([]);
  }

  /* ── Header geri tuşu: sahne açıkken yeni tur gibi davranır ── */
  function handleBack() {
    if (phase === 'revealed') backToIdle();
    else onHome();
  }

  /* ── Duyguyu değiştir (↻): yeni kart, seçim baştan ── */
  function changeEmotion() {
    if (!emo) return;
    showEmotion(pickEmotion(age, usedEmotions, emotion));
    if (vibrationEnabled !== false) haptic(25);
  }

  /* ── Sallama algılama ── */
  const [motionEnabled, setMotionEnabled] = React.useState(motionGranted);

  // İzin daha önce verilmemişse, oyuncuya dokunulduğunda (app.js) verilmiş olabilir.
  React.useEffect(() => {
    if (!motionEnabled && motionGranted) setMotionEnabled(true);
  }, []);

  // Sallama; sayaç başlamadıysa yeniden çek.
  const shakeRef = React.useRef();
  shakeRef.current = () => { if (!started) drawNew(); };

  React.useEffect(() => {
    if (!motionEnabled) return;

    if (IS_IOS) {
      // iOS: telefonu döndür/eğ — deviceorientation (geri-al kutusunu tetiklemez).
      let lastTime = 0, lb = null, lg = null;
      function onOrient(e) {
        if (e.beta == null && e.gamma == null) return;
        const b = e.beta || 0, g = e.gamma || 0;
        const now = Date.now();
        if (lb !== null) {
          const delta = Math.abs(b - lb) + Math.abs(g - lg);
          if (delta > 22 && now - lastTime > 900) {
            lastTime = now;
            shakeRef.current();
          }
        }
        lb = b; lg = g;
      }
      window.addEventListener('deviceorientation', onOrient);
      return () => window.removeEventListener('deviceorientation', onOrient);
    }

    // Android/masaüstü: salla — devicemotion.
    let lastTime = 0, lx = null, ly = null, lz = null;
    function onMotion(e) {
      const a = e.accelerationIncludingGravity || e.acceleration;
      if (!a || a.x == null) return;
      const now = Date.now();
      if (lx !== null) {
        const delta = Math.abs(a.x - lx) + Math.abs(a.y - ly) + Math.abs(a.z - lz);
        if (delta > 20 && now - lastTime > 800) {
          lastTime = now;
          shakeRef.current();
        }
      }
      lx = a.x; ly = a.y; lz = a.z;
    }
    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
  }, [motionEnabled]);

  function handlePromptDraw() {
    // iOS izni daha alınmadıysa bu dokunuşta al (gerçek bir kullanıcı hareketi).
    if (!motionEnabled) {
      ensureMotionPermission().then(ok => { if (ok) setMotionEnabled(true); });
    }
    drawNew();
  }


  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeStr = `${mins}:${String(secs).padStart(2, '0')}`;
  const isUrgent = timeLeft <= 10;
  const progress = timeLeft / TOTAL;
  // Kart, ekran yüksekliğine sığacak şekilde (2.5:3.5 oranı korunur)
  const cardW = 'min(300px, 82vw, calc((100dvh - 196px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)) * 0.714))';

  // Geri sayım / süre doldu örtüsü, seçilen duygunun düz renginde
  const coverBg = group ? emoColor(group) : 'var(--accent)';
  const coverInk = group ? onEmo(group) : 'var(--on-accent)';

  return (
    <div className="dd-screen">
      <TurnHeader
        playerName={playerName}
        playerAnimal={playerAnimal}
        groupName={groupName}
        onScoreOpen={onScoreOpen}
        onListOpen={onListOpen}
        onHome={handleBack}
      />

      {phase === 'idle' ? (
        <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', paddingBottom:'calc(var(--safe-b) + var(--sp-4))' }}>
          <ShakePrompt onDraw={handlePromptDraw} />
        </div>
      ) : (
        <React.Fragment>
          <div className="dd-center" style={{ flex:1, minHeight:0, padding:'var(--sp-2) var(--sp-4)', overflow:'hidden', '--card-w': cardW }}>
            {card && (
              <WordCard
                flipKey={emotion + ':' + cardIdx}
                emotion={emotion} group={group} card={card}
                picks={picks} picking={picking}
                onToggle={togglePick} onChangeEmotion={changeEmotion}
              />
            )}
          </div>

          <div className="dd-footer">
            {picking ? (
              <button
                className="dd-btn"
                onClick={startFromPick}
                disabled={picks.length !== 3}
                style={{ maxWidth:340 }}
              >{picks.length === 3 ? STRINGS.turn.pickStart : STRINGS.turn.pickCount(picks.length)}</button>
            ) : (
              <div style={{ width:'100%', maxWidth:340, display:'flex', gap:'var(--sp-2)' }}>
                <div className={'dd-timer' + (isUrgent ? ' is-urgent' : '')} role="timer" aria-live="off">
                  <span>{timeStr}</span>
                  <span className="dd-timer__bar" style={{ width: (progress * 100) + '%', background: isUrgent ? 'var(--danger)' : emoColor(group) }} />
                </div>
                <button className="dd-btn" onClick={handleEnd} style={{ width:'auto', flexShrink:0 }}>
                  ✓ {STRINGS.turn.finishBtn}
                </button>
              </div>
            )}
          </div>
        </React.Fragment>
      )}

      {/* Süre doldu örtüsü */}
      {phase === 'revealed' && timeUp && (
        <div className="dd-cover" style={{ background: coverBg, color: coverInk }}>
          <div className="dd-heading-block" style={{ animation:'dd-count 220ms var(--ease) both' }}>
            <span style={{ fontSize:64, lineHeight:1 }}>⏳</span>
            <span className="dd-title" style={{ color:'inherit' }}>Süre Doldu!</span>
          </div>
          <button className="dd-btn dd-btn--light" onClick={onTurnEnd} style={{ maxWidth:320 }}>Tahminleri Al →</button>
        </div>
      )}

      {/* 3-2-1 geri sayım — seçilen duygunun renginde düz örtü */}
      {phase === 'revealed' && countdown > 0 && (
        <div className="dd-cover" style={{ background: coverBg, color: coverInk }}>
          <span key={countdown} style={{
            fontWeight:900, lineHeight:1, fontSize:'clamp(120px,40vw,180px)',
            fontVariantNumeric:'tabular-nums',
            animation:'dd-count 260ms var(--ease) both',
          }}>{countdown}</span>
        </div>
      )}

    </div>
  );
}
