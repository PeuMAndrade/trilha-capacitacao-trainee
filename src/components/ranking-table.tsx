import { motion } from 'motion/react';
import { TrendingUp, Minus, TrendingDown } from 'lucide-react';

interface Trainee {
  nome: string;
  pontuacao: number;
  conquistas?: string[];
  posicao?: number;
}

interface RankingTableProps {
  data: Trainee[];
}

export function RankingTable({ data }: RankingTableProps) {
  const getPositionBadge = (position: number) => {
    if (position === 1) return '🥇';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return `${position}º`;
  };

  const getTrendIcon = (position: number) => {
    if (position <= 3) return <TrendingUp className="h-4 w-4 text-green-400" />;
    if (position <= 7) return <Minus className="h-4 w-4 text-yellow-400" />;
    return <TrendingDown className="h-4 w-4 text-red-400" />;
  };

  const maxScore = Math.max(...data.map((t) => t.pontuacao));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Desktop Table */}
      <div className="hidden md:block bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-purple-900/50">
                <th className="px-6 py-4 text-left text-sm text-gray-400">Posição</th>
                <th className="px-6 py-4 text-left text-sm text-gray-400">Trainee</th>
                <th className="px-6 py-4 text-right text-sm text-gray-400">Pontuação</th>
              </tr>
            </thead>
            <tbody>
              {data.map((trainee, index) => (
                <motion.tr
                  key={trainee.nome}
                  className="border-b border-purple-500/10 hover:bg-purple-900/20 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getPositionBadge(trainee.posicao || index + 1)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white">{trainee.nome}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-cyan-400">{trainee.pontuacao}</span>
                    <span className="text-gray-500 text-sm ml-1">NPCPoints</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {data.map((trainee, index) => (
          <motion.div
            key={trainee.nome}
            className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-xl p-4 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{getPositionBadge(trainee.posicao || index + 1)}</span>
                <div>
                  <h3 className="text-white">{trainee.nome}</h3>
                  <p className="text-sm text-gray-400">{trainee.conquistas?.length || 0} conquistas</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl text-cyan-400">{trainee.pontuacao}</p>
                <p className="text-xs text-gray-500">NPCPoints</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}