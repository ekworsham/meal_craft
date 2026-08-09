// app/login/page.tsx
import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm">
        <h1 className="text-xl">Good Meals Start Here.</h1>
        <LoginForm />
      </div>
    </main>
  );
}