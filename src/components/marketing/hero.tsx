import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export function Hero() {
  return (
    <Section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,108,242,0.12),transparent_40%)]" />

      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-6 rounded-full border border-border bg-background/80 px-4 py-1 text-sm text-muted-foreground backdrop-blur-sm">
            Presence App
          </span>

          <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
            Sua presença digital.
            <br />
            Organizada com clareza.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Um espaço minimalista para reunir links,
            conteúdo e identidade digital em uma experiência elegante.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Button
              size="lg"
              className="h-12 rounded-2xl px-8"
            >
              Criar meu espaço
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-2xl px-8"
            >
              Ver demonstração
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}