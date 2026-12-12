import { useState } from "react";
import Header from "./components/header.jsx";
import Clientes from "./components/Clientes.jsx";
import Libros from "./components/Libros.jsx";
import "./App.css";

function App() {
  const [paginaActual, setPaginaActual] = useState("inicio");

  return (
    <div>
      <Header
        onNavigate={setPaginaActual}
        paginaActual={paginaActual}
      />

      {paginaActual === "libros" ? (
        <Libros />
      ) : paginaActual === "clientes" ? (
        <Clientes />
      ) : (
        <main>
          <section id="inicio">
            <h2>Bienvenido a BOOKVERSE</h2>
            <p>
              Un universo entre páginas. Descubre historias de romance,
              fantasía, misterio y muchos géneros más. En BOOKVERSE encontrarás
              un espacio dedicado a todos aquellos que disfrutan perderse entre
              las páginas de un buen libro y descubrir nuevas aventuras a través
              de la lectura.
            </p>
            <p>
              Explora diferentes mundos, conoce personajes inolvidables y vive
              experiencias llenas de emociones. Desde historias románticas que
              llegan al corazón hasta aventuras fantásticas y relatos llenos
              de misterio, tenemos una historia esperando por ti.
            </p>
          </section>

          <section id="nosotros">
            <h2>Sobre nosotros</h2>
            <p>
              BOOKVERSE es una tienda dedicada a los amantes de la lectura.
              Ofrecemos una gran variedad de libros para descubrir nuevas
              historias, emociones y mundos extraordinarios. Somos un espacio
              creado para quienes encuentran en los libros una forma de
              entretenimiento, inspiración y conocimiento.
            </p>
            <p>
              Nuestra tienda reúne diferentes géneros literarios, como romance,
              fantasía, misterio, terror, ficción y literatura clásica, con la
              finalidad de ofrecer opciones para distintos gustos e intereses.
            </p>
          </section>

          <section id="mision-vision">
            <h2>Misión y visión</h2>
            <h3>Misión</h3>
            <p>
              Promover el hábito de la lectura ofreciendo libros de diferentes
              géneros y brindando una experiencia agradable a cada lector.
              Buscamos proporcionar una selección variada de obras literarias
              que permitan satisfacer los gustos y preferencias de nuestros
              clientes.
            </p>

            <h3>Visión</h3>
            <p>
              Ser una tienda reconocida por su variedad de libros, calidad
              de servicio y pasión por compartir historias que inspiren
              a nuestros lectores.
            </p>
          </section>

          <section id="servicios-productos">
            <h2>Libros y colecciones</h2>
            <p>
              Encuentra libros de romance, fantasía, misterio, terror,
              ficción y literatura clásica. En BOOKVERSE contamos con una
              selección de géneros literarios pensada para satisfacer
              diferentes gustos y preferencias.
            </p>
          </section>

          <section id="clientes">
            <h2>Clientes y aliados</h2>
            <p>
              Nuestra comunidad está formada por lectores, editoriales
              y amantes de la literatura. Cada uno representa una parte
              importante de BOOKVERSE.
            </p>
          </section>

          <section id="galeria" className="galeria">
            <h2>Galería BOOKVERSE</h2>
            <p>
              Explora nuestro universo literario y descubre imágenes
              inspiradas en la belleza de los libros y las bibliotecas.
            </p>

            <div className="galeria-grid">
              <img
                src="https://img.goodfon.com/original/7360x4912/5/45/vintazh-kofe-rozy-knigi-chashka.jpg"
                alt="Libros y café"
              />
              <img
                src="https://cdn.marblism.com/pAuJDNi35ip.webp"
                alt="Lectura"
              />
              <img
                src="https://images.squarespace-cdn.com/content/v1/68179a66a56a92682a4ce310/966b172a-0511-41f3-9c1c-b6cb77022fd6/Dark%2BAcademia%2BDecor"
                alt="Biblioteca"
              />
            </div>
          </section>

          <section id="testimonios">
            <h2>Testimonios</h2>
            <p>
              Conoce las experiencias y opiniones de nuestros lectores.
              Sus comentarios son importantes para BOOKVERSE y nos permiten
              mejorar continuamente nuestros servicios.
            </p>
          </section>

          <section id="contacto">
            <h2>Contáctanos</h2>
            <p>
              ¿Tienes alguna duda o recomendación? Nos encantará conocer
              tu opinión.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("¡Gracias por contactar a BOOKVERSE!");
                e.target.reset();
              }}
            >
              <label htmlFor="nombre">Nombre completo:</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Escribe tu nombre"
                required
              />

              <label htmlFor="correo">Correo electrónico:</label>
              <input
                type="email"
                id="correo"
                name="correo"
                placeholder="ejemplo@correo.com"
                required
              />

              <label htmlFor="asunto">Asunto:</label>
              <input
                type="text"
                id="asunto"
                name="asunto"
                placeholder="Motivo de tu mensaje"
                required
              />

              <label htmlFor="mensaje">Mensaje:</label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Escribe tu mensaje..."
                rows="5"
                required
              />

              <button type="submit">Enviar mensaje</button>
            </form>
          </section>

          <section id="redes-sociales">
            <h2>Redes sociales</h2>
            <p>
              Síguenos para conocer novedades, recomendaciones y próximos
              lanzamientos literarios.
            </p>
            <a
              href="https://www.instagram.com/fery.jrz/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Síguenos en Instagram: @fery.jrz
            </a>
          </section>

          <section id="aviso-privacidad">
            <h2>Aviso de privacidad</h2>
            <p>
              En BOOKVERSE valoramos la privacidad de nuestros visitantes
              y nos comprometemos a proteger la información personal que
              puedan proporcionar mediante nuestro formulario de contacto.
            </p>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;