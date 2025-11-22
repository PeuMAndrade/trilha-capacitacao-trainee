import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Trainee {
  nome: string;
  pontuacao: number;
  conquistas?: string[];
  posicao?: number;
  imageUrl?: string;
}

interface PodiumProps {
  data: Trainee[];
}

export function Podium({ data }: PodiumProps) {
  // Pegar os 3 primeiros colocados
  const topThree = data.slice(0, 3);
  
  // Reordenar para ter 2º, 1º, 3º (visual do pódio)
  const podiumOrder = topThree.length >= 3 
    ? [topThree[1], topThree[0], topThree[2]]
    : topThree.length === 2
    ? [topThree[1], topThree[0]]
    : topThree;

  const getPositionLabel = (position: number) => {
    if (position === 1) return '1º';
    if (position === 2) return '2º';
    if (position === 3) return '3º';
    return `${position}º`;
  };

  const getGradient = (position: number) => {
    if (position === 1) return 'from-yellow-500/20 to-yellow-600/20 border-yellow-500/50';
    if (position === 2) return 'from-gray-400/20 to-gray-500/20 border-gray-400/50';
    if (position === 3) return 'from-orange-500/20 to-orange-600/20 border-orange-500/50';
    return 'from-purple-500/20 to-blue-500/20 border-purple-500/30';
  };

  return (
    <div className="max-w-5xl mx-auto mb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-end">
        {podiumOrder.map((trainee, index) => {
          const actualPosition = trainee.posicao || index + 1;
          const isFirst = actualPosition === 1;
          
          return (
            <motion.div
              key={trainee.nome}
              className={`bg-gradient-to-br ${getGradient(actualPosition)} border backdrop-blur-sm rounded-2xl overflow-hidden ${
                isFirst ? 'md:scale-110' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {/* Imagem do participante */}
              <div className="relative aspect-square bg-black/50">
                <ImageWithFallback
                  src={trainee.imageUrl}
                  fallbackSrc="https://images.unsplash.com/photo-1658603627901-8ae5c2414fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80"
                  alt={trainee.nome}
                  className="w-full h-full object-cover"
                />
                {/* Overlay com gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>

              {/* Informações */}
              <div className="p-6 text-center">
                <h3 className="text-white text-xl mb-2">{trainee.nome}</h3>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-3xl text-cyan-400">{trainee.pontuacao}</span>
                  <span className="text-gray-400 text-sm">NPCPoints</span>
                </div>
                <div className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                  <span className="text-white">{getPositionLabel(actualPosition)} lugar</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
