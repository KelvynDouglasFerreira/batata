
import { useState } from "react";

import s from "./App.module.css";
import { Card } from "./components/card";
import cardImg1 from "/img1.jpg";
import cardImg2 from "/img2.jpg";
import cardImg3 from "/img3.jpg";



function App() {
  const [nome, setNome] = useState("")
  const [assunto, setAssunto] = useState("")

  const enviar = () => {
    
  }
  return (
    <>
      <nav>
        <a href="#s1">primeira</a>
        <a href="#s2">segunda</a>
        <a href="#s3">terceira</a>
        <a href="#s4">quarta</a>
      </nav>

      <main>
        <section id="s1" className={s.s1}>
          <div className={s.imgSide}>
            <img src="/img1.jpg" alt="Perfil" />
          </div>
          <div className={s["text-side"]}>
            <h1>Kelvyn</h1>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
              maxime nostrum sed animi quia doloremque ab quam.
            </p>
          </div>
        </section>

        <section id="s2" className={s.s2}>
          <Card imgSrc={cardImg1} alt="Card img 1" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
              maxime nostrum sed animi quia doloremque ab quam." title="card1"/>

          <Card imgSrc={cardImg2} alt="Card img 2" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
              maxime nostrum sed animi quia doloremque ab quam." title="card2"/>

          <Card imgSrc={cardImg3} alt="Card img 2" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos,
              maxime nostrum sed animi quia doloremque ab quam." title="card3"/>

        </section>

        <section id="s3" className={s.s3}>
          <h2>teste</h2>
        </section>

        <section id="s4" className={s.s4}>
          <h2>Contato</h2>
          <div className={s.Formulario}>
            <label htmlFor="nome">Nome</label>
            <input type="text" id="nome" placeholder="Insira seu nome"
            onChange={(e) => setAssunto(e.target.value)}/>

            <label htmlFor="assunto">Mensagem</label>
            <textarea id="assunto" placeholder="Insira sua mensagem"
            onChange={(e) => setAssunto(e.target.value)}></textarea>

            <button className={s.btn} onClick={enviar}>
              ENVIAR
            </button>
          </div>
        </section>
      </main>

      <footer>
        <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
          <i className={s["fa-brands fa-facebook"]}></i>
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
          <i className={s["fa-brands fa-instagram"]}></i>
        </a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            <i className={s["fa-brands fa-linkedin"]}></i>
        </a>
        <a href="https://github.com/Andredev-dias" target="_blank" rel="noreferrer">
           <i className={s["fa-brands fa-github"]}></i>
        </a>
      </footer>
    </>
  )
}

export default App
