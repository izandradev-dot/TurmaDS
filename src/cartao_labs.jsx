import Perfil from "./perfil";
function Cartao_labs (props) {
    return (
        <div className='cartao'> 
            <Perfil foto={props.foto} nome={props.nome}/>
            <h3> {props.nome} </h3>
            <span className="detalhes">
                <p> Local: {props.local} </p>
                <p> Quantidade de computadores: {props.quant} </p>
            </span>
        </div>
    );
}

export default Cartao_labs;