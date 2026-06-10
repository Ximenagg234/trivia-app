import {useContext} from 'react'
import {TriviaContext} from './context/TriviaContext'
import SetupPage from "./pages/SetupPage.jsx";
import GamePage from "./pages/GamePage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";

function App(){
  const {pantalla} = useContext(TriviaContext)

    if (pantalla=== 'setup') return <SetupPage/>
    if (pantalla=== 'game') return <GamePage/>
    if (pantalla=== 'results') return <ResultsPage/>
}

export default App
