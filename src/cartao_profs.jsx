import Perfil from "./perfil";
function Cartao_profs (props) {
    return (
        <div className='cartao'> 
            <Perfil foto={props.foto} nome={props.nome}/>
            <h3> {props.nome} </h3>
            <span className="detalhes">
                <p> Matéria: {props.area} </p>
                <p> Telefone: {props.telefone} </p>
                <p> e-Mail: {props.email} </p>
            </span>
        </div>
    );
}

export default Cartao_profs;