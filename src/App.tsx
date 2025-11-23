import { useEffect, useState } from 'react';
import { Starfield } from './components/starfield';
import { Podium } from './components/podium';
import { RankingTable } from './components/ranking-table';
import { AchievementsSection } from './components/achievements-section';

interface Trainee {
  nome: string;
  pontuacao: number;
  conquistas?: string[];
  posicao?: number;
  imageUrl?: string;
}

interface ApiTrainee {
  name: string;
  npcPoints: number;
  imageUrl: string;
}

// Função para converter o URL do Google Drive em um link de imagem direta
const getDirectImageUrl = (googleDriveUrl: string) => {
  if (!googleDriveUrl) return '';

  const match = googleDriveUrl.match(/\/file\/d\/([^\/]+)/);

  if (!match || !match[1]) {
    console.warn("ID não encontrado no link:", googleDriveUrl);
    return googleDriveUrl;
  }

  const fileId = match[1];

  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
};


export default function App() {
  const [data, setData] = useState<Trainee[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://script.google.com/macros/s/AKfycbyeKKVwCJu1QVSxDGn0fLJ1vg0UjwGj0QuePIJLdgvsforV4DemPuVYpvrU5PrW8gZtfQ/exec'
      );
      const result: ApiTrainee[] = await response.json();
      
      const processedData: Trainee[] = result.map((trainee) => ({
        nome: trainee.name,
        pontuacao: trainee.npcPoints,
        imageUrl: getDirectImageUrl(trainee.imageUrl),
      }));

      
      // Ordenar por pontuação e adicionar posição
      const sorted = [...processedData].sort((a, b) => b.pontuacao - a.pontuacao);
      const withPositions = sorted.map((trainee, index) => ({
        ...trainee,
        posicao: index + 1,
      }));
      
      setData(withPositions);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Starfield />
      
      {/* Header */}
      <header className="relative z-10 pt-12 pb-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6">
            <h1 className="text-5xl md:text-7xl tracking-wider mb-2 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              🚀 PRA CIMA DEV
            </h1>
            <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full"></div>
          </div>
          
          <p className="text-gray-400 text-lg md:text-xl mb-8">
            Ranking da Competição de Capacitação Trainee — NPCP CIMATEC Jr
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 pb-20">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-400">Carregando dados da galáxia...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Podium */}
            {data.length > 0 && (
              <section className="mb-20 hidden md:block">
                <Podium data={data} />
              </section>
            )}

            {/* Ranking Table */}
            {data.length > 0 && (
              <section className="mb-20">
                <h2 className="text-3xl md:text-4xl text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent leading-normal">
                  🌌 Ranking Geral
                </h2>
                <RankingTable data={data} />
              </section>
            )}

            {/* Achievements Section */}
            {data.length > 0 && (
              <section>
                <h2 className="text-3xl md:text-4xl text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent leading-normal">
                  🏆 Conquistas Trainees
                </h2>
                <AchievementsSection data={data} />
              </section>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-purple-900/30 bg-black/50 backdrop-blur-sm py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            Competição de Capacitação — Núcleo de Projetos CIMATEC Jr 🚀
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Desenvolvido com tecnologia espacial de última geração
          </p>
        </div>
      </footer>
    </div>
  );
}