import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '@/src/contexts/AppContext';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/Card';
import { Gamepad2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 800);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050608] text-slate-200 p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0066ff]/10 via-[#050608] to-[#050608]"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 neon-bg rounded-xl flex items-center justify-center font-bold text-black border border-white/10"><Gamepad2 className="h-6 w-6" /></div>
            <span className="text-3xl font-black tracking-tighter text-white">WIN2EARN</span>
          </Link>
        </div>

        <Card className="glass border-white/10">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-2xl">Bem-vindo de volta</CardTitle>
            <CardDescription>Faça login para continuar ganhando</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="Seu e-mail gamer"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Input
                  id="password"
                  type="password"
                  placeholder="Sua senha secreta"
                  required
                  disabled={isLoading}
                />
              </div>
              <Button type="submit" className="w-full h-11 text-base font-bold neon-bg text-black uppercase tracking-widest" disabled={isLoading}>
                {isLoading ? 'Conectando...' : 'Entrar'}
              </Button>
            </form>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
                <span className="bg-[#050608] px-2 text-slate-500">Ou continue com</span>
              </div>
            </div>

            <Button
              variant="outline"
              type="button"
              className="w-full h-11"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-white/5 pt-6">
            <p className="text-sm text-slate-400">
              Não tem uma conta? <span className="font-bold text-[#00f2ff] hover:opacity-80 cursor-pointer uppercase tracking-widest text-[10px]">Cadastre-se</span>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
