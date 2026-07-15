import {useState} from "react"
import "./filme.css";
import poster from "../../assets/poster1.jpg";
import Selo from "./Selo.jsx"




export default function Filme ({
  titulo,
  sinopse,
  nota ,
  poster,
  lancamento
  })  {const [mostrarSinopse, setMostrarSinopse] = useState(false);
  return (
    <article className="filme-card">
      <div className="filme-poster-wrap">
        <img className="filme-poster" src={poster} alt={titulo} />
        <Selo lancamento={lancamento}/> </div>

      <div className="filme-body">
        <h3 className="filme-titulo">{titulo}</h3>
        <p className="filme-nota">{nota}</p>

        <div className="filme-horarios">
          <span className="horario">14:30</span>
          <span className="horario">17:00</span>
          <span className="horario">19:30</span>
          <span className="horario">22:00</span>
        </div>
       {mostrarSinopse &&(
        <p className="filme-sinopse">{sinopse}</p> )}

        <button className="filme-btn" onClick={() => setMostrarSinopse (!mostrarSinopse)}>
          {mostrarSinopse ? "Ocultar sinopse" : "Ver sinopse"}
        </button>
      </div>
    </article>
  );
}


