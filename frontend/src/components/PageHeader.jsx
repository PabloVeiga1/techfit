/**
 * Shared dark top header displaying the page title, subtitle, and TechFit brand mark.
 */
export default function PageHeader({ titulo, subtitulo }) {
    return (
        <header className="dashboard-header">
            <div className="dashboard-header-text">
                <h1>{titulo}</h1>
                <p className="dashboard-date">{subtitulo}</p>
            </div>
            <div className="dashboard-brand" aria-hidden="true">
                <span className="material-symbols-outlined">fitness_center</span>
                <span>TechFit</span>
            </div>
        </header>
    );
}
