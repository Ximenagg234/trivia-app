import { useContext } from 'react'
import { TriviaContext } from '../context/TriviaContext'

function ResultsPage() {
    const { puntaje, preguntas, setPuntaje, setPregunta, setPantalla, setPreguntas } = useContext(TriviaContext)

    return (
        <div>
            <h1>¡Partida terminada!</h1>
            <p>Puntaje final: {puntaje}</p>
            <p>Total de preguntas: {preguntas.length}</p>

            <button onClick={() => {
                setPuntaje(0)
                setPregunta(0)
                setPantalla('game')
            }}>Jugar de nuevo</button>

            <button onClick={() => {
                setPuntaje(0)
                setPregunta(0)
                setPreguntas([])
                setPantalla('setup')
            }}>Cambiar opciones</button>
        </div>
    )
}

export default ResultsPage