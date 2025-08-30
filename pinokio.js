
module.exports = {
  version: "2.0",
  title: "Simla-like SaaS (NestJS+Next) — Installer",
  description: "Instala, configura y lanza el monorepo (backend NestJS + frontend Next.js).",
  menu: async (kernel, info) => {
    const installed = await info.exists("app");
    const items = [
      { icon: "fa-solid fa-plug", text: "Instalar", href: "install.json", default: true },
      { icon: "fa-solid fa-gear", text: "Configurar", href: "configure.json" },
      { icon: "fa-solid fa-database", text: "DB (Docker)", menu: [
        { text: "Levantar Postgres", icon: "fa-solid fa-play", href: "db_docker_up.json" },
        { text: "Parar Postgres", icon: "fa-solid fa-stop", href: "db_docker_down.json" }
      ]},
      { icon: "fa-solid fa-seedling", text: "Seed Admin", href: "seed_admin.json" },
      { icon: "fa-solid fa-server", text: "Iniciar Backend", href: "start_backend.json" },
      { icon: "fa-brands fa-react", text: "Iniciar Frontend", href: "start_frontend.json" },
      { icon: "fa-solid fa-stop", text: "Detener Backend", href: "stop_backend.json" },
      { icon: "fa-solid fa-stop", text: "Detener Frontend", href: "stop_frontend.json" },
      { icon: "fa-solid fa-broom", text: "Factory Reset", href: "reset.json" }
    ];
    return items;
  }
}
