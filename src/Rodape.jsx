import foto4 from './imagens/senai.png';

function Rodape () {
    return(
        <footer>
            <div className="rodape">
                <img src={foto4} alt="Senai" className="foto" />

                <p> Izandra Nascimento - 2026  </p>
    
            </div>
        </footer>
    );
}
export default Rodape;