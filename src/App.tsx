import { GameScreen } from './components/game/GameScreen';
import { LevelSelect } from './components/layout/LevelSelect';
import { MainMenu } from './components/layout/MainMenu';
import { HelpModal } from './components/modals/HelpModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { useGameStore } from './store/useGameStore';

export function App() {
  const screen = useGameStore((s) => s.screen);
  const activeModal = useGameStore((s) => s.activeModal);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {screen === 'menu' && <MainMenu />}
      {screen === 'level' && <LevelSelect />}
      {screen === 'game' && <GameScreen />}

      {activeModal === 'help' && <HelpModal />}
      {activeModal === 'settings' && <SettingsModal />}
    </main>
  );
}

export default App;
