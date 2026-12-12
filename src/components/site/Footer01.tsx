export function Footer01() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@reallygreatsite.com";

  const columnas = [
    {
      titulo: "Galería",
      enlaces: [
        { texto: "Obras", href: "#obras" },
        { texto: "Exhibiciones", href: "#exhibiciones" },
        { texto: "Manifiesto", href: "#manifiesto" },
      ],
    },
    {
      titulo: "Proyecto",
      enlaces: [
        { texto: "NOUBODY", href: "#inicio" },
        { texto: "Contacto", href: "#contacto" },
        { texto: "Prensa", href: "#contacto" },
      ],
    },
  ];

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--ink-900)",
        borderColor: "rgb(250 249 245 / 10%)",
        color: "var(--paper-50)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Columna de identidad */}
        <div>
          <p
            className="text-lg font-bold"
            style={{ fontFamily: "var(--font-display), Arial, sans-serif" }}
          >
            GÜATSART
          </p>
          <p
            className="mt-3 text-sm leading-relaxed opacity-70"
            style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
          >
            Una no galería por NOUBODY: obra, materia, ciudad y archivo vivo.
          </p>
        </div>

        {/* Columnas de navegación */}
        {columnas.map((col) => (
          <nav key={col.titulo} aria-label={col.titulo}>
            <p
              className="text-sm font-semibold uppercase tracking-wider opacity-60"
              style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
            >
              {col.titulo}
            </p>
            <ul className="mt-4 space-y-2 list-none p-0 m-0">
              {col.enlaces.map((enlace) => (
                <li key={enlace.texto}>
                  <a
                    href={enlace.href}
                    className="text-sm opacity-80 transition hover:opacity-100"
                    style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
                  >
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Columna de contacto */}
        <div>
          <p
            className="text-sm font-semibold uppercase tracking-wider opacity-60"
            style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
          >
            Contacto
          </p>
          <ul
            className="mt-4 space-y-2 text-sm opacity-80 list-none p-0 m-0"
            style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
          >
            <li>Guatemala, GT</li>
            <li>
              <a href={`mailto:${email}`} className="transition hover:opacity-100">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Pie de copyright */}
      <div
        className="border-t"
        style={{ borderColor: "rgb(250 249 245 / 10%)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs opacity-60 sm:flex-row">
          <p style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}>
            © {new Date().getFullYear()} GÜATSART. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a
              href="#contacto"
              style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
            >
              Privacidad
            </a>
            <a
              href="#contacto"
              style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
            >
              Aviso legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
