import { LoginForm } from '@/components/login-form';
import { AuthLayout } from '@/components/auth-layout';

export default function UserLoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
