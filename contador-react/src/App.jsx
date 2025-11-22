import { useState } from 'react';
import './App.css';
import Botao from './assets/Botao';

function App() {
  const [contador, setContador] = useState(0);

  const aumentar = () => {
    setContador(contador + 1);
  };

  const diminuir = () => {
    setContador(contador - 1);
  };

  const zerar = () => {
    setContador(0);
  };

  const corDoContador = contador > 0 ? 'green' : contador < 0 ? 'red' : 'black';

  return (
    <div className="contador-container">
      <h1>Contador React</h1>

      {}
      <p 
        className="contador-valor" 
        style={{ color: corDoContador }}>
        {contador}
      </p>

      <div className="botoes-container">
        {}
        
        <Botao 
          texto="+" 
          acao={aumentar} 
        />
        
        <Botao 
          texto="–" 
          acao={diminuir} 
        />
        
        <Botao 
          texto="Zerar" 
          acao={zerar} 
        />
      </div>
    </div>
  );
}

export default App;