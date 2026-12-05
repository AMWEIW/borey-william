import { useState } from 'react';
import { HowBuyingWorks } from '../components/HowBuyingWorks';
import { Ownership } from '../components/Ownership';

interface OwnershipPageProps {
  onNavigate: (to: string) => void;
}

export function OwnershipPage({ onNavigate }: OwnershipPageProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleJumpToOwnership = () => {
    document
      .getElementById('ownership')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToStep = (stepIndex: number) => {
    setActiveStepIndex(stepIndex);
    document
      .getElementById('how-buying-works')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main" className="page-ownership">
      <HowBuyingWorks
        onNavigate={onNavigate}
        activeStepIndex={activeStepIndex}
        onSelectStep={setActiveStepIndex}
        onJumpToOwnership={handleJumpToOwnership}
      />

      <Ownership
        onNavigate={onNavigate}
        activeStepIndex={activeStepIndex}
        onJumpToStep={handleJumpToStep}
      />
    </main>
  );
}
