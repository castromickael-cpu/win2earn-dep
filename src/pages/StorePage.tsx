import React, { useState } from 'react';
import { useAppContext } from '@/src/contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Coins, Search, ShoppingCart } from 'lucide-react';
import { Input } from '@/src/components/ui/Input';

export const StorePage: React.FC = () => {
  const { user, storeItems, purchaseItem } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'currency' | 'skin' | 'hardware'>('all');

  const filteredItems = storeItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Mercado Negro (Loja)</h1>
          <p className="text-sm text-slate-400">Troque seus suados W$ por recompensas reais.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-[#00f2ff]/30 bg-[#00f2ff]/10 px-4 py-2 text-[#00f2ff]">
          <Coins className="w-5 h-5" />
          <span className="font-bold font-mono">{user?.w2eBalance} W$</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input 
            placeholder="Buscar recompensas..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {(['all', 'currency', 'skin', 'hardware'] as const).map(cat => (
             <Button 
               key={cat}
               variant={categoryFilter === cat ? 'default' : 'outline'}
               size="sm"
               onClick={() => setCategoryFilter(cat)}
               className="capitalize"
             >
               {cat === 'all' ? 'Todos' : cat === 'currency' ? 'Moedas' : cat === 'skin' ? 'Skins' : 'Equips'}
             </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map(item => (
          <Card key={item.id} className="group overflow-hidden flex flex-col">
            <div className="relative h-48 w-full overflow-hidden bg-[#050608] flex items-center justify-center p-6 text-center border-b border-white/5">
              <img 
                src={item.image} 
                alt={item.name} 
                className="absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/40 to-transparent"></div>
              <p className="text-sm text-white font-bold relative z-10 drop-shadow-md">{item.description}</p>
              <Badge variant="secondary" className="absolute top-3 left-3 bg-[#050608]/80 backdrop-blur-md uppercase text-[10px] z-20">
                {item.category === 'currency' ? 'Moedas' : item.category === 'skin' ? 'Skins' : 'Hardware'}
              </Badge>
            </div>
            <CardHeader className="flex-1 pb-2 pt-4">
              <CardTitle className="text-lg font-bold text-white line-clamp-1">{item.name}</CardTitle>
            </CardHeader>
            <CardFooter className="flex items-center justify-between pt-2">
               <div className="flex items-center gap-1 font-bold text-[#00f2ff] font-mono">
                  <Coins className="w-4 h-4" />
                  {item.price}
               </div>
               <Button 
                 size="sm" 
                 disabled={!user || user.w2eBalance < item.price}
                 onClick={() => purchaseItem(item.id)}
                 variant={(user && user.w2eBalance >= item.price) ? 'default' : 'outline'}
               >
                 <ShoppingCart className="w-4 h-4 mr-1.5" />
                 Comprar
               </Button>
            </CardFooter>
          </Card>
        ))}
        {filteredItems.length === 0 && (
          <div className="col-span-full text-center py-20 text-slate-500">
            <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>Nenhum item encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};
