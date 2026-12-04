import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SplashScreen.css";

/**
 * Opening splash screen displayed on app launch before navigating to login.
 */
export default function SplashScreen() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/login", { replace: true });
        }, 1800);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <main
            className="splash-screen"
            onClick={() => navigate("/login", { replace: true })}
        >
            <div className="splash-brand">
                <img
                    src="/icons/icon-192.png"
                    alt="TechFit logo"
                    className="splash-logo"
                />
                <p className="splash-title">TechFit</p>
            </div>
        </main>
    );
}
