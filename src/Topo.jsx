import foto4 from './imagens/senai.png';

function Topo () {
    return(
        <header>
            <div className="topo">
                <img src={foto4} alt="Senai" className="foto" />

                <h2> Desenvolvimento de Sistemas </h2>
            </div>
        </header>
    );
}
export default Topo;