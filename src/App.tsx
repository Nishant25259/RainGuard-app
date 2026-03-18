import { useState } from 'react';
import type { Worker, TabId } from './types';
import BottomNav from './components/BottomNav';
import RegisterScreen from './components/screens/RegisterScreen';
import HomeTab       from './components/screens/HomeTab';
import CoverageTab   from './components/screens/CoverageTab';
import PayoutsTab    from './components/screens/PayoutsTab';
import SimulatorTab  from './components/screens/SimulatorTab';
import TrustTab      from './components/screens/TrustTab';

export default function App() {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [tab, setTab] = useState<TabId>('home');

  const handleRegister = (form: Worker) => {
    setWorker({ ...form, name: form.name || 'Ravi Kumar' });
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
      <div className="frame">
        {!worker ? (
          <RegisterScreen onRegister={handleRegister} />
        ) : (
          <>
            <div className="scroll">
              {tab === 'home'      && <HomeTab      worker={worker} />}
              {tab === 'coverage'  && <CoverageTab  worker={worker} />}
              {tab === 'payouts'   && <PayoutsTab   worker={worker} />}
              {tab === 'simulator' && <SimulatorTab worker={worker} />}
              {tab === 'trust'     && <TrustTab />}
            </div>
            <BottomNav active={tab} onChange={setTab} />
          </>
        )}
      </div>
    </div>
  );
}