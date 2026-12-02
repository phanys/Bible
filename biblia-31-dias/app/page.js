import planoLeitura from "../data/planoLeitura";
import DayCard from "../components/DayCard";
import JourneyProgress from "../components/JourneyProgress";
import ResetProgress from "../components/ResetProgress";

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="miolo">
          <h1>A Bíblia em 31 dias</h1>
          <p className="apresentacao">
            Uma jornada pela Palavra de Deus, um dia de cada vez. A leitura segue a ordem cronológica dos
            acontecimentos bíblicos. Escolha um dia, leia os trechos e marque cada um ao terminar.
          </p>
          <JourneyProgress />
        </div>
      </header>
      <div className="miolo">
        <h2>Os 31 dias</h2>
        <div className="grade">
          {planoLeitura.map((dia) => (
            <DayCard key={dia.dia} dia={dia} />
          ))}
        </div>
        <footer className="rodape">
          <p>O progresso fica salvo neste navegador. Não há login, cadastro nem envio de dados.</p>
          <ResetProgress />
        </footer>
      </div>
    </main>
  );
}
