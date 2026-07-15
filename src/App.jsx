import "./styles/global.css";
import NavBar from "./components/NavBar/NavBar";
import Filme from "./components/Filme/Filme";
import Footer from "./components/Footer/Footer";
import poster2 from "./assets/poster2.jpg"
import poster3 from "./assets/poster3.jpg"
import poster4 from "./assets/poster4.jpg"

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container">
        <h2 className="section-title">Em Cartaz</h2>
        <section className="grid">
          <Filme
          titulo="Código Oculto"
          sinopse="Uma legião de hackers que acreditam em teorias da conspiração
          começam a gerar um caos generalizado para descobrir arquivos secretos do governo"
          nota={6.0}
          poster={poster2}
          lancamento={true}
           />
          <Filme
          titulo="Ultimo Horizonte"
          sinopse="Em um mundo apocalíptico pelo crescimento exponencial do sol,
          os humanos restantes buscam uma maneira desesperada de sobreviver"
          nota={6.0}
          poster={poster3}
          lancamento={false} />
          <Filme 
          titulo="Sombras do Tempo"
          sinopse="Uma sombra que assombra o espaço-tempo"
          nota={6.0}
          poster={poster4}
          lancamento={true}/>
        </section>
      </main>
      <Footer />
    </>
  );
}
