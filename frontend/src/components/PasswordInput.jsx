import { useState } from "react";

/**
 * Password input with an embedded visibility toggle icon.
 * Starts hidden with the eye icon; clicking reveals the password,
 * and clicking again hides it while switching to the slashed eye icon.
 */
export default function PasswordInput({ id = "senha", name = "senha", required = false }) {
    const [showPassword, setShowPassword] = useState(false);
    const [hasToggled, setHasToggled] = useState(false);

    function handleToggle() {
        setShowPassword((prev) => !prev);
        setHasToggled(true);
    }

    const iconName = showPassword || !hasToggled ? "visibility" : "visibility_off";

    return (
        <div className="password-input-wrapper">
            <input
                id={id}
                type={showPassword ? "text" : "password"}
                name={name}
                required={required}
            />
            <button
                type="button"
                className="toggle-password"
                onClick={handleToggle}
                aria-label={showPassword ? "Esconder senha" : "Mostrar senha"}
                aria-pressed={showPassword}
            >
                <span className="material-symbols-outlined">
                    {iconName}
                </span>
            </button>
        </div>
    );
}
