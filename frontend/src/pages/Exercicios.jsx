import "../styles/Dashboard.css";
import BottomNav from "../components/BottomNav";
import PageHeader from "../components/PageHeader";

export default function Exercicios() {
    return (
        <main className="dashboard-page">
            <PageHeader
                titulo="Exercícios"
                subtitulo="Gerencie seus treinos da semana"
            />
            <div className="dashboard-sheet">
                <section className="dashboard-exercises">
                    <article className="exercise-card">
                        <h3 className="exercise-title">Biblioteca de exercícios</h3>
                        <p className="exercise-meta">
                            Em breve você poderá adicionar e organizar seus exercícios por grupo muscular.
                        </p>
                    </article>
                </section>
                <BottomNav />
            </div>
        </main>
    );
}
