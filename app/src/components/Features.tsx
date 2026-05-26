const features = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
    title: "Certificaciones NFT",
    description:
      "Emite y recibe certificados digitales verificables en cadena.",
    color: "text-jobbi-purple",
    borderColor: "border-jobbi-purple/20",
    glowColor: "hover:shadow-jobbi-purple/10",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
    title: "Identidad Profesional",
    description:
      "Un perfil único, soberano y portátil para toda tu carrera.",
    color: "text-jobbi-cyan",
    borderColor: "border-jobbi-cyan/20",
    glowColor: "hover:shadow-jobbi-cyan/10",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: "Skills Verificadas",
    description:
      "Tus habilidades respaldadas por credenciales on chain.",
    color: "text-green-400",
    borderColor: "border-green-400/20",
    glowColor: "hover:shadow-green-400/10",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" />
      </svg>
    ),
    title: "Matching Laboral",
    description:
      "Conectamos talento y oportunidades con confianza y transparencia.",
    color: "text-jobbi-orange",
    borderColor: "border-jobbi-orange/20",
    glowColor: "hover:shadow-jobbi-orange/10",
  },
];

export function Features() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`card-glow group rounded-2xl border ${feature.borderColor} bg-jobbi-card p-6 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`mb-4 ${feature.color}`}>{feature.icon}</div>
              <h3 className="mb-2 text-lg font-bold text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-24 text-center">
          <p className="mb-2 text-lg text-gray-400">
            Somos más que una plataforma.
          </p>
          <h2 className="text-4xl font-black text-white md:text-5xl">
            Somos{" "}
            <span className="gradient-text">el Protocolo.</span>
          </h2>
          <p className="mt-4 text-gray-500">
            El futuro del trabajo es on chain.{" "}
            <span className="font-semibold text-jobbi-purple">Jobbi</span>
            {" x "}
            <span className="font-semibold text-jobbi-cyan">Solana</span>
          </p>
        </div>
      </div>
    </section>
  );
}
