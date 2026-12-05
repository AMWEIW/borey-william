import { Register } from '../components/Register';

interface RegisterPageProps {
  onNavigate: (to: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  return (
    <main id="main" className="page-register">
      <Register
        onSuccess={() => onNavigate('/thank-you')}
        onBack={() => onNavigate('/')}
      />
    </main>
  );
}
