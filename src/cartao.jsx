import Perfil from "./perfil";
function Cartao (props) {
    return (
        <div className='cartao'> 
            <Perfil foto={props.foto} nome={props.nome}/>
            <h3> {props.nome} </h3>
            <span className="detalhes">
            <p> Idade: {props.idade} </p>
            <p> {props.telefone} </p>
            <p> {props.email} </p>
            </span>
        </div>
    );
}

export default Cartao;