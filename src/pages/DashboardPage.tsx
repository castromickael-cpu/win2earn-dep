import React from 'react';
import { useAppContext } from '@/src/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Progress } from '@/src/components/ui/Progress';
import { Button } from '@/src/components/ui/Button';
import { Coins, Clock, Target, Trophy, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const mockChartData = [
  { name: 'Seg', pontos: 120 },
  { name: 'Ter', pontos: 200 },
  { name: 'Qua', pontos: 150 },
  { name: 'Qui', pontos: 300 },
  { name: 'Sex', pontos: 250 },
  { name: 'Sáb', pontos: 400 },
  { name: 'Dom', pontos: 350 },
];

export const DashboardPage: React.FC = () => {
  const { user, quests } = useAppContext();

  if (!user) return null;

  const activeQuests = quests.filter(q => q.status === 'active').slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Central do Jogador</h1>
          <p className="text-sm text-slate-400">Acompanhe seu progresso e ganhos recentes.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass flex flex-col justify-between neon-border relative shadow-[0_0_20px_rgba(0,242,255,0.05)]">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] uppercase tracking-widest text-slate-400">Saldo Atual</CardTitle>
            <Coins className="h-4 w-4 text-[#00f2ff]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono neon-text">{user.w2eBalance} W$</div>
            <p className="text-xs text-white opacity-70 flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1" /> +15% desde ontem
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] uppercase tracking-widest text-slate-400">Tempo Jogado</CardTitle>
            <Clock className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{user.playtimeHours.toFixed(1)}<span className="text-sm">h</span></div>
            <p className="text-xs text-slate-500 mt-1">Total orgânico</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] uppercase tracking-widest text-slate-400">Missões</CardTitle>
            <Target className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{quests.filter(q => q.status !== 'active').length}</div>
            <Progress value={quests.filter(q => q.status !== 'active').length} max={quests.length} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] uppercase tracking-widest text-slate-400">Patente</CardTitle>
            <Trophy className="h-4 w-4 text-[#0066ff]" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold uppercase">{user.rank}</div>
            <p className="text-xs text-[#0066ff] mt-1 font-bold">Top 15% local</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Ganhos da Semana</CardTitle>
          </CardHeader>
          <CardContent className="pl-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPontos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#cbd5e1" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#cbd5e1" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(5, 6, 8, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#00f2ff', fontWeight: 'bold' }}
                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
                  />
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <Area type="monotone" dataKey="pontos" stroke="#00f2ff" strokeWidth={2} fillOpacity={1} fill="url(#colorPontos)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Operações Ativas</CardTitle>
            <Link to="/quests" className="text-[10px] uppercase font-bold text-[#0066ff] hover:text-white transition-colors">Visualizar</Link>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-4">
              {activeQuests.map(quest => (
                <div key={quest.id} className="p-4 bg-white/5 border border-white/5 rounded-lg flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-white">{quest.title}</span>
                    <span className="text-[#00f2ff] font-mono font-bold">+{quest.reward} W$</span>
                  </div>
                  <Progress value={quest.progress} max={quest.target} />
                  <div className="flex justify-between text-[10px] uppercase font-bold text-slate-500">
                    <span>{quest.progress}/{quest.target}</span>
                    <span>{Math.round((quest.progress / quest.target) * 100)}%</span>
                  </div>
                </div>
              ))}
              {activeQuests.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center text-slate-500 py-8">
                  <Target className="h-8 w-8 mb-2 opacity-20" />
                  <p className="text-xs font-bold uppercase tracking-widest">Aguardando Ordens</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
