import React from 'react';
import { GROUPS } from './data/emotions';
import { PLAYER_ANIMALS, AGE_BY_MODE, playerAge } from './data/players';
import { EmotionListOverlay } from './screens/EmotionListOverlay';
import { TutorialScreen } from './screens/TutorialScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { AgeSelectScreen } from './screens/AgeSelectScreen';
import { PlayerSetup } from './screens/PlayerSetup';
import { ensureMotionPermission, TurnScreen } from './screens/TurnScreen';
import { RoundResult } from './screens/RoundResult';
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
      sound:         s.sound !== false,
      vibration:     s.vibration !== false,
      ageMode:       ['adult','mixed','youth','child'].includes(ageMode) ? ageMode : 'adult',
      timerDuration: [60, 90, 120].includes(s.timerDuration) ? s.timerDuration : 90,
    };
  } catch {
    return { gameMode: 'group', sound: true, vibration: true, ageMode: 'adult', timerDuration: 90 };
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
  const [sessions, setSessions] = React.useState(loadAllSessions);
  const [usedEmotions, setUsedEmotions] = React.useState([]);
  // Oyuna kayıtlı oyunlar arşivinden girildiyse, çıkışta arşive geri dönmek için.
  const [enteredFromArchive, setEnteredFromArchive] = React.useState(false);

  const gameScreens = ['turn', 'roundResult', 'scoreboard'];

  // Auto-save whenever game state changes
  React.useEffect(() => {
    if (sessionId && players.length > 0 && gameScreens.includes(screen)) {
      const session = {
        id: sessionId,
        name: sessionName,
        gameMode: sessionGameMode,
        players,
        currentPlayerIdx,
        usedEmotions,
        updatedAt: Date.now(),
      };
      persistSession(session);
      setSessions(loadAllSessions());
    }
  }, [players, currentPlayerIdx, usedEmotions]);

  function markEmotionUsed(key) {
    setUsedEmotions(prev => prev.indexOf(key) === -1 ? [...prev, key] : prev);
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
    setPlayers(newPlayers);
    setPrevPlayers(null);
    setCurrentPlayerIdx(0);
    setEmotionData(null);
    setUsedEmotions([]);
    persistSession({ id, name: storageName, gameMode: settings.gameMode, players: newPlayers, currentPlayerIdx: 0, usedEmotions: [], updatedAt: Date.now() });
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
    setPlayers((session.players || []).map(p => ({
      ...p,
      age: playerAge(p),
    })));
    setCurrentPlayerIdx(session.currentPlayerIdx);
    setUsedEmotions(session.usedEmotions || []);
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
          onStart={() => setScreen('ageSelect')}
          sessions={sessions}
          onContinueSession={continueSession}
          onDeleteSession={deleteSession}
          settings={settings}
          onSettingsChange={updateSettings}
          initialShowArchive={enteredFromArchive}
          initialArchiveTab={sessionGameMode}
        />
      )}
      {screen === 'ageSelect' && (
        <AgeSelectScreen
          gameMode={settings.gameMode}
          onSelect={(ageMode, gameMode) => { updateSettings({ ageMode, gameMode }); setScreen('setup'); }}
          onBack={() => setScreen('welcome')}
        />
      )}
      {screen === 'setup' && (
        <PlayerSetup ageMode={settings.ageMode} gameMode={settings.gameMode} onStart={startGame} onBack={() => setScreen('ageSelect')} />
      )}
      {screen === 'turn' && (
        <TurnScreen
          playerName={players[currentPlayerIdx]?.name}
          playerAnimal={PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}
          initialAge={players[currentPlayerIdx] ? playerAge(players[currentPlayerIdx]) : (AGE_BY_MODE[settings.ageMode] || 'yetiskin')}
          groupName={players[currentPlayerIdx]?.groupName || null}
          timerDuration={settings.timerDuration}
          vibrationEnabled={settings.vibration}
          onEmotionDrawn={d => setEmotionData(d)}
          onTurnEnd={() => setScreen('roundResult')}
          usedEmotions={usedEmotions}
          onEmotionUsed={markEmotionUsed}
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
          nextPlayer={players[currentPlayerIdx]}
          nextAnimal={PLAYER_ANIMALS[currentPlayerIdx % PLAYER_ANIMALS.length]}
          onContinue={goToTurn}
          onHome={handleHome}
        />
      )}

      {showList && <EmotionListOverlay onClose={() => setShowList(false)} />}
      {showScoreboard && <Scoreboard players={players} prevPlayers={null} onClose={() => setShowScoreboard(false)} />}
    </div>
  );
}
