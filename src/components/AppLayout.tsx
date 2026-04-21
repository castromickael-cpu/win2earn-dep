import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '@/src/contexts/AppContext';
import { LayoutDashboard, Target, ShoppingBag, User, LogOut, Coins, Gamepad2, PlaySquare, StopCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, activeGame, startGameTracking, stopGameTracking } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Missões', path: '/quests', icon: Target },
    { name: 'Loja', path: '/store', icon: ShoppingBag },
    { name: 'Perfil', path: '/profile', icon: User },
  ];

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#050608]">
      {/* Sidebar Desktop */}
      <aside className="hidden w-64 flex-col border-r border-white/5 md:flex">
        <div className="flex h-16 items-center px-6 space-x-2">
          <div className="w-8 h-8 neon-bg rounded-lg flex items-center justify-center font-bold text-black border border-white/10"><Gamepad2 className="h-5 w-5" /></div>
          <span className="text-xl font-black tracking-tighter">WIN2EARN</span>
        </div>
        
        {/* User Card Mini */}
        <div className="px-4 py-4">
          <div className="flex items-center gap-3 p-3 glass">
            <img src={user.avatar} alt="Avatar" className="h-10 w-10 rounded-full border border-white/20" />
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-bold">{user.name}</p>
              <div className="flex items-center gap-1 text-xs neon-text font-bold">
                <Coins className="h-3 w-3" />
                <span>{user.w2eBalance} W2E</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tracker Widget */}
        <div className="px-4 pb-4">
          <div className="flex flex-col gap-2 p-3 glass relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-2xl">LIVE</div>
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</span>
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${activeGame ? 'bg-[#00f2ff]' : 'bg-slate-500'}`}></span>
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${activeGame ? 'bg-[#00f2ff]' : 'bg-slate-500'}`}></span>
                </span>
             </div>
             {activeGame ? (
               <>
                 <p className="text-sm font-bold neon-text truncate">{activeGame.name}</p>
                 <p className="text-xs text-slate-400 font-mono">{(activeGame.sessionTime / 60).toFixed(1)} min</p>
                 <Button variant="danger" size="sm" className="w-full mt-2 h-8 text-xs font-bold" onClick={stopGameTracking}>
                   <StopCircle className="w-3 h-3 mr-1" /> Encerrar
                 </Button>
               </>
             ) : (
               <>
                 <p className="text-xs text-slate-500 italic">Nenhum jogo em curso</p>
                 <Button variant="outline" size="sm" className="w-full mt-2 h-8 text-xs" onClick={() => startGameTracking('Valorant')}>
                   <PlaySquare className="w-3 h-3 mr-1" /> Simular Jogo
                 </Button>
               </>
             )}
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-bold transition-all ${
                  isActive 
                    ? 'glass neon-border text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'text-[#00f2ff]' : ''}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4">
          <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white" onClick={handleLogout}>
            <LogOut className="mr-3 h-5 w-5" />
            Sair
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col overflow-hidden bg-[#050608]">
        {/* Mobile Header */}
        <header className="flex h-16 items-center justify-between border-b border-white/10 px-4 md:hidden">
           <Link to="/" className="flex items-center space-x-2">
            <div className="w-6 h-6 neon-bg rounded-md flex items-center justify-center font-bold text-black border border-white/10"><Gamepad2 className="h-4 w-4" /></div>
            <span className="text-lg font-black tracking-tighter">WIN2EARN</span>
          </Link>
        </header>

        {/* Page Content scrolling */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
        
        {/* Mobile Bottom Navigation */}
        <nav className="flex h-16 items-center justify-around border-t border-white/10 bg-[#050608]/90 backdrop-blur pb-safe md:hidden">
          {navItems.map((item) => {
             const isActive = location.pathname.startsWith(item.path);
             return (
               <Link
                 key={item.name}
                 to={item.path}
                 className={`flex flex-col items-center justify-center gap-1 p-2 ${isActive ? 'neon-text' : 'text-slate-500'}`}
               >
                 <item.icon className="h-5 w-5" />
                 <span className="text-[10px] font-bold uppercase">{item.name}</span>
               </Link>
             )
          })}
        </nav>
      </main>
    </div>
  );
};
