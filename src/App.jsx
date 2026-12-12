import React from 'react';
import { GROUPS } from './data/emotions';
import { PLAYER_ANIMALS, PLAYER_GRADS, AGE_BY_MODE, playerAge } from './data/players';
import { EmotionListOverlay } from './screens/EmotionListOverlay';
import { TutorialScreen } from './screens/TutorialScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { AgeSelectScreen } from './screens/AgeSelectScreen';
import { ModeSelectScreen } from './screens/ModeSelectScreen';
import { PlayerSetup } from './screens/PlayerSetup';
import { ensureMotionPermission, TurnScreen } from './screens/TurnScreen';
import { RoundResult } from './screens/RoundResult';
import { DuetTurnScreen } from './screens/DuetTurnScreen';
import { DuetResult } from './screens/DuetResult';
import { Scoreboard } from './screens/Scoreboard';

const RAINBOW_BONUS = 5;
const SESSIONS_KEY = 'duyguAviSessions';
const SETTINGS_KEY = 'duyguAviSettings';

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    const ageMode = s.ageMode || (s.isYouth === true ? 'youth' : 'adult');
    return {
      gameMode:      s.gameMode || 'group',
      // Yeni oyunlar hep İkili Sahne (tarz seçim ekranı akıştan çıkarıldı;
      // Klasik mod kodu duruyor, kayıtlı Klasik oyunlar yine Klasik oynanır).
      playStyle:     'duet',
      sound:         s.sound !== false,
      vibration:     s.vibration !== false,
      // Yalnız yetişkin ve genç (karma/çocuk kaldırıldı; eski ayar yetişkine düşer).
      ageMode:       ['adult','youth'].includes(ageMode) ? ageMode : 'adult',
      timerDuration: [60, 90, 120].includes(s.timerDuration) ? s.timerDuration : 90,
    };
  } catch {
    return { gameMode: 'group', playStyle: 'duet', sound: true, vibration: true, ageMode: 'adult', timerDuration: 90 };
  }
}

function loadAllSessions() {
  try { return JSON.parse(localStorage.getItem(SESSIONS_KEY) || '[]'); }
  catch { return []; }
}

function persistSession(session) {
  const all = loadAllSessions();
  const idx = all.findIndex(s => s.id === session.id);
  if (idx >= 0) all[idx] = session;
  else all.unshift(session);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(all));
}

/* İkili Sahne sıra adaleti: en az sahneye çıkan önce çıkar.
   Eşitlikte, verilen oyuncudan sonra sırada en yakın olan seçilir. */
function leastTold(players, cands, after) {
  const n = players.length;
  return cands.slice().sort((x, y) =>
    ((players[x].told || 0) - (players[y].told || 0)) ||
    (((x - after - 1 + n) % n) - ((y - after - 1 + n) % n))
  )[0];
}

// A'nın eşi: en az sahneye çıkmış biri; eşitlikte A ile daha az eşleşmiş olan.
// Grup modunda rakip takımdan.
function duetPartner(players, aIdx) {
  const a = players[aIdx];
  if (!a || players.length < 2) return null;
  let cands = players.map((_, i) => i).filter(i => i !== aIdx);
  if (a.groupIdx != null) {
    const other = cands.filter(i => players[i].groupIdx !== a.groupIdx);
    if (other.length) cands = other;
  }
  const n = players.length;
  const met = i => (a.partners || []).filter(x => x === i).length;
  return cands.slice().sort((x, y) =>
    ((players[x].told || 0) - (players[y].told || 0)) ||
    (met(x) - met(y)) ||
    (((x - aIdx - 1 + n) % n) - ((y - aIdx - 1 + n) % n))
  )[0];
}

// Sonraki turun A'sı: en az sahneye çıkan (az önce çıkanlar eşitlikte sona kalır).
function nextDuetA(players, lastA) {
  return leastTold(players, players.map((_, i) => i), lastA);
}

function removeSession(id) {
  const all = loadAllSessions().filter(s => s.id !== id);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(all));
}

export default function App() {
  const [screen, setScreen] = React.useState(
    localStorage.getItem('duyguAviTutorialSeen') ? 'welcome' : 'tutorial'
  );
  const [players, setPlayers] = React.useState([]);
  const [prevPlayers, setPrevPlayers] = React.useState(null);
  const [currentPlayerIdx, setCurrentPlayerIdx] = React.useState(0);
  const [emotionData, setEmotionData] = React.useState(null);
  const [settings, setSettings] = React.useState(loadSettings);

  function updateSettings(patch) {
    setSettings(prev => {
      const next = { ...prev, ...patch };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      return next;
    });
  }
  const [showList, setShowList] = React.useState(false);
  const [showScoreboard, setShowScoreboard] = React.useState(false);
  const [sessionId, setSessionId] = React.useState(null);
  // Arşivde görünen ad: oyun adı ya da oyuncu isimlerinden türetilen ad.
  const [sessionName, setSessionName] = React.useState('');
  const [sessionGameMode, setSessionGameMode] = React.useState('group');
  const [sessionPlayStyle, setSessionPlayStyle] = React.useState('classic');
  const [duetData, setDuetData] = React.useState(null);
  const [sessions, setSessions] = React.useState(loadAllSessions);
  const [usedEmotions, setUsedEmotions] = React.useState([]);
  const [usedScenes, setUsedScenes] = React.useState([]);
  // Oyuna kayıtlı oyunlar arşivinden girildiyse, çıkışta arşive geri dönmek için.
  const [enteredFromArchive, setEnteredFromArchive] = React.useState(false);

  const gameScreens = ['turn', 'roundResult', 'duetResult', 'scoreboard'];

  // Auto-save whenever game state changes
  React.useEffect(() => {
    if (sessionId && players.length > 0 && gameScreens.includes(screen)) {
      const session = {
        id: sessionId,
        name: sessionName,
        gameMode: sessionGameMode,
        playStyle: sessionPlayStyle,
        players,
        currentPlayerIdx,
        usedEmotions,
        usedScenes,
        updatedAt: Date.now(),
      };
      persistSession(session);
      setSessions(loadAllSessions());
    }
  }, [players, currentPlayerIdx, usedEmotions, usedScenes]);

  function markEmotionUsed(key) {
    setUsedEmotions(prev => prev.indexOf(key) === -1 ? [...prev, key] : prev);
  }
  function markSceneUsed(key) {
    setUsedScenes(prev => prev.indexOf(key) === -1 ? [...prev, key] : prev);
  }

  function startGame(playerNames, gameName) {
    const id = Date.now().toString();
    const flatNames = playerNames.map(e => typeof e === 'string' ? e : e.name);
    const storageName = gameName ||
      (flatNames.length <= 3
        ? flatNames.join(', ')
        : flatNames.slice(0, 2).join(', ') + ' +' + (flatNames.length - 2));
    const newPlayers = playerNames.map(entry => {
      const playerName = typeof entry === 'string' ? entry : entry.name;
      // Sabit modda herkes aynı kategoride; karma modda oyuncu başına seçilir.
      const age = AGE_BY_MODE[settings.ageMode] || playerAge(entry);
      return {
        name: playerName, score: 0,
        told: 0, successTold: 0, failTold: 0,
        guessed: 0, guessedColors: [], rainbowBonus: false,
        age,
        groupName: entry.groupName || null,
        groupIdx: entry.groupIdx != null ? entry.groupIdx : null,
      };
    });
    setEnteredFromArchive(false);
    setSessionId(id);
    setSessionName(storageName);
    setSessionGameMode(settings.gameMode);
    setSessionPlayStyle(settings.playStyle);
    setPlayers(newPlayers);
    setPrevPlayers(null);
    setCurrentPlayerIdx(0);
    setEmotionData(null);
    setUsedEmotions([]);
    setUsedScenes([]);
    persistSession({ id, name: storageName, gameMode: settings.gameMode, playStyle: settings.playStyle, players: newPlayers, currentPlayerIdx: 0, usedEmotions: [], usedScenes: [], updatedAt: Date.now() });
    setSessions(loadAllSessions());
    // İlk oyuncu doğrudan turuna başlar (iOS hareket izni bu dokunuşta istenir).
    goToTurn();
  }

  // Sıradaki oyuncunun turuna geç — hareket izni kullanıcı dokunuşu içinde istenir.
  function goToTurn() {
    ensureMotionPermission().finally(() => setScreen('turn'));
  }

  function continueSession(session) {
    setEnteredFromArchive(true);
    setSessionId(session.id);
    setSessionName(session.name);
    setSessionGameMode(session.gameMode || 'group');
    setSessionPlayStyle(session.playStyle === 'duet' ? 'duet' : 'classic');
    setPlayers((session.players || []).map(p => ({
      ...p,
      age: playerAge(p),
    })));
    setCurrentPlayerIdx(session.currentPlayerIdx);
    setUsedEmotions(session.usedEmotions || []);
    setUsedScenes(session.usedScenes || []);
    setPrevPlayers(null);
    setEmotionData(null);
    // Kayıtlı oyuna dönüşte önce sıralama; "Sıradaki" ile tur başlar.
    setScreen('scoreboard');
  }

  function deleteSession(id) {
    removeSession(id);
    setSessions(loadAllSessions());
  }

  function handleHome() {
    setSessions(loadAllSessions());
    setScreen('welcome');
  }

  function handleRoundResult(result) {
    const snapshot = players.map(p => ({ ...p, guessedColors: [...p.guessedColors] }));
    setPrevPlayers(snapshot);
    const emotionGroupKey = emotionData?.group?.key;

    // result: 'none' | tek index | birden fazla index dizisi
    const guessers = (result === 'none')
      ? []
      : (Array.isArray(result) ? result : [result]);

    setPlayers(prev => {
      const updated = prev.map(p => ({ ...p, guessedColors: [...p.guessedColors] }));
      updated[currentPlayerIdx].told += 1;

      if (guessers.length === 0) {
        updated[currentPlayerIdx].score -= 1;
        updated[currentPlayerIdx].failTold += 1;
      } else {
        updated[currentPlayerIdx].score += 1;
        updated[currentPlayerIdx].successTold += 1;
        guessers.forEach(idx => {
          updated[idx].score += 2;
          updated[idx].guessed += 1;

          if (emotionGroupKey) {
            updated[idx].guessedColors.push(emotionGroupKey);
            const uniqueCount = new Set(updated[idx].guessedColors).size;
            if (uniqueCount === GROUPS.length && !updated[idx].rainbowBonus) {
              updated[idx].score += RAINBOW_BONUS;
              updated[idx].rainbowBonus = true;
            }
          }
        });
      }
      return updated;
    });

    setCurrentPlayerIdx(i => (i + 1) % players.length);
    setEmotionData(null);
    setScreen('scoreboard');
  }

  // İkili Sahne sonucu: res = { a: [idx], b: [idx], same: [idx] }
  function handleDuetResult(res) {
    const snapshot = players.map(p => ({ ...p, guessedColors: [...p.guessedColors] }));
    setPrevPlayers(snapshot);
    const aIdx = currentPlayerIdx;
    const bIdx = duetPartner(players, aIdx);
    const d = duetData;

    {
      const updated = players.map(p => ({ ...p, guessedColors: [...p.guessedColors] }));

      function credit(idx, groupKey) {
        const p = updated[idx];
        p.score += 2;
        p.guessed += 1;
        if (groupKey) {
          p.guessedColors.push(groupKey);
          if (new Set(p.guessedColors).size === GROUPS.length && !p.rainbowBonus) {
            p.score += RAINBOW_BONUS;
            p.rainbowBonus = true;
          }
        }
      }

      // Sahnedekiler: duygusu bulunduysa +1 (bulunmazsa ceza yok)
      // Aynı duygu: tek sütun (res.a) iki anlatıcıyı da sayar
      const sameEmo = d && d.a && d.b && d.a.emotion === d.b.emotion;
      [[aIdx, res.a, bIdx], [bIdx, sameEmo ? res.a : res.b, aIdx]].forEach(([idx, found, other]) => {
        const p = updated[idx];
        p.told += 1;
        p.partners = [...(p.partners || []), other];
        if (found.length) { p.score += 1; p.successTold += 1; }
        else p.failTold += 1;
      });
      res.a.forEach(idx => credit(idx, d?.a?.group?.key));
      res.b.forEach(idx => credit(idx, d?.b?.group?.key));
      res.same.forEach(idx => { updated[idx].score += 1; });
      setPlayers(updated);
      // Sıradaki A: en az sahneye çıkan oyuncu (B hemen tekrar çıkmaz)
      setCurrentPlayerIdx(nextDuetA(updated, aIdx));
    }

    setDuetData(null);
    setScreen('scoreboard');
  }

  const isDuet = sessionPlayStyle === 'duet';
  const partnerIdx = isDuet ? duetPartner(players, currentPlayerIdx) : null;
  const animalOf = i => PLAYER_ANIMALS[i % PLAYER_ANIMALS.length];
  const gradOf = i => PLAYER_GRADS[i % PLAYER_GRADS.length];

  function finishTutorial() {
    localStorage.setItem('duyguAviTutorialSeen', '1');
    setScreen('welcome');
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', position:'relative' }}>
      {screen === 'tutorial' && (
        <TutorialScreen onDone={finishTutorial} />
      )}
      {screen === 'welcome' && (
        <WelcomeScreen
          onStart={() => setScreen('modeSelect')}
          sessions={sessions}
          onContinueSession={continueSession}
          onDeleteSession={deleteSession}
          settings={settings}
          onSettingsChange={updateSettings}
          initialShowArchive={enteredFromArchive}
          initialArchiveTab={sessionGameMode}
        />
      )}
      {screen === 'modeSelect' && (
        <ModeSelectScreen
          onSelect={gameMode => { updateSettings({ gameMode }); setScreen('ageSelect'); }}
          onBack={() => setScreen('welcome')}
        />
      )}
      {screen === 'ageSelect' && (
        <AgeSelectScreen
          onSelect={ageMode => { updateSettings({ ageMode }); setScreen('setup'); }}
          onBack={() => setScreen('modeSelect')}
        />
      )}
      {screen === 'setup' && (
        <PlayerSetup ageMode={settings.ageMode} gameMode={settings.gameMode} onStart={startGame} onBack={() => setScreen('ageSelect')} />
      )}
      {screen === 'turn' && isDuet && partnerIdx != null && (
        <DuetTurnScreen
          key={currentPlayerIdx + ':' + (players[currentPlayerIdx]?.told || 0)}
          playerA={players[currentPlayerIdx]}
          playerB={players[partnerIdx]}
          animalA={animalOf(currentPlayerIdx)}
          animalB={animalOf(partnerIdx)}
          gradA={gradOf(currentPlayerIdx)}
          gradB={gradOf(partnerIdx)}
          age={playerAge(players[currentPlayerIdx])}
          timerDuration={settings.timerDuration}
          vibrationEnabled={settings.vibration}
          usedEmotions={usedEmotions}
          onEmotionUsed={markEmotionUsed}
          usedScenes={usedScenes}
          onSceneUsed={markSceneUsed}
          onTurnEnd={d => { setDuetData(d); setScreen('duetResult'); }}
          onListOpen={() => setShowList(true)}
          onScoreOpen={() => setShowScoreboard(true)}
          onHome={handleHome}
        />
      )}
      {screen === 'duetResult' && duetData && (
        <DuetResult
          players={players}
          aIdx={currentPlayerIdx}
          bIdx={partnerIdx}
          data={duetData}
          onConfirm={handleDuetResult}
        />
      )}
      {screen === 'turn' && !isDuet && (
        <TurnScreen
          playerName={players[currentPlayerIdx]?.name}
          playerAnimal={PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}
          playerGrad={gradOf(currentPlayerIdx)}
          initialAge={players[currentPlayerIdx] ? playerAge(players[currentPlayerIdx]) : (AGE_BY_MODE[settings.ageMode] || 'yetiskin')}
          groupName={players[currentPlayerIdx]?.groupName || null}
          timerDuration={settings.timerDuration}
          vibrationEnabled={settings.vibration}
          onEmotionDrawn={d => setEmotionData(d)}
          onTurnEnd={() => setScreen('roundResult')}
          usedEmotions={usedEmotions}
          onEmotionUsed={markEmotionUsed}
          usedScenes={usedScenes}
          onSceneUsed={markSceneUsed}
          onListOpen={() => setShowList(true)}
          onScoreOpen={() => setShowScoreboard(true)}
          onHome={handleHome}
        />
      )}
      {screen === 'roundResult' && (
        <RoundResult
          players={players}
          currentPlayerIdx={currentPlayerIdx}
          emotionData={emotionData}
          onConfirm={handleRoundResult}
          onRetry={() => { setEmotionData(null); setScreen('turn'); }}
        />
      )}
      {screen === 'scoreboard' && (
        <Scoreboard
          players={players}
          prevPlayers={prevPlayers}
          nextPlayer={isDuet && partnerIdx != null && players[currentPlayerIdx]
            ? { name: `${players[currentPlayerIdx].name} & ${animalOf(partnerIdx)} ${players[partnerIdx].name}` }
            : players[currentPlayerIdx]}
          nextAnimal={PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}
          duet={isDuet}
          onContinue={goToTurn}
          onHome={handleHome}
        />
      )}

      {showList && <EmotionListOverlay onClose={() => setShowList(false)} />}
      {showScoreboard && <Scoreboard players={players} prevPlayers={null} duet={isDuet} onClose={() => setShowScoreboard(false)} />}
    </div>
  );
}
