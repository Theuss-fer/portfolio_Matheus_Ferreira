import Image from "next/image";
import { Navbar } from "@/components/navbar/Navbar";
import { MotionWrapper } from "@/components/effects/MotionWrapper";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="section-spacing pt-40">
        <div className="container-custom">
          <MotionWrapper>
            <div className="grid items-center gap-16 lg:grid-cols-2">
              {/* TEXTO */}
              <div className="flex flex-col gap-8">
                <div className="space-y-6">
                  <span className="glass-effect inline-flex w-fit rounded-full px-4 py-2 text-sm text-zinc-300">
                    Desenvolvedor Júnior Full Stack
                  </span>

                  <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
                    Criando aplicações modernas e experiências digitais
                    interativas.
                  </h1>

                  <p className="max-w-2xl text-lg leading-8 text-zinc-400">
                    Desenvolvedor focado em aplicações full stack modernas, com
                    interfaces responsivas e interativas.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                    Ver Projetos
                  </button>

                  <button className="glass-effect rounded-2xl px-6 py-3 font-medium transition hover:bg-white/10">
                    GitHub
                  </button>
                </div>
              </div>

              {/* FOTO */}
              <div className="relative mx-auto">
                <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl" />

                <div className="glass-effect relative overflow-hidden rounded-[32px] p-2">
                  <Image
                    src="/perfil.jpeg"
                    alt="Matheus"
                    width={420}
                    height={520}
                    className="rounded-[24px] object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projects" className="section-spacing">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="text-4xl font-bold tracking-tight">
              Projetos em destaque
            </h2>

            <p className="mt-4 text-zinc-400">
              Alguns dos projetos que desenvolvi recentemente.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* SP EM ALERTA */}
            <MotionWrapper>
              <div className="glass-effect rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:bg-white/[0.07]">
                <div className="mb-6 h-56 rounded-2xl bg-zinc-900" />

                <h3 className="text-2xl font-semibold">SP em Alerta</h3>

                <p className="mt-3 text-zinc-400">
                  Plataforma de monitoramento e alertas em tempo real.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    React
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    Python
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    PostgreSQL
                  </span>
                </div>
              </div>
            </MotionWrapper>

            {/* SITE ROMÂNTICO */}
            <MotionWrapper delay={0.1}>
              <div className="glass-effect rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:bg-white/[0.07]">
                <div className="mb-6 h-56 rounded-2xl bg-zinc-900" />

                <h3 className="text-2xl font-semibold">Surpresa-para-ela</h3>

                <p className="mt-3 text-zinc-400">
                  Site romântico interativo e responsivo.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    HTML
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    JavaScript
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    CSS
                  </span>
                </div>
              </div>
            </MotionWrapper>

            {/* TASKFLOW */}
            <MotionWrapper delay={0.2}>
              <div className="glass-effect rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:bg-white/[0.07]">
                <div className="mb-6 h-56 rounded-2xl bg-zinc-900" />

                <h3 className="text-2xl font-semibold">TaskFlow</h3>

                <p className="mt-3 text-zinc-400">
                  Aplicação para organização de tarefas com foco em
                  produtividade.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    Vite
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    Java
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                    CSS
                  </span>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="section-spacing">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="text-4xl font-bold tracking-tight">Stack</h2>
            <p className="mt-4 text-zinc-400">
              Tecnologias que utilizo no desenvolvimento de aplicações.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* FRONTEND */}
            <div className="glass-effect rounded-3xl p-6 transition hover:-translate-y-2">
              <h3 className="text-xl font-semibold">Frontend</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  React
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Next.js
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  TypeScript
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Tailwind
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  HTML
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  CSS
                </span>
              </div>
            </div>

            {/* BACKEND */}
            <div className="glass-effect rounded-3xl p-6 transition hover:-translate-y-2">
              <h3 className="text-xl font-semibold">Backend</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Java
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Spring Boot
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Node.js
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  REST API
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  JavaScript
                </span>
              </div>
            </div>

            {/* BANCO */}
            <div className="glass-effect rounded-3xl p-6 transition hover:-translate-y-2">
              <h3 className="text-xl font-semibold">Banco de Dados</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  PostgreSQL
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  MySQL
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  SQLite
                </span>
              </div>
            </div>

            {/* OUTROS */}
            <div className="glass-effect rounded-3xl p-6 transition hover:-translate-y-2">
              <h3 className="text-xl font-semibold">Outros</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Git
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Docker
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  CMD
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-zinc-300">
                  Figma
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
