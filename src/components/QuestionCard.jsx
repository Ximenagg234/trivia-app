function QuestionCard({ pregunta, opciones, onResponder }) {
    return (
        <div>
            <h2>{pregunta}</h2>
            {opciones.map((opcion, index) => (
                <button key={index} onClick={() => onResponder(opcion)}>
                    {opcion}
                </button>
            ))}
        </div>
    )
}

export default QuestionCard