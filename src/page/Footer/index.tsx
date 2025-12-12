import style from "./Footer.module.css";

function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.footerContainer}>

        <div className={style.footerSection}>
          <h3>Navegação</h3>
          <ul>
            <li><a href="https://axiosn-oticias.vercel.app/Vagas">vagas de emprego</a></li>
            <li><a href="https://axiosn-oticias.vercel.app">Nóticias</a></li>
            <li><a href="https://chat.whatsapp.com/FivMCudmv1wENlalqeIth0">comunidade so whatsapp</a></li>
            <li><a href="https://github.com/ronaldoreemias">Github</a></li>
            <li><a href="www.linkedin.com/in/ronaldo-reemias-b66b7a166">linkedin</a></li>
          </ul>
        </div>

        <div className={style.footerSection}>
          <h3>Contato</h3>
          <p><strong>Email:</strong> ronaldo12345ree@gmail.com.com</p>
          <p><strong>Telefone:</strong> (82) 98887-3225</p>
        </div>


        <div className={style.footerSection}>
          <h3>Envie uma Mensagem</h3>
          <form  className={style.contactForm}>
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Seu email"
              required
            />
            <textarea
              name="message"
              placeholder="Sua mensagem"
              required
            />
            <button type="submit">Enviar</button>
          </form>
        </div>
      </div>
      <div className={style.footerBottom}>
        <p>&copy; 2025 Axios. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
