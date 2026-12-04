import "../styles/Dashboard.css";
import BottomNav from "../components/BottomNav";
import PageHeader from "../components/PageHeader";

export default function Peso() {
    return (
        <main className="dashboard-page">
            <PageHeader
                titulo="Peso"
                subtitulo="Acompanhe sua evolução"
            />
            <div className="dashboard-sheet">
                <section className="dashboard-exercises">
                    <article className="exercise-card">
                        <h3 className="exercise-title">Histórico corporal</h3>
                        <p className="exercise-meta">
                            Em breve você poderá registrar e acompanhar seu peso corporal por aqui.
                        </p>
                    </article>
                </section>
                <BottomNav />
            </div>
        </main>
    );
}
