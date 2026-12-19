import { useState } from 'react';
import { ContactErrorDialog } from '../components/ContactErrorDialog';
import { Register } from '../components/Register';

interface RegisterPageProps {
  onNavigate: (to: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [errorState, setErrorState] = useState<{
    open: boolean;
    isLimit: boolean;
  }>({ open: false, isLimit: false });

  return (
    <main id="main" className="page-register">
      <Register
        onSuccess={() => onNavigate('/thank-you')}
        onError={(info) =>
          setErrorState({ open: true, isLimit: Boolean(info?.isLimit) })
        }
        onBack={() => onNavigate('/')}
      />
      <ContactErrorDialog
        open={errorState.open}
        isLimit={errorState.isLimit}
        onClose={() => setErrorState((prev) => ({ ...prev, open: false }))}
      />
    </main>
  );
}
