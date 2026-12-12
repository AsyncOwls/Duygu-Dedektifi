import React from 'react';
import { GROUPS } from '../data/emotions';
import { isPlayable } from '../data/emotionCards';
import { pickDuetScene } from '../data/duetScenes';
import { STRINGS } from '../data/strings';
import { TurnHeader, SceneCard, FloatingBubbles } from '../components/shared';
import { ShakePrompt, TimerBar, GradPill, BottomBar, CountdownCover, TimeUpCover, gradColor } from '../components/turnParts';

/* ─── İKİLİ SAHNE TURU ──────────────────────────────────────────
   Sahneye iki kişi çıkar (A ve B). Önce ortak sahne seçilir; iki duygu da
   sahnenin renk ailelerinden çekilir (B %30 olasılıkla A ile aynı).
   Telefon önce A'ya geçer: A kartını görür (duygu + sahne, ilk versiyon kart).
   Sonra B'ye. Ardından sahne herkese gösterilir: duygu bandı gizli, yalnız
   sahnede çıkabilecek renkler görünür. A ve B sırayla ne yaptıklarını anlatır.

   Akış: handA → cardA → handB → cardB → scene → (3-2-1) → tellA → tellB → bitti */

var ALL_EMOTIONS = GROUPS.flatMap(g => g.emotions.map(e => ({ emotion: e, group: g })));

// B'nin duygusu A ile bu olasılıkla aynı gelir.
var SAME_CHANCE = 0.3;

function pickEmotion(groups, age, usedKeys, exclude) {
  let pool = ALL_EMOTIONS.filter(it => groups.includes(it.group.key) && isPlayable(it.emotion, age) && exclude.indexOf(it.emotion) === -1);
  if (!pool.length) pool = ALL_EMOTIONS.filter(it => groups.includes(it.group.key));
  const fresh = pool.filter(it => usedKeys.indexOf(it.emotion) === -1);
  if (fresh.length) pool = fresh;
  return pool[Math.floor(Math.random() * pool.length)];
}

// B için: %30 A ile aynı, aksi halde sahnenin renklerinden farklı bir duygu.
function pickForB(groups, age, usedKeys, a, exclude) {
  if (Math.random() < SAME_CHANCE) return a;
  return pickEmotion(groups, age, usedKeys, [a.emotion].concat(exclude || []));
}

function haptic(enabled, pattern) {
  if (enabled === false) return;
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(pattern); } catch (e) {}
  }
}

export function DuetTurnScreen({
  playerA, playerB, animalA, animalB, gradA, gradB, age, timerDuration, vibrationEnabled,
  usedEmotions, onEmotionUsed, usedScenes = [], onSceneUsed,
  onTurnEnd, onListOpen, onScoreOpen, onHome,
}) {
  const S = STRINGS.duet;
  const [phase, setPhase] = React.useState('handA');
  const [scene, setScene] = React.useState(() => pickDuetScene(age, usedScenes));
  const [a, setA] = React.useState(null);   // { emotion, group }
  const [b, setB] = React.useState(null);
  const [animKey, setAnimKey] = React.useState(0);

  /* ── Sayaç: her anlatıcıya ayardaki sürenin yarısı (30 / 45 / 60 sn) ── */
  const TOTAL = Math.round(([60, 90, 120].includes(timerDuration) ? timerDuration : 90) / 2);
  const [countdown, setCountdown] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState(TOTAL);
  const [timeUp, setTimeUp] = React.useState(false);
  const telling = phase === 'tellA' || phase === 'tellB';

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => {
      if (countdown === 1) { setPhase('tellA'); setTimeLeft(TOTAL); }
      setCountdown(c => c - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  React.useEffect(() => {
    if (!telling || timeUp || countdown > 0) return;
    if (timeLeft <= 0) {
      setTimeUp(true);
      haptic(vibrationEnabled, [80, 60, 100, 60, 150]);
      return;
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [telling, timeLeft, timeUp, countdown]);

  /* ── Kartlar ── */
  function dealFor(sc) {
    const ea = pickEmotion(sc.groups, age, usedEmotions, []);
    setA(ea);
    setB(pickForB(sc.groups, age, usedEmotions, ea));
    setAnimKey(k => k + 1);
  }
  function openA() {
    dealFor(scene);
    setPhase('cardA');
    haptic(vibrationEnabled, [0, 45, 30, 60]);
  }
  // A'nın kartında: duyguyu değiştir (sahne sabit). B henüz görmedi, yeniden çekilir.
  function changeA() {
    const ea = pickEmotion(scene.groups, age, usedEmotions, [a.emotion]);
    setA(ea);
    setB(pickForB(scene.groups, age, usedEmotions, ea));
    setAnimKey(k => k + 1);
    haptic(vibrationEnabled, 25);
  }
  // A'nın kartında: sahneyi değiştir — sahne ve iki duygu birlikte yenilenir.
  function changeSceneA() {
    const sc = pickDuetScene(age, usedScenes, scene.body);
    setScene(sc);
    dealFor(sc);
    haptic(vibrationEnabled, 25);
  }
  function openB() {
    setAnimKey(k => k + 1);
    setPhase('cardB');
    haptic(vibrationEnabled, [0, 45, 30, 60]);
  }
  // B'nin kartında: oran yeniden zarlanır; ↻ olup olmaması bir şey ele vermez.
  function changeB() {
    setB(pickForB(scene.groups, age, usedEmotions, a, [b.emotion]));
    setAnimKey(k => k + 1);
    haptic(vibrationEnabled, 25);
  }

  // B'nin kartında ya da açık sahnede: sahneyi geç — sebep sorulmaz.
  // Yeni sahne + yeni duygular; telefon yeniden A'dan başlar.
  function skipScene() {
    setScene(pickDuetScene(age, usedScenes, scene.body));
    setA(null); setB(null);
    setPhase('handA');
    haptic(vibrationEnabled, 25);
  }

  function showScene() { setAnimKey(k => k + 1); setPhase('scene'); }
  function startTelling() { setCountdown(3); }

  function nextTeller() {
    setTimeUp(false);
    setTimeLeft(TOTAL);
    setPhase('tellB');
  }

  function finish() {
    onEmotionUsed(a.emotion);
    if (b.emotion !== a.emotion) onEmotionUsed(b.emotion);
    if (onSceneUsed) onSceneUsed(scene.title);
    onTurnEnd({ a, b, scene, age });
  }

  // Geri: onay sayfası. "Baştan başlat" yeni sahne + yeni kartlarla A'dan başlar.
  const [confirmLeave, setConfirmLeave] = React.useState(false);
  function handleBack() { setConfirmLeave(true); }
  function restartRound() {
    setConfirmLeave(false);
    setCountdown(0); setTimeUp(false); setTimeLeft(TOTAL);
    skipScene();
  }

  const cardW = 'min(280px, 72vw, calc((100dvh - 210px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)) * 0.595))';
  // Herkese açık sahne: üstte isim satırı da sığsın
  const publicW = 'min(270px, 70vw, calc((100dvh - 300px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)) * 0.595))';
  // Nötr sahne rengi: aile ve oyuncu renkleriyle karışmasın, kartın rengi ele verilmesin
  const STAGE_GRAD = 'linear-gradient(135deg,#3A3A3A,#1A1A1A)';
  const stageColor = '#1A1A1A';
  const MUTED = '#6E6E6E';
  const tellerName   = phase === 'tellB' ? playerB.name : playerA.name;
  const tellerAnimal = phase === 'tellB' ? animalB : animalA;
  const tellerGrad   = phase === 'tellB' ? gradB : gradA;

  // Telefonu alacak kişi: eski salla ekranı, oyuncunun renginde
  function handOff(player, animal, grad, hint, onOpen) {
    return (
      <div style={{ flex:1, display:'flex', flexDirection:'column', padding:'clamp(8px,3vw,20px) clamp(16px,4vw,24px) calc(env(safe-area-inset-bottom,0px) + 20px)' }}>
        {player.groupName && (
          <div style={{ textAlign:'center', fontSize:10, letterSpacing:'0.22em', textTransform:'uppercase', color:MUTED, fontWeight:800 }}>{player.groupName}</div>
        )}
        <ShakePrompt
          playerGrad={grad} emoji={animal} still
          title={player.name} sub={hint} tapLabel={S.tapToSee}
          onDraw={onOpen}
        />
      </div>
    );
  }

  function secretCard(emo, onChangeEmotion, onChangeScene) {
    return (
      <div style={{ flex:1, minHeight:0, position:'relative', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10, padding:'clamp(10px,3vw,16px) clamp(16px,5vw,24px)', overflow:'hidden' }}>
        <FloatingBubbles />
        <div style={{ position:'relative', zIndex:1, fontSize:11, letterSpacing:'0.2em', textTransform:'uppercase', color:MUTED, fontWeight:800 }}>🤫 {S.secretHint}</div>
        <div style={{ position:'relative', zIndex:1 }}>
          <SceneCard
            width={cardW}
            scene={scene} emotion={emo.emotion} group={emo.group} animKey={animKey}
            onChangeEmotion={onChangeEmotion}
            onChangeScene={onChangeScene}
          />
        </div>
        <div style={{ position:'relative', zIndex:1, maxWidth:300, textAlign:'center', fontSize:12, fontWeight:700, lineHeight:1.35, color:MUTED }}>
          {S.passHint}
        </div>
      </div>
    );
  }

  return (
    <div style={{ position:'relative', display:'flex', flexDirection:'column', flex:1, minHeight:0, background:'#FAF7F2' }}>
      <TurnHeader
        playerName={telling ? tellerName : null}
        playerAnimal={tellerAnimal}
        playerGrad={tellerGrad}
        onScoreOpen={onScoreOpen} onListOpen={onListOpen} onHome={handleBack}
      />

      {phase === 'handA' && handOff(playerA, animalA, gradA, S.handA, openA)}

      {phase === 'cardA' && a && (
        <React.Fragment>
          {secretCard(a, changeA, changeSceneA)}
          <BottomBar>
            <GradPill width={cardW} grad={STAGE_GRAD} onClick={() => setPhase('handB')}>
              {S.passTo(`${animalB} ${playerB.name}`)}
            </GradPill>
          </BottomBar>
        </React.Fragment>
      )}

      {phase === 'handB' && handOff(playerB, animalB, gradB, S.handB, openB)}

      {phase === 'cardB' && b && (
        <React.Fragment>
          {secretCard(b, changeB, skipScene)}
          <BottomBar>
            <GradPill width={cardW} grad={STAGE_GRAD} onClick={showScene}>{S.showScene}</GradPill>
          </BottomBar>
        </React.Fragment>
      )}

      {(phase === 'scene' || telling) && (
        <React.Fragment>
          <div style={{ flex:1, minHeight:0, position:'relative', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'clamp(10px,3vw,16px)', padding:'clamp(10px,3vw,16px) clamp(16px,5vw,24px)', overflow:'hidden' }}>
            <FloatingBubbles />
            {phase === 'scene' && (
              <div style={{ position:'relative', zIndex:1, textAlign:'center' }}>
                <div style={{ fontSize:10, letterSpacing:'0.22em', textTransform:'uppercase', color:MUTED, fontWeight:800, marginBottom:8 }}>{S.order}</div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                  {[[animalA, playerA.name, gradA], [animalB, playerB.name, gradB]].map(([an, nm, gr], k) => (
                    <React.Fragment key={k}>
                      {k === 1 && <span style={{ fontWeight:900, color:MUTED }}>→</span>}
                      <span style={{
                        display:'inline-flex', alignItems:'center', gap:6, borderRadius:16, padding:'6px 13px 7px 9px',
                        border:'3px solid transparent', background:`linear-gradient(#fff,#fff) padding-box, ${gr} border-box`,
                        boxShadow:'0 4px 14px -6px rgba(0,0,0,0.25)', color:'#1A1A1A', fontWeight:900, fontSize:15,
                        maxWidth:150, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                      }}><span style={{ fontSize:18 }}>{an}</span>{nm}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
            {telling && (
              <div style={{ position:'relative', zIndex:1, textAlign:'center' }}>
                <div style={{ fontWeight:900, fontSize:18, color:'#1A1A1A' }}>
                  {tellerAnimal} {tellerName} {S.tellingNow} <span style={{ color:MUTED, fontSize:14 }}>· {phase === 'tellA' ? '1/2' : '2/2'}</span>
                </div>
                <div style={{ fontSize:13, fontWeight:700, color:'#5A5A5A', marginTop:4 }}>{S.tellPrompt}</div>
              </div>
            )}
            <div style={{ position:'relative', zIndex:1 }}>
              <SceneCard
                width={publicW}
                scene={scene} emotion={null} group={null} animKey={animKey}
                bandLabel={'🎬 ' + S.sceneLabel}
              />
            </div>
            {telling && (
              <div style={{ position:'relative', zIndex:1, maxWidth:300, textAlign:'center', fontSize:12, fontWeight:700, lineHeight:1.4, color:MUTED }}>
                🙊 {S.rule}<br/>🎭 {S.roleHint}
              </div>
            )}
            {phase === 'scene' && (
              <button onClick={skipScene} style={{
                position:'relative', zIndex:1, minHeight:44, padding:'0 18px', borderRadius:100,
                background:'#fff', border:'1px solid rgba(0,0,0,0.1)', cursor:'pointer',
                fontFamily:'Nunito', fontWeight:800, fontSize:13, color:'#5A5A5A',
              }}>⏭ {S.skipScene}</button>
            )}
          </div>

          <BottomBar>
            {phase === 'scene' ? (
              <GradPill width={publicW} grad={STAGE_GRAD} onClick={startTelling}>{STRINGS.turn.startBtn}</GradPill>
            ) : (
              <TimerBar
                width={publicW} timeLeft={timeLeft} grad={STAGE_GRAD}
                finishLabel={phase === 'tellA' ? S.nextTeller : '✓ ' + STRINGS.turn.finishBtn}
                onFinish={phase === 'tellA' ? nextTeller : finish}
              />
            )}
          </BottomBar>
        </React.Fragment>
      )}

      {countdown > 0 && (
        <CountdownCover count={countdown} color={stageColor} groups={scene.groups} caption={S.possibleColors} labels />
      )}

      {confirmLeave && (
        <div onClick={() => setConfirmLeave(false)} style={{
          position:'absolute', inset:0, zIndex:40, background:'rgba(20,20,20,0.45)',
          display:'flex', alignItems:'flex-end', justifyContent:'center', animation:'pop-in 0.2s ease both',
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            width:'100%', maxWidth:420, background:'#FAF7F2', borderRadius:'28px 28px 0 0',
            padding:'24px 22px calc(env(safe-area-inset-bottom,0px) + 22px)', display:'flex', flexDirection:'column', gap:10,
          }}>
            <div style={{ fontWeight:900, fontSize:22, color:'#1A1A1A', textAlign:'center' }}>{S.leaveTitle}</div>
            <div style={{ fontSize:14, fontWeight:700, color:'#5A5A5A', textAlign:'center', marginBottom:6 }}>{S.leaveSub}</div>
            {[
              [S.leaveStay, () => setConfirmLeave(false), true],
              [S.leaveRestart, restartRound, false],
              [S.leaveHome, onHome, false],
            ].map(([label, fn, primary]) => (
              <button key={label} onClick={fn} style={{
                height:52, borderRadius:100, cursor:'pointer', fontFamily:'Nunito', fontWeight:900, fontSize:15,
                background: primary ? '#1A1A1A' : '#fff', color: primary ? '#fff' : '#1A1A1A',
                border: primary ? 'none' : '1px solid rgba(0,0,0,0.12)',
              }}>{label}</button>
            ))}
          </div>
        </div>
      )}

      {telling && timeUp && (
        <TimeUpCover
          color={stageColor}
          buttonLabel={phase === 'tellA' ? S.nextTellerFull(`${animalB} ${playerB.name}`) : S.toGuesses}
          onContinue={phase === 'tellA' ? nextTeller : finish}
        />
      )}
    </div>
  );
}
