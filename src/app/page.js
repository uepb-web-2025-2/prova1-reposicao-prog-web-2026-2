import styles from './page.module.css';

const oficinas = [
  { id: 1, titulo: "Git e GitHub na Prática", instrutor: "Ana Beatriz Souza", horario: "Seg 14h", encerrada: false },
  { id: 2, titulo: "Introdução ao Docker", instrutor: "Carlos Eduardo Lima", horario: "Ter 09h", encerrada: true },
  { id: 3, titulo: "APIs REST com Node.js", instrutor: "Fernanda Alves", horario: "Qua 14h", encerrada: false },
  { id: 4, titulo: "Acessibilidade na Web", instrutor: "Rafael Costa", horario: "Qui 10h", encerrada: false },
  { id: 5, titulo: "Testes com Jest", instrutor: "Juliana Rocha", horario: "Sex 15h", encerrada: false },
];

export default function Home() {
  return (
    <div>
      <main>
        <h1>Prova 1 (Reposição) - Programação Web</h1>
      </main>
    </div>
  );
}
