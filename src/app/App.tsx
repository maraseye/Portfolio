import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Hud, useKeys, type ScreenId } from './ui-kit';
import { Home, Projects, Skills, Parcours, About, Contact } from './screens';

const SCREENS: Record<ScreenId, typeof Home> = {
  home: Home,
  projets: Projects,
  competences: Skills,
  parcours: Parcours,
  apropos: About,
  contact: Contact,
};

function readHash(): ScreenId {
  const h = decodeURIComponent(window.location.hash.slice(1));
  return h in SCREENS ? (h as ScreenId) : 'home';
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>(readHash);

  useEffect(() => {
    const onHash = () => setScreen(readHash());
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  const go = useCallback((s: ScreenId) => {
    if (s === 'home') {
      if (window.location.hash) history.pushState(null, '', window.location.pathname + window.location.search);
      setScreen('home');
    } else {
      window.location.hash = s;
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  useKeys({
    Escape: () => go('home'),
    Backspace: () => go('home'),
  });

  const Screen = SCREENS[screen];

  return (
    <div className="app">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screen}
          className="scr-wrap"
          initial={{ clipPath: 'polygon(0% 0%, 0% 0%, -25% 100%, -25% 100%)' }}
          animate={{ clipPath: 'polygon(0% 0%, 125% 0%, 100% 100%, -25% 100%)' }}
          exit={{ opacity: 0, x: -40, transition: { duration: 0.18 } }}
          transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
        >
          <Screen go={go} />
        </motion.div>
      </AnimatePresence>
      <Hud screen={screen} go={go} />
    </div>
  );
}
