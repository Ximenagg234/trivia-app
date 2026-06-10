import { useContext } from 'react'
import { TriviaContext } from '../context/TriviaContext'
import QuestionCard from '../components/QuestionCard'

function GamePage() {
    const { preguntas, indicePreguntaActual, puntaje, setPuntaje, setPregunta, setPantalla } = useContext(TriviaContext)

    const preguntaActual = preguntas[indicePreguntaActual]

    if (!preguntaActual) return <h1>Cargando...</h1>

    const opciones = [...preguntaActual.incorrect_answers, preguntaActual.correct_answer]

    function handleResponder(opcionElegida) {
        if (opcionElegida === preguntaActual.correct_answer) {
            setPuntaje(puntaje + 1)
        } else {
            setPuntaje(puntaje - 1)
        }

        // avanzar a la siguiente pregunta o ir a resultados
        if (indicePreguntaActual + 1 < preguntas.length) {
            setPregunta(indicePreguntaActual + 1)
        } else {
            setPantalla('results')
        }
    }

    return (
        <div>
            <h3>Puntaje: {puntaje}</h3>
            <QuestionCard
                pregunta={preguntaActual.question}
                opciones={opciones}
                onResponder={handleResponder}
            />
        </div>
    )
}

export default GamePage