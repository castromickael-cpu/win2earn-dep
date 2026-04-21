import React, { useState } from 'react';
import { useAppContext } from '@/src/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/Card';
import { Progress } from '@/src/components/ui/Progress';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Target, CheckCircle2, Gift } from 'lucide-react';

export const QuestsPage: React.FC = () => {
  const { quests, claimQuest } = useAppContext();
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly'>('daily');

  const filteredQuests = quests.filter(q => q.type === activeTab);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Missões</h1>
        <p className="text-sm text-slate-400">Complete desafios para ganhar W$ extras.</p>
      </div>

      <div className="flex border-b border-white/5">
        <button
          className={`px-4 py-3 text-[10px] uppercase font-bold tracking-widest transition-colors ${activeTab === 'daily' ? 'border-b-2 border-[#00f2ff] neon-text' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setActiveTab('daily')}
        >
          Diárias
        </button>
        <button
          className={`px-4 py-3 text-[10px] uppercase font-bold tracking-widest transition-colors ${activeTab === 'weekly' ? 'border-b-2 border-[#00f2ff] neon-text' : 'text-slate-400 hover:text-white'}`}
          onClick={() => setActiveTab('weekly')}
        >
          Semanais
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredQuests.map(quest => (
          <Card key={quest.id} className={`transition-all ${quest.status === 'completed' ? 'border-[#00f2ff]/30 bg-[#00f2ff]/5 neon-border' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg text-white font-bold">{quest.title}</CardTitle>
                    {quest.status === 'completed' && <Badge variant="completed">Concluída</Badge>}
                    {quest.status === 'claimed' && <Badge variant="outline">Resgatado</Badge>}
                  </div>
                  <CardDescription className="text-xs text-slate-400">{quest.description}</CardDescription>
                </div>
                <div className="flex items-center gap-1 font-bold neon-text bg-[#00f2ff]/10 px-3 py-1 rounded border border-[#00f2ff]/20 text-xs">
                  <Gift className="w-4 h-4 mr-1" />
                  +{quest.reward} W$
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mt-2">
                <Progress 
                  value={quest.progress} 
                  max={quest.target} 
                  indicatorClassName={quest.status === 'completed' ? 'bg-[#00f2ff]' : 'bg-[#0066ff]'} 
                />
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-slate-500">
                  <span>Progresso: {quest.progress}/{quest.target}</span>
                  <span>{Math.round((Math.min(quest.progress, quest.target) / quest.target) * 100)}%</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              {quest.status === 'completed' ? (
                <Button className="w-full neon-bg text-black" onClick={() => claimQuest(quest.id)}>
                  Resgatar Recompensa
                </Button>
              ) : quest.status === 'claimed' ? (
                <Button variant="outline" className="w-full text-slate-400" disabled>
                   <CheckCircle2 className="w-4 h-4 mr-2" /> Resgatado
                </Button>
              ) : (
                <Button variant="outline" className="w-full opacity-50 bg-black/20" disabled>
                  Em Andamento
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
        {filteredQuests.length === 0 && (
          <div className="col-span-2 text-center py-12 text-slate-500">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>Nenhuma missão encontrada para esta aba.</p>
          </div>
        )}
      </div>
    </div>
  );
};
