import { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { TriviaContext } from '../context/TriviaContext'

function SetupPage() {
    const [categorias, setCategorias] = useState([])

    useEffect(() => {
        axios.get('https://opentdb.com/api_category.php')
            .then(respuesta => {
                setCategorias(respuesta.data.trivia_categories)
            })
    }, [])

    const {cantidad, setCantidad, categoria, setCategoria, setPreguntas, setPantalla} = useContext(TriviaContext)

    function handleJugar() {
        axios.get(`https://opentdb.com/api.php?amount=${cantidad}&category=${categoria}&type=multiple`)
            .then(respuesta => {
                setPreguntas(respuesta.data.results)
                setPantalla('game')
            })
    }

    return (
        <div>
            <h1>Configurar partida</h1>

            <label>Cantidad de preguntas</label>
            <select value={cantidad} onChange={e => setCantidad(Number(e.target.value))}>
                <option value="5">5 preguntas</option>
                <option value="10">10 preguntas</option>
                <option value="15">15 preguntas</option>
            </select>

            <label>Categoría</label>
            <select value={categoria} onChange={e => setCategoria(e.target.value)}>
                {categorias.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
            </select>

            <button onClick={handleJugar}>Jugar</button>
        </div>
    )
}

export default SetupPage