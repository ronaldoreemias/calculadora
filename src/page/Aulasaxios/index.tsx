import Footer from '../Footer';
import Navbar from '../Navbar';
import Style from './auas.module.css';
import aula from '../../videos/video27.mp4'
import bemvindo from '../../assets/Copilot_20251204_032448.png';

function Aulasaxios() {
    return (
        <>
        <Navbar />
          <div className={Style.bodyDaAulaAxios}>
            <div className={Style.container}>
              <div className={Style.header}>
                
              </div>
              <div className={Style.menu}>
                <h3>Importante :</h3>
                <a href="https://devdocs.io/openjdk~17/" target="_blank" rel="noopener noreferrer">Documentação do JDK</a>
                <br/>
                <a href="https://www.eclipse.org/downloads/" target='_blank' rel='noopener noreferrer'>Install eclipse e JDK</a>
                <br/>
                <a href="https://tomcat.apache.org/download-11.cgi" target='_blank'>install Tomcat</a>
                 <h3>links Uteis:</h3>
                <a href="https://www.w3schools.com/java/default.asp" target="_blank" rel="noopener noreferrer">w3schools</a>
                <br/>
                <a href="https://stackoverflow.com/questions" target='_blank' rel='noopener noreferrer'>stackoverflow</a>
                <br/>
                <a href="https://www.codewars.com/" target='_blank'>codewars</a>
              </div>
              <div className={Style.content}>
                <div className={Style.containerVideoAula}>
                  <h1>Aulas de Java Web com Servlets e JSP - Configuração do Ambiente</h1>
                </div>
                <div className={Style.containerVideoslinks}>

                  <a href={aula} target="_blank" rel="noopener noreferrer">
                    <div>
                      <p>instalar eclipse e JTK</p>
                    </div>
                  </a>
                  <a href="/pagina-not-found">
                    <div>
                      <p>instalar tomcat</p>
                    </div>
                  </a>
                  <a href="/pagina-not-found">
                    <div>
                      <p>configurar tomcat no eclipse</p>
                    </div>
                  </a>
                  <a href="/pagina-not-found">
                    <div>
                      <p>dynamic web project</p>
                    </div>
                  </a>
                  <a href="/pagina-not-found">
                    <div>
                      <p>configurar o servlet</p>
                    </div>
                  </a>
                  <a href="/pagina-not-found">
                    <div>
                      <p>Maven</p>
                    </div>
                  </a>
              </div>
              </div>
              <div className={Style.footeraxios}>
                <div className={Style.containerFooter}>
                  <div className={Style.headerFooter}>
                    <h2>Objetivo do Projeto</h2>
                  </div>
                  <div className={Style.menuFooter}>
                    <a href="https://chat.whatsapp.com/FivMCudmv1wENlalqeIth0" target="_blank" rel="noopener noreferrer"><img src={bemvindo} alt="" /></a>
                  </div>
                  <div className={Style.contentFooter}>
                      <h3>Explicando a razão</h3>
                      <p>
                        Este projeto nasceu com um propósito claro: democratizar o acesso ao conhecimento em
                        tecnologia. A ideia é oferecer uma plataforma gratuita e acessível, focada em Java,
                        mas expandindo para um ecossistema completo de aprendizado. Aqui, o usuário encontra
                        links úteis, tutoriais, novidades do mercado, oportunidades de emprego e até uma
                        comunidade ativa no WhatsApp. Mais do que aulas, queremos criar um espaço de troca,
                        crescimento e segurança digital, conectando pessoas que acreditam no poder da
                        tecnologia para transformar vidas.
                      </p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        <Footer />
        </>
        
    );
}

export default Aulasaxios;