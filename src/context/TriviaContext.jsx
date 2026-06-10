import { createContext, useState, useEffect } from 'react'

export const TriviaContext = createContext()

export function TriviaProvider({ children }) {

    const [pantalla, setPantalla] = useState(() => {
        const guardado = localStorage.getItem('pantalla')
        return guardado ? guardado : 'setup'
    })
    const [cantidad, setCantidad] = useState(10)
    const [categoria, setCategoria] = useState(9)
    const [indicePreguntaActual, setPregunta] = useState(() => {
        const guardado = localStorage.getItem('indicePreguntaActual')
        return guardado ? Number(guardado) : 0
    })
    const [puntaje, setPuntaje] = useState(() => {
        const guardado = localStorage.getItem('puntaje')
        return guardado ? Number(guardado) : 0
    })
    const [preguntas, setPreguntas] = useState(() => {
        const guardado = localStorage.getItem('preguntas')
        return guardado ? JSON.parse(guardado) : []
    })

    useEffect(() => {
        localStorage.setItem('puntaje', puntaje)
        localStorage.setItem('indicePreguntaActual', indicePreguntaActual)
        localStorage.setItem('preguntas', JSON.stringify(preguntas))
        localStorage.setItem('pantalla', pantalla)
    }, [puntaje, indicePreguntaActual, preguntas, pantalla])

    return (
        <TriviaContext.Provider value={{
            pantalla, setPantalla,
            cantidad, setCantidad,
            categoria, setCategoria,
            indicePreguntaActual, setPregunta,
            puntaje, setPuntaje,
            preguntas, setPreguntas
        }}>
            {children}
        </TriviaContext.Provider>
    )
}