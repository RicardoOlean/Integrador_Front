import './app.css';
import { BrowserRouter } from 'react-router-dom';
import { Rotas } from './Rotas/Rotas';
import { Inicial } from './Paginas/Inicial'; 
function App() {
  
  return (
    <BrowserRouter>
      <Rotas />
    </BrowserRouter>
  )

}
export default App

