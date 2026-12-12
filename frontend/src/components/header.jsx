import { useState } from "react";

function Header({ onNavigate, paginaActual }) {
  const [menuAdministracion, setMenuAdministracion] = useState(false);

  const irA = (pagina) => {
    setMenuAdministracion(false);
    onNavigate(pagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header>
      <h1>BOOKVERSE</h1>

      {paginaActual === "inicio" ? (
        <nav aria-label="Menú principal">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Sobre nosotros</a>
          <a href="#mision-vision">Misión y visión</a>
          <a href="#clientes">Clientes y aliados</a>
          <a href="#galeria">Galería</a>
          <a href="#testimonios">Testimonios</a>
          <a href="#contacto">Contacto</a>
          <a href="#redes-sociales">Redes sociales</a>
          <a href="#aviso-privacidad">Aviso de privacidad</a>

          <div className="menu-administracion">
            <button
              type="button"
              onClick={() => setMenuAdministracion(!menuAdministracion)}
              aria-expanded={menuAdministracion}
            >
              Administración ▾
            </button>

            {menuAdministracion && (
              <div className="submenu-administracion">
                <button type="button" onClick={() => irA("libros")}>
                  Libros
                </button>

                <button type="button" onClick={() => irA("clientes")}>
                  Clientes
                </button>
              </div>
            )}
          </div>
        </nav>
      ) : (
        <nav>
          <button type="button" onClick={() => irA("inicio")}>
            ← Volver a BOOKVERSE
          </button>
        </nav>
      )}
    </header>
  );
}

export default Header;