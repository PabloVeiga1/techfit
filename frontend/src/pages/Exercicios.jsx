import "../styles/Dashboard.css";
import BottomNav from "../components/BottomNav";

export default function Exercicios() {
    return (
        <main className="dashboard-page">
            <div className="dashboard-header">
                <h1>Exercícios</h1>
                <p className="dashboard-date">Gerencie seus treinos da semana</p>
            </div>
            <section className="dashboard-exercises" />
            <BottomNav />
        </main>
    );
}

