import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, Lock, ShieldCheck, Star } from "lucide-react";
import guideImage from "@/assets/oracao-protecao.png";

const CHECKOUT_URL = "https://pay.kiwify.com.br/CAAqGqb";
const WHATSAPP_URL =
  "https://wa.me/5565974002235?text=ol%C3%A1%20Wanderson!%20Vi%20sobre%20o%20Guia%20de%20ora%C3%A7%C3%B5es%20em%20tempos%20de%20Crise.%20Gostaria%20de%20comprar!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guia de Orações Específicas: 40 orações para tempos de crise" },
      {
        name: "description",
        content:
          "40 orações organizadas por necessidade: ansiedade, proteção espiritual, crise financeira, família e mais. Acesso imediato por R$ 47,00.",
      },
      {
        property: "og:title",
        content: "Guia de Orações Específicas: 40 orações para tempos de crise",
      },
      {
        property: "og:description",
        content:
          "Orações prontas para o momento que você mais precisa. Acesso imediato, 3 bônus e garantia de 7 dias.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "text/javascript",
        children: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '839892138580014');
fbq('track', 'PageView');`,
      },
      {
        type: "text/javascript",
        children: `window.addEventListener('load', function() {
  var noscript = document.createElement('noscript');
  var img = document.createElement('img');
  img.height = 1;
  img.width = 1;
  img.style.display = 'none';
  img.src = 'https://www.facebook.com/tr?id=839892138580014&ev=PageView&noscript=1';
  noscript.appendChild(img);
  document.body.appendChild(noscript);
});`,
      },
    ],
  }),
  component: Index,
});

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={shown ? "reveal-visible" : "opacity-0"}
      style={shown ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function CTA({ children, className = "" }: { children: string; className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className={`cta-animated inline-flex w-full max-w-md items-center justify-center rounded-full bg-primary px-8 py-5 text-center text-lg font-bold text-primary-foreground transition-transform hover:scale-[1.04] active:scale-100 ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-primary-foreground/25 blur-md"
        style={{ animation: "cta-shine 2.8s ease-in-out infinite" }}
      />
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl">{children}</h2>
  );
}

const paraQuem = [
  "Sofre com ansiedade, medo ou mente acelerada",
  "Está passando por crise financeira ou fase difícil",
  "Sente a vida pesada e sem paz",
  "Busca proteção espiritual para si e para a família",
  "Vive conflitos emocionais ou familiares",
  "Precisa de direção em decisões importantes",
  "Quer fortalecer a fé e se aproximar de Deus",
  "Deseja viver os próximos dias com mais paz, força e esperança",
];

const receber = [
  "Orações para ansiedade",
  "Orações para proteção espiritual",
  "Orações para crise financeira",
  "Orações para desânimo",
  "Orações para família",
  "Orações para decisões difíceis",
  "Orações para medo",
  "Orações para saúde emocional",
  "Orações para livramento e paz",
  "Orações para abrir caminhos e direção espiritual",
];

const porque = [
  "Não sabem como orar",
  "Estão emocionalmente sobrecarregadas",
  "Perderam a paz",
  "Sentem medo constante",
  "Precisam de força espiritual urgente",
  "Buscam direção para sair dessa fase difícil",
];

const bonus = [
  {
    emoji: "🌅",
    title: "Oração da Manhã",
    text: "Para blindar o seu dia desde o amanhecer.",
  },
  {
    emoji: "🌙",
    title: "Oração da Noite",
    text: "Para dormir em paz e renovar suas forças.",
  },
  {
    emoji: "📖",
    title: "7 Versículos Poderosos",
    text: "De proteção para guardar com você.",
  },
];

const depoimentos = [
  {
    text: "Comprei sem expectativa e na mesma semana senti minha mente mais leve. A ansiedade diminuiu muito e voltei a dormir em paz.",
    name: "Mariana S.",
    city: "São Paulo",
  },
  {
    text: "Eu estava passando por muita luta financeira e emocional. Depois que comecei a usar as orações diariamente, minha fé voltou e minha vida começou a destravar.",
    name: "Carlos R.",
    city: "Goiânia",
  },
  {
    text: "Esse material me aproximou de Deus novamente. Muita coisa mudou dentro de mim em poucos dias e minha vida avançou.",
    name: "Patrícia M.",
    city: "Belo Horizonte",
  },
  {
    text: "Foi uma compra por impulso, mas virou algo essencial na minha rotina. Me fortaleceu demais e tenho prosperado a cada dia.",
    name: "Juliana T.",
    city: "Rio de Janeiro",
  },
];

const faq = [
  {
    q: "Como recebo o guia?",
    a: "Logo após a confirmação do pagamento você recebe o acesso no seu e-mail, em formato digital, para baixar quando quiser.",
  },
  {
    q: "É um livro físico?",
    a: "Não. É um material 100% digital, então não há frete nem espera pela entrega.",
  },
  {
    q: "Posso acessar pelo celular?",
    a: "Sim. Você pode ler pelo celular, tablet ou computador, a qualquer hora e quantas vezes quiser.",
  },
  {
    q: "O acesso é imediato?",
    a: "Sim. Assim que o pagamento é aprovado, o acesso é liberado na hora no seu e-mail.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 7 dias de garantia. Basta nos enviar um e-mail e devolvemos 100% do seu dinheiro, sem burocracia.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </div>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background">
      {/* HERO */}
      <Reveal><section className="bg-gradient-to-b from-accent/40 to-background px-4 pt-14 pb-16 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-bold tracking-wide text-secondary-foreground uppercase">
            <span className="size-2 rounded-full bg-primary" />
            Acesso liberado, comece agora
          </span>
          <h1 className="mt-8 text-4xl leading-tight font-extrabold text-foreground sm:text-6xl">
            Descubra qual oração fazer para sair de uma{" "}
            <span className="highlight-underline">crise financeira</span>, emocional ou familiar. E
            veja como será sua vida nos próximos 7 dias.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Um guia com 40 orações específicas para você superar o momento da sua vida , abra a
            oração certa e ore no mesmo dia.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="text-sm font-semibold text-primary">
              Sua virada começa agora, não deixe para depois!
            </p>
            <CTA>Quero sair da crise agora</CTA>
            <p className="text-xs text-muted-foreground">
              Pagamento 100% seguro · Acesso imediato · Vagas limitadas
            </p>
          </div>
        </div>
      </section></Reveal>

      {/* PREVIEW */}
      <Reveal><section className="px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>Sua vida começa a mudar hoje com esse Guia</SectionTitle>
          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-[0_30px_80px_-40px_oklch(0.4_0.1_155/0.6)]">
            <img
              src={guideImage}
              alt="Oração por proteção espiritual contra tentação, página do guia"
              className="w-full rounded-2xl"
            />
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Esse é apenas uma parte da oração que você vai ter dentro do guia.
          </p>
        </div>
      </section></Reveal>

      {/* PARA QUEM */}
      <Reveal><section className="bg-secondary/40 px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionTitle>Para quem é esse guia</SectionTitle>
          <p className="mt-4 text-center text-muted-foreground">
            Se você se identifica com qualquer um desses momentos, esse material foi feito para
            você:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {paraQuem.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <CTA>Sim, eu quero esse guia</CTA>
          </div>
        </div>
      </section></Reveal>

      {/* O QUE VOCÊ RECEBE */}
      <Reveal><section className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionTitle>O que você vai receber</SectionTitle>
          <p className="mt-4 text-center text-muted-foreground">
            40 orações organizadas por necessidade, fáceis de encontrar no momento que você mais
            precisa.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {receber.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-accent/50 p-4 text-sm font-semibold text-accent-foreground"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <CTA>Quero comprar agora</CTA>
          </div>
        </div>
      </section></Reveal>

      {/* POR QUE FUNCIONA */}
      <Reveal><section className="bg-secondary/40 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTitle>Por que esse material funciona?</SectionTitle>
          <p className="mt-4 text-muted-foreground">Porque em tempos difíceis, muitas pessoas:</p>
          <ul className="mt-8 space-y-3 text-left">
            {porque.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm font-medium"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-semibold">Aqui você abre, lê e ora.</p>
          <p className="mt-1 text-primary font-bold">Simples. Direto. Transformador.</p>
        </div>
      </section></Reveal>

      {/* BÔNUS */}
      <Reveal><section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-gold/20 px-4 py-2 text-xs font-bold tracking-wide uppercase text-foreground">
            Bônus exclusivos hoje
          </span>
          <div className="mt-6">
            <SectionTitle>Você ganha 3 bônus de presente</SectionTitle>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {bonus.map((b) => (
              <div
                key={b.title}
                className="rounded-3xl border border-border bg-card p-7 text-center shadow-sm"
              >
                <div className="text-4xl">{b.emoji}</div>
                <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <CTA>Quero receber isso agora</CTA>
          </div>
        </div>
      </section></Reveal>

      {/* DEPOIMENTOS */}
      <Reveal><section className="bg-secondary/40 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <SectionTitle>Depoimentos reais de transformação</SectionTitle>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {depoimentos.map((d) => (
              <figure key={d.name} className="rounded-3xl border border-border bg-card p-6">
                <Stars />
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                  “{d.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold">
                  {d.name}
                  <span className="ml-2 font-normal text-muted-foreground">{d.city}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section></Reveal>

      {/* OFERTA */}
      <Reveal><section className="px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-gold/20 px-4 py-2 text-xs font-bold tracking-wide uppercase">
            ⚡ Oferta especial • Por tempo limitado
          </span>
          <div className="mt-6 rounded-3xl border border-primary/30 bg-card p-8 shadow-[0_30px_80px_-40px_var(--color-primary)]">
            <SectionTitle>Hoje apenas:</SectionTitle>
            <p className="mt-6 text-lg text-muted-foreground line-through">De R$ 97,00</p>
            <p className="text-6xl font-extrabold text-primary">R$ 47,00</p>
            <p className="mt-2 text-sm font-semibold text-foreground">Somente hoje</p>
            <p className="text-sm text-muted-foreground">à vista no Pix ou cartão</p>
            <p className="mt-6 text-base font-semibold">Menos que um lanche em família.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Mas pode valer muito mais para a sua paz e a sua vida espiritual.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <CTA>Sim, quero receber agora</CTA>
              <p className="text-xs text-muted-foreground">
                Compra segura · Acesso imediato · Recebe no e-mail
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-border bg-secondary/60 p-7">
            <ShieldCheck className="size-10 text-primary" />
            <h3 className="text-xl font-bold">Garantia total de 7 dias</h3>
            <p className="text-sm text-muted-foreground">
              Se você sentir que o material não te ajudou, basta nos enviar um e-mail e devolvemos
              100% do seu dinheiro. Risco zero.
            </p>
          </div>
        </div>
      </section></Reveal>

      {/* FAQ */}
      <Reveal><section className="px-4 py-16">
        <div className="mx-auto max-w-2xl">
          <SectionTitle>Dúvidas frequentes</SectionTitle>
          <Accordion type="single" collapsible className="mt-8">
            {faq.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section></Reveal>

      {/* FECHAMENTO */}
      <Reveal><section className="bg-secondary/40 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTitle>Você pode continuar carregando tudo sozinho...</SectionTitle>
          <p className="mt-4 text-lg font-semibold text-primary">
            Ou pode buscar paz espiritual hoje.
          </p>
          <p className="mt-6 text-base">
            Receba agora por apenas <strong>R$ 47,00</strong>
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <CTA>Quero comprar agora</CTA>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="size-3.5" />
              Pagamento 100% seguro • 7 dias de garantia • Acesso imediato
            </p>
          </div>
        </div>
      </section></Reveal>

      {/* WHATSAPP */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_-8px_var(--color-primary)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-7">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.42 1.31-1.96 1.36-.5.05-1.14.07-1.83-.11-.42-.11-.96-.29-1.66-.59-2.92-1.26-4.82-4.2-4.97-4.4-.14-.19-1.19-1.58-1.19-3.02s.76-2.14 1.03-2.44c.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.27.48-.14.16-.29.36-.41.49-.14.14-.28.29-.12.57.16.29.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.21 1.36.27.14.43.12.59-.07.16-.19.68-.79.86-1.07.18-.29.36-.24.6-.14.24.09 1.53.72 1.8.85.27.14.44.21.51.32.07.12.07.66-.17 1.33Z" />
        </svg>
        <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
          1
        </span>
      </a>
    </main>
  );
}
