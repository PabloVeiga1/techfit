import "../styles/Dashboard.css";
import BottomNav from "../components/BottomNav";

export default function Peso() {
    return (
        <main className="dashboard-page">
            <div className="dashboard-header">
                <h1>Peso</h1>
                <p className="dashboard-date">Acompanhe sua evolução</p>
            </div>
            <section className="dashboard-exercises" />
            <BottomNav />
        </main>
    );
}
