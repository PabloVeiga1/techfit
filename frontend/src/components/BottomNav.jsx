import { useLocation, useNavigate } from "react-router-dom";

const ABAS = [
    { label: "Hoje", path: "/dashboard" },
    { label: "Exercícios", path: "/exercicios" },
    { label: "Relógio", path: "/relogio" },
];

/**
 * Fixed bottom navigation bar linking the main dashboard tabs.
 */
export default function BottomNav() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <footer>
            <nav>
                {ABAS.map(({ label, path }) => {
                    const ativo = location.pathname === path;
                    return (
                        <button
                            key={path}
                            type="button"
                            className={ativo ? "footer-btn footer-btn-active" : "footer-btn"}
                            aria-current={ativo ? "page" : undefined}
                            onClick={() => navigate(path)}
                        >
                            {label}
                        </button>
                    );
                })}
            </nav>
        </footer>
    );
}
