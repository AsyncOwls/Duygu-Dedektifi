import React from 'react';
import { GROUPS } from '../data/emotions';
import { IS_IOS } from '../data/players';
import { STRINGS } from '../data/strings';
import { isPlayable } from '../data/emotionCards';
import { SCENES, SCENES_GENC } from '../data/scenes';
import { TurnHeader, SceneCard, FloatingBubbles } from '../components/shared';
import { ShakePrompt, TimerBar, GradPill, BottomBar, CountdownCover, TimeUpCover, gradColor } from '../components/turnParts';

/* ─── TURN SCREEN ───────────────────────────────────────────────
   Duygu + sahne tek kartta (ilk versiyon). Telefon sallanınca (veya dokununca)
   oyunda daha önce çıkmamış bir sahne ve o sahnenin renk ailelerinden bir duygu
   çekilir. Kartın altındaki noktalar sahnede çıkabilecek renkleri gösterir.
   Oyuncu Başla'ya basar, 3-2-1 sayımından sonra sayaç boyunca anlatır. */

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

function scenePool(age) { return age === 'genc' ? SCENES_GENC : SCENES; }
function sceneKey(s) { return s.title; }

// Sahnenin renk ailelerinden, bu yaşta oynanabilir (mümkünse çıkmamış) bir duygu.
function pickEmotionForScene(groups, age, usedKeys, excludeEmotion) {
  let pool = ALL_EMOTIONS.filter(it => groups.includes(it.group.key) && isPlayable(it.emotion, age) && it.emotion !== excludeEmotion);
  if (!pool.length) pool = ALL_EMOTIONS.filter(it => groups.includes(it.group.key));
  if (!pool.length) pool = ALL_EMOTIONS.slice();
  const fresh = pool.filter(it => usedKeys.indexOf(it.emotion) === -1);
  if (fresh.length) pool = fresh;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Oyunda çıkmamış bir sahne (tükenince havuz sıfırlanır); groupKey verilirse o renge uyumlu.
function pickScene(age, usedScenes, groupKey, excludeKey) {
  let pool = scenePool(age);
  if (groupKey) {
    const compat = pool.filter(s => s.groups && s.groups.includes(groupKey));
    if (compat.length >= 3) pool = compat;
  }
  let avail = pool.filter(s => usedScenes.indexOf(sceneKey(s)) === -1 && sceneKey(s) !== excludeKey);
  if (!avail.length) avail = pool.filter(s => sceneKey(s) !== excludeKey);
  if (!avail.length) avail = pool;
  return avail[Math.floor(Math.random() * avail.length)];
}

export function TurnScreen({ playerName, playerAnimal, playerGrad, initialAge, onEmotionDrawn, onTurnEnd, onEmotionUsed, usedEmotions, usedScenes = [], onSceneUsed, onListOpen, onScoreOpen, onHome, timerDuration, vibrationEnabled, groupName }) {
  /* ── Durum ── */
  const age = initialAge || 'yetiskin';   // 'cocuk' | 'genc' | 'yetiskin'
  const [phase, setPhase] = React.useState('idle'); // 'idle' | 'revealed'
  const [emo, setEmo] = React.useState(null);        // { emotion, group }
  const [scene, setScene] = React.useState(null);    // { title, body, question, groups }
  const [animKey, setAnimKey] = React.useState(0);
  const [timeUp, setTimeUp] = React.useState(false); // yalnız süre dolunca: "Süre Doldu" örtüsü
  const emotion = emo && emo.emotion;
  const group = emo && emo.group;

  /* ── Kart açık, Başla'ya basılınca 3-2-1 ve sayaç ── */
  const [ready, setReady] = React.useState(false); // kart açık, sayaç henüz başlamadı

  /* ── Sayaç ── */
  const TOTAL = [60, 90, 120].includes(timerDuration) ? timerDuration : 90;
  const [started, setStarted] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(TOTAL);
  const [ended, setEnded] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0); // 3-2-1 geri sayım (0 = bitti)

  /* ── 3-2-1 geri sayım: bitince sayaç otomatik başlar ── */
  React.useEffect(() => {
    if (phase !== 'revealed' || started || ready) return;
    if (countdown <= 0) { setStarted(true); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown, started, ready]);

  function markUsed() {
    if (emotion) onEmotionUsed(emotion); // oyunda çıkan duygular tekrar gelmesin
    if (scene && onSceneUsed) onSceneUsed(sceneKey(scene));
  }

  // Süre doldu: titreşim + örtü (anlatıcı cümlesini bitirir, sonra tahminlere geçilir).
  React.useEffect(() => {
    if (!started || ended) return;
    if (timeLeft <= 0) {
      setEnded(true);
      markUsed();
      setTimeUp(true);
      if (vibrationEnabled !== false) haptic([80, 60, 100, 60, 150]);
      return;
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, timeLeft, ended]);

  // Tamamla: anlatıcı bitirdi — ara örtü olmadan doğrudan tahminlere.
  function handleEnd() {
    if (ended) return;
    setEnded(true);
    markUsed();
    onTurnEnd();
  }

  /* ── Duygu göster: kart açılır, sayaç sıfırlanır ── */
  function showEmotion(e) {
    setEmo(e);
    onEmotionDrawn({ emotion: e.emotion, group: e.group, age });
    setPhase('revealed');
    setReady(true);
    setStarted(false); setTimeLeft(TOTAL); setEnded(false); setCountdown(0);
  }

  /* ── Çekme: çıkmamış sahne + o sahnenin renklerinden bir duygu ── */
  function drawNew() {
    const sc = pickScene(age, usedScenes, null, null);
    setScene(sc);
    setAnimKey(k => k + 1);
    showEmotion(pickEmotionForScene(sc.groups, age, usedEmotions, null));
    if (vibrationEnabled !== false) haptic([0, 45, 30, 60]);
  }

  /* ── Başla → 3-2-1 geri sayım → sayaç ── */
  function startStory() {
    setReady(false);
    setCountdown(3);
  }

  /* ── Yeni tur: "Telefonu Döndür/Salla" ekranına geri dön ── */
  function backToIdle() {
    setPhase('idle');
    setEmo(null); setScene(null);
    setStarted(false); setTimeLeft(TOTAL); setEnded(false); setCountdown(0);
    setReady(false);
  }

  /* ── Header geri tuşu: sahne açıkken yeni tur gibi davranır ── */
  function handleBack() {
    if (phase === 'revealed') backToIdle();
    else onHome();
  }

  /* ── Duyguyu değiştir (↻ üstte): sahne sabit, sahnenin renklerinden yeni duygu ── */
  function changeEmotion() {
    if (!emo || !scene) return;
    showEmotion(pickEmotionForScene(scene.groups, age, usedEmotions, emotion));
    if (vibrationEnabled !== false) haptic(25);
  }

  /* ── Sahneyi değiştir (↻ altta): duygu sabit, o renge uyumlu yeni sahne ── */
  function changeScene() {
    if (!emo) return;
    setScene(pickScene(age, usedScenes, group.key, scene && sceneKey(scene)));
    setAnimKey(k => k + 1);
    if (vibrationEnabled !== false) haptic(25);
  }

  /* ── Sallama algılama ── */
  const [motionEnabled, setMotionEnabled] = React.useState(motionGranted);

  // İzin daha önce verilmemişse, tura geçiş dokunuşunda (App.jsx) verilmiş olabilir.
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


  const cardW = 'min(280px, 72vw, calc((100dvh - 210px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)) * 0.595))';
  // Örtüler seçilen duygunun renginde
  const overlayColor = gradColor(group && group.grad, '#FAF7F2');

  return (
    <div style={{ position:'relative', display:'flex', flexDirection:'column', flex:1, minHeight:0, background:'#FAF7F2' }}>
      <TurnHeader
        playerName={playerName}
        playerGrad={playerGrad}
        playerAnimal={playerAnimal}
        groupName={groupName}
        onScoreOpen={onScoreOpen}
        onListOpen={onListOpen}
        onHome={handleBack}
      />

      {phase === 'idle' ? (
        <div style={{ flex:1, display:'flex', flexDirection:'column', padding:'clamp(8px,3vw,20px) clamp(16px,4vw,24px) calc(env(safe-area-inset-bottom,0px) + 20px)' }}>
          <ShakePrompt playerGrad={playerGrad} playerAnimal={playerAnimal} onDraw={handlePromptDraw} />
        </div>
      ) : (
        <React.Fragment>
          <div style={{ flex:1, minHeight:0, position:'relative', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'clamp(10px,3vw,16px) clamp(16px,5vw,24px)', overflow:'hidden' }}>
            <FloatingBubbles />
            <div style={{ position:'relative', zIndex:1, display:'flex', flexDirection:'column', alignItems:'center' }}>
              {scene && (
                <SceneCard
                  width={cardW}
                  scene={scene} emotion={emotion} group={group} animKey={animKey}
                  displayNum={usedScenes.length + 1}
                  onChangeEmotion={ready ? changeEmotion : null}
                  onChangeScene={ready ? changeScene : null}
                />
              )}
            </div>
          </div>

          <BottomBar>
            {ready ? (
              <GradPill width={cardW} grad={group && group.grad} textColor={group && group.text} onClick={startStory}>
                {STRINGS.turn.startBtn}
              </GradPill>
            ) : (
              <TimerBar width={cardW} timeLeft={timeLeft} grad={group && group.grad} finishLabel={'✓ ' + STRINGS.turn.finishBtn} onFinish={handleEnd} />
            )}
          </BottomBar>
        </React.Fragment>
      )}

      {phase === 'revealed' && timeUp && (
        <TimeUpCover color={overlayColor} buttonLabel="Tahminleri Al →" onContinue={onTurnEnd} />
      )}

      {phase === 'revealed' && countdown > 0 && (
        <CountdownCover count={countdown} color={overlayColor} groups={scene && scene.groups} caption={STRINGS.turn.possibleColors} />
      )}
    </div>
  );
}
