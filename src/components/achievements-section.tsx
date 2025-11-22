import { motion } from 'motion/react';
import { Rocket, Zap, Star, Target, Award, Crown, Flame, Trophy, GitCommit, TrendingUp } from 'lucide-react';

interface Trainee {
  nome: string;
  pontuacao: number;
  conquistas?: string[];
  posicao?: number;
}

interface AchievementsSectionProps {
  data: Trainee[];
}

const achievementIcons: { [key: string]: { icon: any; color: string; label: string } } = {
  'Primeiro Commit': { icon: GitCommit, color: 'text-green-400', label: 'Primeiro Commit' },
  'Top 1 da Semana': { icon: Crown, color: 'text-yellow-400', label: 'Top 1 da Semana' },
  'Mestre das Rotas': { icon: Target, color: 'text-purple-400', label: 'Mestre das Rotas' },
  '100 pontos conquistados': { icon: Trophy, color: 'text-cyan-400', label: '100 Pontos' },
  'Explorador Espacial': { icon: Rocket, color: 'text-blue-400', label: 'Explorador' },
  'Velocidade da Luz': { icon: Zap, color: 'text-yellow-300', label: 'Velocidade' },
  'Estrela em Ascensão': { icon: Star, color: 'text-orange-400', label: 'Ascensão' },
  'Campeão': { icon: Award, color: 'text-red-400', label: 'Campeão' },
  'Sequência de Fogo': { icon: Flame, color: 'text-orange-500', label: 'Sequência' },
  'Crescimento Constante': { icon: TrendingUp, color: 'text-green-300', label: 'Crescimento' },
};

export function AchievementsSection({ data }: AchievementsSectionProps) {
  const getAchievementIcon = (achievement: string) => {
    // Encontrar correspondência exata ou parcial
    const match = Object.keys(achievementIcons).find((key) =>
      achievement.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(achievement.toLowerCase())
    );

    if (match) {
      return achievementIcons[match];
    }

    // Default icon
    return { icon: Star, color: 'text-purple-400', label: achievement };
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((trainee, index) => {
          const Icon = trainee.posicao && trainee.posicao <= 3 ? Trophy : Rocket;
          const borderColor =
            trainee.posicao === 1
              ? 'border-yellow-400/50'
              : trainee.posicao === 2
              ? 'border-gray-400/50'
              : trainee.posicao === 3
              ? 'border-orange-400/50'
              : 'border-purple-500/30';

          return (
            <motion.div
              key={trainee.nome}
              className={`bg-gradient-to-br from-purple-900/30 to-blue-900/30 border ${borderColor} rounded-xl p-6 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/20">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/50 to-blue-600/50 border border-purple-400/50 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-purple-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white truncate">{trainee.nome}</h3>
                  <p className="text-sm text-gray-400">
                    {trainee.posicao}º lugar • {trainee.pontuacao} NPCPoints
                  </p>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <p className="text-xs text-purple-300 mb-3">
                  {trainee.conquistas?.length || 0} Conquista{(trainee.conquistas?.length || 0) !== 1 ? 's' : ''}
                </p>

                {trainee.conquistas && trainee.conquistas.length > 0 ? (
                  <div className="space-y-2">
                    {trainee.conquistas.slice(0, 4).map((achievement, i) => {
                      const { icon: AchievementIcon, color, label } = getAchievementIcon(achievement);

                      return (
                        <motion.div
                          key={i}
                          className="flex items-center gap-3 bg-black/30 border border-purple-500/20 rounded-lg p-2 hover:bg-black/50 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                        >
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 flex items-center justify-center flex-shrink-0`}>
                            <AchievementIcon className={`h-4 w-4 ${color}`} />
                          </div>
                          <span className="text-sm text-gray-300 truncate">{achievement}</span>
                        </motion.div>
                      );
                    })}

                    {trainee.conquistas.length > 4 && (
                      <div className="text-center pt-2">
                        <span className="text-xs text-gray-500">
                          +{trainee.conquistas.length - 4} conquista{trainee.conquistas.length - 4 !== 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Star className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Nenhuma conquista ainda</p>
                    <p className="text-xs text-gray-600 mt-1">Continue explorando a galáxia!</p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}