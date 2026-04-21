import React, { createContext, useContext, useState, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  w2eBalance: number;
  playtimeHours: number;
  rank: string;
}

type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'earn' | 'spend';
}

type Quest = {
  id: string;
  title: string;
  description: string;
  reward: number;
  progress: number;
  target: number;
  status: 'active' | 'completed' | 'claimed';
  type: 'daily' | 'weekly';
}

type StoreItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'skin' | 'currency' | 'hardware';
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id' | 'date'>) => void;
  quests: Quest[];
  claimQuest: (id: string) => void;
  storeItems: StoreItem[];
  purchaseItem: (id: string) => void;
  activeGame: { name: string; sessionTime: number } | null;
  startGameTracking: (gameName: string) => void;
  stopGameTracking: () => void;
  updateUserName: (name: string) => void;
  updateUserAvatar: (avatarUrl: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialQuests: Quest[] = [
  { id: 'q1', title: 'Jogar por 2 horas', description: 'Acumule 2 horas de jogo em qualquer título.', reward: 100, progress: 1.5, target: 2.0, status: 'active', type: 'daily' },
  { id: 'q2', title: 'Vitória Royale', description: 'Vença 1 partida no Fortnite ou Warzone.', reward: 250, progress: 1, target: 1, status: 'completed', type: 'daily' },
  { id: 'q3', title: 'Semana Cheia', description: 'Faça login 7 dias seguidos.', reward: 500, progress: 4, target: 7, status: 'active', type: 'weekly' },
  { id: 'q4', title: 'Amigo Fiel', description: 'Jogue 5 partidas em grupo.', reward: 150, progress: 5, target: 5, status: 'completed', type: 'weekly' },
];

const initialStoreItems: StoreItem[] = [
  { id: 's1', name: '1000 V-Bucks', description: 'Moeda in-game para Fortnite', price: 1500, image: 'https://images.unsplash.com/photo-1614680376408-144b80e8e6ab?w=600&auto=format&fit=crop&q=80', category: 'currency' },
  { id: 's2', name: 'Skin Valorant: Prime Vandal', description: 'Skin premium para o rifle Vandal', price: 2500, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80', category: 'skin' },
  { id: 's3', name: 'Gift Card Steam R$ 50', description: 'Adicione R$ 50 na sua carteira Steam', price: 3000, image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&auto=format&fit=crop&q=80', category: 'currency' },
  { id: 's4', name: 'Mouse Gamer RGB', description: 'Mouse de alta precisão 10.000 DPI', price: 8000, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb5c80d7?w=600&auto=format&fit=crop&q=80', category: 'hardware' },
];

const initialTransactions: Transaction[] = [
  { id: 't1', date: '2026-04-19T10:00:00Z', description: 'Recompensa de Login Diário', amount: 50, type: 'earn' },
  { id: 't2', date: '2026-04-18T15:30:00Z', description: 'Missão: First Blood', amount: 100, type: 'earn' },
  { id: 't3', date: '2026-04-15T20:15:00Z', description: 'Compra de 500 V-Bucks', amount: 800, type: 'spend' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [quests, setQuests] = useState<Quest[]>(initialQuests);
  const [storeItems] = useState<StoreItem[]>(initialStoreItems);
  const [activeGame, setActiveGame] = useState<{ name: string; sessionTime: number } | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeGame) {
      interval = setInterval(() => {
        setActiveGame(prev => prev ? { ...prev, sessionTime: prev.sessionTime + 1 } : null);
        
        // Add tiny amount of balance over time for realism (every 10 seconds = 1 W2E in prototype)
        if (activeGame.sessionTime > 0 && activeGame.sessionTime % 10 === 0) {
           setUser(prev => prev ? { ...prev, w2eBalance: prev.w2eBalance + 1, playtimeHours: prev.playtimeHours + (10 / 3600) } : null);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeGame]);

  const login = () => {
    setUser({
      id: 'u1',
      name: 'PlayerOne',
      email: 'player@example.com',
      avatar: 'https://picsum.photos/seed/avatar1/150/150',
      w2eBalance: 1250,
      playtimeHours: 42.5,
      rank: 'Platina III'
    });
  };

  const logout = () => {
    setUser(null);
    setActiveGame(null);
  };

  const addTransaction = (t: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    setTransactions([newTx, ...transactions]);
    if (user) {
      setUser({
        ...user,
        w2eBalance: t.type === 'earn' ? user.w2eBalance + t.amount : user.w2eBalance - t.amount
      });
    }
  };

  const claimQuest = (id: string) => {
    const quest = quests.find(q => q.id === id);
    if (quest && quest.status === 'completed') {
      setQuests(quests.map(q => q.id === id ? { ...q, status: 'claimed' } : q));
      addTransaction({ description: `Recompensa: ${quest.title}`, amount: quest.reward, type: 'earn' });
    }
  };

  const purchaseItem = (id: string) => {
    const item = storeItems.find(i => i.id === id);
    if (item && user && user.w2eBalance >= item.price) {
      addTransaction({ description: `Compra: ${item.name}`, amount: item.price, type: 'spend' });
      alert(`Compra realizada com sucesso! Você obteve: ${item.name}`);
    } else {
      alert('Saldo insuficiente!');
    }
  };

  const startGameTracking = (gameName: string) => {
    setActiveGame({ name: gameName, sessionTime: 0 });
  };

  const stopGameTracking = () => {
    if (activeGame) {
      addTransaction({ description: `Sessão de Jogo: ${activeGame.name}`, amount: Math.floor(activeGame.sessionTime / 10), type: 'earn' });
      setActiveGame(null);
    }
  };

  const updateUserName = (name: string) => {
    if (user) {
      setUser({ ...user, name });
    }
  };

  const updateUserAvatar = (avatarUrl: string) => {
    if (user) {
      setUser({ ...user, avatar: avatarUrl });
    }
  };

  return (
    <AppContext.Provider value={{
      user, isAuthenticated: !!user, login, logout,
      transactions, addTransaction,
      quests, claimQuest,
      storeItems, purchaseItem,
      activeGame, startGameTracking, stopGameTracking, updateUserName, updateUserAvatar
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within an AppProvider");
  return context;
};
