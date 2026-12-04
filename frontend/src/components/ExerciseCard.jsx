import { useState } from "react";

export default function ExerciseCard({ nome, grupo, series, repeticoes, peso }) {
    const [linhas, setLinhas] = useState(() =>
        Array.from({ length: series }, () => ({
            kg: peso ?? "",
            reps: repeticoes ?? "",
            concluida: false,
        }))
    );

    const concluidas = linhas.filter((linha) => linha.concluida).length;
    const metaTexto = grupo
        ? `${grupo} · meta ${series}×${repeticoes}`
        : `meta ${series}×${repeticoes}`;

    function atualizarLinha(index, campo, valor) {
        setLinhas((prev) =>
            prev.map((linha, i) => (i === index ? { ...linha, [campo]: valor } : linha))
        );
    }

    function alternarConclusao(index) {
        setLinhas((prev) =>
            prev.map((linha, i) =>
                i === index ? { ...linha, concluida: !linha.concluida } : linha
            )
        );
    }

    return (
        <article className="exercise-card">
            <header className="exercise-card-header">
                <div>
                    <h3 className="exercise-title">{nome}</h3>
                    <p className="exercise-meta">{metaTexto}</p>
                </div>
                <span
                    className={
                        concluidas === series && series > 0
                            ? "exercise-progress exercise-progress-done"
                            : "exercise-progress"
                    }
                >
                    {concluidas}/{series}
                </span>
            </header>

            <div className="exercise-table-header" aria-hidden="true">
                <span>.</span>
                <span>KG</span>
                <span>REPS</span>
                <span />
            </div>

            <div className="exercise-sets">
                {linhas.map((linha, index) => (
                    <div key={index} className="exercise-set-row">
                        <span className="exercise-set-index">{index + 1}</span>
                        <input
                            type="number"
                            min="0"
                            step="0.5"
                            placeholder="kg"
                            aria-label={`Carga da série ${index + 1} de ${nome}`}
                            className="exercise-input"
                            value={linha.kg}
                            onChange={(e) => atualizarLinha(index, "kg", e.target.value)}
                        />
                        <input
                            type="number"
                            min="0"
                            placeholder="reps"
                            aria-label={`Repetições da série ${index + 1} de ${nome}`}
                            className="exercise-input"
                            value={linha.reps}
                            onChange={(e) => atualizarLinha(index, "reps", e.target.value)}
                        />
                        <button
                            type="button"
                            className={
                                linha.concluida
                                    ? "exercise-check exercise-check-done"
                                    : "exercise-check"
                            }
                            aria-label={`Marcar série ${index + 1} de ${nome} como concluída`}
                            aria-pressed={linha.concluida}
                            onClick={() => alternarConclusao(index)}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="16"
                                height="16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </article>
    );
}
