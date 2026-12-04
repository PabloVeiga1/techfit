import { useState } from "react"
import "../styles/Dashboard.css"
import ExerciseCard from "../components/ExerciseCard"
import BottomNav from "../components/BottomNav"
import PageHeader from "../components/PageHeader"

const TREINOS_POR_DIA = {
    0: [
        { nome: "Caminhada leve", grupo: "Cardio", repeticoes: 30, series: 1, peso: "" },
        { nome: "Mobilidade de quadril", grupo: "Mobilidade", repeticoes: 12, series: 3, peso: "" },
    ],
    1: [
        { nome: "Supino inclinado", grupo: "Peito", repeticoes: 10, series: 4, peso: 60 },
        { nome: "Crucifixo", grupo: "Peito", repeticoes: 12, series: 3, peso: 14 },
        { nome: "Tríceps corda", grupo: "Tríceps", repeticoes: 12, series: 3, peso: 25 },
    ],
    2: [
        { nome: "Puxada frontal", grupo: "Costas", repeticoes: 10, series: 4, peso: 55 },
        { nome: "Remada curvada", grupo: "Costas", repeticoes: 10, series: 3, peso: 50 },
        { nome: "Rosca direta", grupo: "Bíceps", repeticoes: 12, series: 3, peso: 20 },
    ],
    3: [
        { nome: "Agachamento livre", grupo: "Pernas", repeticoes: 10, series: 4, peso: 60 },
        { nome: "Leg Press", grupo: "Pernas", repeticoes: 12, series: 3, peso: 140 },
        { nome: "Cadeira extensora", grupo: "Pernas", repeticoes: 15, series: 3, peso: 45 },
    ],
    4: [
        { nome: "Desenvolvimento", grupo: "Ombros", repeticoes: 10, series: 4, peso: 30 },
        { nome: "Elevação lateral", grupo: "Ombros", repeticoes: 15, series: 3, peso: "" },
        { nome: "Prancha abdominal", grupo: "Core", repeticoes: 45, series: 3, peso: "" },
    ],
    5: [
        { nome: "Agachamento", grupo: "Pernas", repeticoes: 10, series: 3, peso: 50 },
        { nome: "Supino", grupo: "Peito", repeticoes: 8, series: 4, peso: 70 },
        { nome: "Levantamento Terra", grupo: "Costas", repeticoes: 5, series: 5, peso: 100 },
    ],
    6: [
        { nome: "Elevação lateral", grupo: "Ombros", repeticoes: 15, series: 3, peso: 10 },
        { nome: "Rosca martelo", grupo: "Bíceps", repeticoes: 12, series: 3, peso: 14 },
        { nome: "Tríceps testa", grupo: "Tríceps", repeticoes: 12, series: 3, peso: 24 },
    ],
};

const DIAS_DA_SEMANA = ["DOM.", "SEG.", "TER.", "QUA.", "QUI.", "SEX.", "SÁB."];

export default function DashBoard() {
    const [hoje] = useState(() => new Date());
    const indiceHoje = hoje.getDay();
    const [diaSelecionado, setDiaSelecionado] = useState(indiceHoje);

    const semana = DIAS_DA_SEMANA.map((dia, index) => {
        const dataDia = new Date(hoje);
        dataDia.setDate(hoje.getDate() - indiceHoje + index);
        return {
            index,
            sigla: dia,
            numero: dataDia.getDate(),
            data: dataDia,
        };
    });

    const diaAtual = semana[diaSelecionado];
    const mes = diaAtual.data.toLocaleDateString("pt-BR", { month: "long" });
    const diaDaSemana = diaAtual.data.toLocaleDateString("pt-BR", { weekday: "long" });
    const diaDoMes = diaAtual.numero;
    const ehHoje = diaSelecionado === indiceHoje;
    const exercicios = TREINOS_POR_DIA[diaSelecionado] ?? [];

    return (
        <main className="dashboard-page">
            <PageHeader
                titulo={diaDaSemana}
                subtitulo={`${diaDoMes} de ${mes}${ehHoje ? " - hoje" : ""}`}
            />
            <div className="dashboard-sheet">
                <section className="dashboard-week">
                    {semana.map(({ index, sigla, numero }) => {
                        const ativo = index === diaSelecionado;
                        return (
                            <button
                                key={sigla}
                                type="button"
                                className={ativo ? "dashboard-day dashboard-day-active" : "dashboard-day"}
                                aria-pressed={ativo}
                                onClick={() => setDiaSelecionado(index)}
                            >
                                <p>{sigla}</p>
                                <p>{numero}</p>
                            </button>
                        );
                    })}
                </section>
                <section className="dashboard-exercises">
                    {exercicios.map((exercicio) => (
                        <ExerciseCard
                            key={`${diaSelecionado}-${exercicio.nome}`}
                            {...exercicio}
                        />
                    ))}
                </section>
                <BottomNav />
            </div>
        </main>
    )
}
