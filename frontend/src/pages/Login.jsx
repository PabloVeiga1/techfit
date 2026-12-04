import { Link } from "react-router-dom"
import "../styles/Login.css"
import PasswordInput from "../components/PasswordInput"

export default function Login(){
    return (<main className="auth-page">
        <div className="logo">
            <span class="material-symbols-outlined logo_app">
                fitness_center
            </span>
            <p style={{marginLeft: "15px"}}>TechFit</p>
        </div>
        <div className="formContainer">
            <h1>Login</h1>
            <form action="#">
                <div className="campo1">
                    <label htmlFor="email">Email:</label><br />
                    <input type="email" name="email" required /><br />
                </div>
                <div className="campo2">
                    <label htmlFor="senha">Senha:</label><br />
                    <PasswordInput id="senha" name="senha" required /><br />
                </div>
                <button>Enviar</button>
                <p className="signup-section">novo por aqui? <Link to="/cadastrar">cadastre-se</Link></p>
                {/* Temporário: acesso direto ao dashboard sem autenticação */}
                <p className="signup-section guest-access"><Link to="/dashboard">entrar como visitante</Link></p>
            </form>
        </div>
    </main>)
}