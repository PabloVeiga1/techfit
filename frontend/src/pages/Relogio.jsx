import "../styles/Dashboard.css";
import BottomNav from "../components/BottomNav";
import PageHeader from "../components/PageHeader";

export default function Relogio() {
    return (
        <main className="dashboard-page">
            <PageHeader
                titulo="Relógio"
                subtitulo="Cronômetro e intervalos de descanso"
            />
            <div className="dashboard-sheet">
                <section className="dashboard-exercises">
                    <article className="exercise-card">
                        <h3 className="exercise-title">Tempo de descanso</h3>
                        <p className="exercise-meta">
                            Em breve você poderá controlar seus intervalos entre séries por aqui.
                        </p>
                    </article>
                </section>
                <BottomNav />
            </div>
        </main>
    );
}
