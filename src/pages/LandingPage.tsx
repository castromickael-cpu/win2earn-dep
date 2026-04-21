import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Gamepad2, Coins, Trophy, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAppContext } from '@/src/contexts/AppContext';

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-[#050608] text-slate-200">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/5 bg-[#050608]/80 px-6 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 neon-bg rounded-lg flex items-center justify-center font-bold text-black border border-white/10"><Gamepad2 className="h-5 w-5" /></div>
          <span className="text-xl font-black tracking-tighter text-white">WIN2EARN</span>
        </div>
        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <Button onClick={() => navigate('/dashboard')} variant="default">Acessar Painel</Button>
          ) : (
            <>
              <Button onClick={() => navigate('/login')} variant="ghost" className="hidden sm:inline-flex">Entrar</Button>
              <Button onClick={() => navigate('/login')} variant="default">Cadastre-se</Button>
            </>
          )}
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0066ff]/20 via-[#050608] to-[#050608]"></div>
          <div className="container relative mx-auto px-4 text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-black tracking-tight text-white sm:text-7xl">
              Seu tempo de jogo agora vale <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#0066ff]">recompensas reais.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
              Jogue seus games favoritos, complete missões diárias e troque seus pontos (W$) por skins, moedas in-game e equipamentos. Sem pay-to-win, apenas play-to-earn.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="w-full sm:w-auto text-base group" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}>
                Começar a Ganhar <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base" onClick={() => navigate('/store')}>
                Ver Catálogo
              </Button>
            </div>
            
            <div className="mt-20 grid grid-cols-2 gap-4 border-t border-white/5 pt-10 sm:grid-cols-4 lg:gap-8 lg:px-20">
               {[
                 { label: "Jogadores Ativos", value: "100k+" },
                 { label: "Jogos Suportados", value: "50+" },
                 { label: "Recompensas Entregues", value: "R$ 1M+" },
                 { label: "Missões Diárias", value: "10k+" },
               ].map((stat, i) => (
                 <div key={i} className="flex flex-col items-center justify-center">
                   <span className="text-3xl font-black neon-text font-mono">{stat.value}</span>
                   <span className="text-[10px] text-slate-500 mt-2 uppercase tracking-widest font-bold">{stat.label}</span>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Features Form */}
        <section className="bg-white/5 border-t border-white/5 py-24">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Como funciona o Win2Earn?</h2>
              <p className="mt-4 text-slate-400">Um ecossistema criado para valorizar a sua dedicação.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: 'Jogue e Pontue',
                  description: 'Nosso app monitora seu tempo de jogo automaticamente. Cada minuto conta para o seu saldo.',
                  icon: Zap,
                },
                {
                  title: 'Complete Missões',
                  description: 'Desafios diários e semanais em vários jogos para você acelerar seus ganhos.',
                  icon: Trophy,
                },
                {
                  title: 'Troque por Skins',
                  description: 'Use seus W$ na nossa loja para resgatar V-Bucks, RP, skins e gift cards.',
                  icon: Coins,
                },
              ].map((feature, i) => (
                <div key={i} className="glass p-8 transition-colors hover:bg-white/5 hover:border-[#00f2ff]/30 hover:shadow-[0_0_20px_rgba(0,242,255,0.1)]">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <footer className="border-t border-white/5 py-12 text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-[#00f2ff]" />
          <span className="text-sm">Plataforma 100% Segura e Verificada</span>
        </div>
        <p>&copy; 2026 Win2Earn. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};
