import { useState } from 'react';
import './App.css'
import Cartao from './cartao';
import Cartao_profs from './cartao_profs';
import Cartao_labs from './cartao_labs';
import labs from './dados_labs.js'; 
import profs from './dados_profs.js';
import alunos from './dados_alunos.js';
import Topo from './Topo.jsx';
import Rodape from './Rodape.jsx';

function App() {

  const [secao, setSecao] = useState('alunos');

  return (
    <>
    <Topo />

    <div className="menu">
      <button onClick={() => setSecao('alunos')}>Alunos</button>
      <button onClick={() => setSecao('profs')}>Professores</button>
      <button onClick={() => setSecao('labs')}>Laboratórios</button>
    </div>


      <div  className='container'>

        {secao === 'alunos' && 
          alunos.map( (aluno, index)=>(
          <Cartao
          key={index}
          foto={aluno.foto}
          nome={aluno.nome}
          idade={aluno.idade}
          email={aluno.email}
          telefone={aluno.telefone}
          />
          ))
        }

        {secao === 'profs' &&
          profs.map( (prof, index)=>(
          <Cartao_profs
          key={index}
          foto={prof.foto}
          nome={prof.nome}
          area={prof.area}
          email={prof.email}
          telefone={prof.telefone}
          />
          ))
        } 

        {secao === 'labs' &&
          labs.map( (lab, index)=>(
          <Cartao_labs
          key={index}
          foto={lab.foto}
          nome={lab.nome}
          area={lab.area}
          local={lab.local}
          quant={lab.quant}
          />
        ))
        }
        

      </div>
      
      <Rodape />
      </>
  );
}

export default App;
