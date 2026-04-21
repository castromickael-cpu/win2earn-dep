import React, { useState } from 'react';
import { useAppContext } from '@/src/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Input } from '@/src/components/ui/Input';
import { User, Mail, Trophy, Coins, History, ArrowDownLeft, ArrowUpRight, LogOut, Edit2, Check, X, Camera } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export const ProfilePage: React.FC = () => {
  const { user, transactions, logout, updateUserName, updateUserAvatar } = useAppContext();
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState('');
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const [newAvatar, setNewAvatar] = useState('');

  if (!user) return null;

  const handleEditClick = () => {
    setNewName(user.name);
    setIsEditingName(true);
  };

  const handleSaveName = () => {
    if (newName.trim()) {
      updateUserName(newName.trim());
      setIsEditingName(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditingName(false);
  };

  const handleEditAvatarClick = () => {
    setNewAvatar(user.avatar);
    setIsEditingAvatar(true);
  };

  const handleSaveAvatar = () => {
    if (newAvatar.trim()) {
      updateUserAvatar(newAvatar.trim());
      setIsEditingAvatar(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
         <h1 className="text-2xl font-bold tracking-tight text-white">Meu Perfil</h1>
         <p className="text-sm text-slate-400">Gerencie sua conta e visualize seu histórico.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <div className="relative mb-4 group cursor-pointer" onClick={handleEditAvatarClick} title="Trocar foto de perfil">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#0066ff] to-[#00f2ff] opacity-50 blur transition-all group-hover:opacity-100"></div>
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#050608]">
                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <Camera className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            {isEditingAvatar && (
              <div className="flex w-full justify-center items-center gap-2 mb-4">
                 <Input 
                  value={newAvatar} 
                  onChange={(e) => setNewAvatar(e.target.value)} 
                  placeholder="URL da imagem..."
                  className="h-8 py-1 px-2 text-xs bg-[#050608] border-[#00f2ff]/30 text-white w-40 focus-visible:ring-1 focus-visible:ring-[#00f2ff]"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveAvatar()}
                />
                <Button size="icon" variant="ghost" onClick={handleSaveAvatar} className="h-8 w-8 shrink-0 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10">
                  <Check className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setIsEditingAvatar(false)} className="h-8 w-8 shrink-0 text-red-400 hover:text-red-300 hover:bg-red-400/10">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            {isEditingName ? (
              <div className="flex items-center gap-2 mb-1">
                <Input 
                  value={newName} 
                  onChange={(e) => setNewName(e.target.value)} 
                  className="h-8 py-1 px-2 text-center text-sm font-bold bg-[#050608] border-[#00f2ff]/30 text-white w-32 focus-visible:ring-1 focus-visible:ring-[#00f2ff]"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                />
                <Button size="icon" variant="ghost" onClick={handleSaveName} className="h-8 w-8 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10">
                  <Check className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={handleCancelEdit} className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-400/10">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-white">{user.name}</h2>
                <button onClick={handleEditClick} className="text-slate-500 hover:text-[#00f2ff] transition-colors" title="Editar nome">
                  <Edit2 className="h-4 w-4" />
                </button>
              </div>
            )}
            
            <div className="flex items-center text-sm text-slate-400 mt-1">
              <Mail className="w-3 h-3 mr-1" />
              {user.email}
            </div>
            <Badge variant="outline" className="mt-4 border-[#00f2ff]/50 text-[#00f2ff]">
              <Trophy className="w-3 h-3 mr-1" />
              {user.rank}
            </Badge>

            <div className="w-full mt-6 space-y-3">
               <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Saldo</span>
                  <span className="font-bold text-white flex items-center">
                    <Coins className="w-4 h-4 mr-1 text-[#00f2ff]" />
                    {user.w2eBalance} W$
                  </span>
               </div>
               <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Tempo Jogado</span>
                  <span className="font-bold text-white font-mono">{user.playtimeHours.toFixed(1)}h</span>
               </div>
            </div>

            <Button variant="ghost" className="w-full mt-6 text-slate-400 hover:text-white hover:bg-red-500/20 hover:text-red-400" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" /> Sair da Conta
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-xs uppercase font-bold tracking-widest text-slate-400">
              <History className="w-4 h-4 mr-2" />
              Histórico de Transações
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.length > 0 ? transactions.map(tx => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg glass border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-full ${tx.type === 'earn' ? 'bg-[#00f2ff]/20 text-[#00f2ff]' : 'bg-red-500/20 text-red-400'}`}>
                       {tx.type === 'earn' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{tx.description}</p>
                      <p className="text-xs text-slate-400 font-mono">{new Date(tx.date).toLocaleDateString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <div className={`font-bold font-mono ${tx.type === 'earn' ? 'text-[#00f2ff]' : 'text-slate-300'}`}>
                    {tx.type === 'earn' ? '+' : '-'}{tx.amount}
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-slate-500">
                  <p>Nenhuma transação encontrada.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
