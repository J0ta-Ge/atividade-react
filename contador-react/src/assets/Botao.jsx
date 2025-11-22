import React from 'react';

function Botao({ texto, acao }) {
  return (
    <button 
      className="botao-contador" 
      onClick={acao}>
      {texto}
    </button>
  );
}

export default Botao;