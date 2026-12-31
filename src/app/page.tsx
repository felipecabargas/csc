"use client";
import type { NextPage } from "next";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Mail, MapPin, ArrowRight, Check, ChevronRight } from "lucide-react";

// ── TRANSLATIONS ────────────────────────────────────────────────────────────

type Lang = "es" | "en" | "da";

const LANG_LABELS: Record<Lang, string> = { es: "ES", en: "EN", da: "DA" };

const BOOKING_URL = "https://calendar.app.google/xSEioGnYZp1zk3Ra6";

type Offer = { tag: string; title: string; time: string; desc: string; items: string[] };

const T: Record<Lang, {
  nav: { problem: string; services: string; how: string; about: string; contact: string; cta: string };
  hero: { eyebrow: string; heading: string; sub: string; btnTalk: string; btnServices: string; note: string };
  problem: { eyebrow: string; heading: string; questions: string[]; p: string; law: string };
  services: { eyebrow: string; heading: string; sub: string; offers: Offer[]; legal: string };
  how: { eyebrow: string; heading: string; weeks: { title: string; desc: string }[] };
  about: { eyebrow: string; heading: string; role: string; bio1: string; bio2: string; link: string };
  contact: { eyebrow: string; heading: string; sub: string; book: string; or: string; namePlaceholder: string; emailPlaceholder: string; msgPlaceholder: string; submit: string; rights: string };
}> = {
  es: {
    nav: { problem: "El problema", services: "Servicios", how: "Cómo funciona", about: "Quién soy", contact: "Contacto", cta: "Agendar 30 minutos" },
    hero: {
      eyebrow: "Transformación digital con IA para empresas en Chile",
      heading: "Ayudo a tu empresa a trabajar mejor con IA, con reglas claras.",
      sub: "Rediseño contigo los procesos donde la IA sí ahorra tiempo, y dejo definido qué herramientas se usan, con qué datos y quién responde.",
      btnTalk: "Agendar 30 minutos",
      btnServices: "Ver servicios",
      note: "Para empresas de 30 a 200 personas que manejan datos de clientes.",
    },
    problem: {
      eyebrow: "El problema",
      heading: "Tres preguntas que tu empresa debería poder responder hoy.",
      questions: [
        "¿Qué procesos mejoraron de verdad desde que tu equipo usa IA?",
        "¿Qué datos de clientes han terminado pegados en esas herramientas?",
        "Si algo sale mal, ¿quién responde?",
      ],
      p: "Si no tienes las tres respuestas, no necesitas comprar más herramientas ni prohibir la IA. Necesitas elegir bien dónde usarla y tener reglas cortas que la gente pueda seguir.",
      law: "Y hay una fecha: la Ley 21.719 de protección de datos personales entra en vigencia el 15 de octubre de 2027.",
    },
    services: {
      eyebrow: "Servicios",
      heading: "Empieza chico. Sigue solo si te sirve.",
      sub: "Partimos por el diagnóstico. De ahí sale si conviene ordenar primero, transformar un proceso o las dos cosas. Todo proyecto tiene precio fijo, acordado antes de empezar.",
      offers: [
        { tag: "Para empezar", title: "Diagnóstico de IA y datos", time: "1 semana", desc: "Una foto clara de cómo se usa la IA hoy en tu empresa y dónde conviene partir.", items: ["Entrevistas con las personas clave", "Lista de herramientas y datos en uso", "Los procesos con más potencial y los riesgos principales, en orden de prioridad"] },
        { tag: "Para transformar", title: "Transformación de procesos con IA", time: "8 a 12 semanas", desc: "Tomamos un proceso que hoy consume tiempo y lo rediseñamos con IA, junto al equipo que lo usa.", items: ["Un proceso a la vez, elegido por su impacto", "Piloto con el equipo real", "Medición antes y después", "Capacitación y documentación para que siga sin mí"] },
        { tag: "Para ordenar", title: "Sprint de gobernanza de IA", time: "4 semanas", desc: "Las reglas, los responsables y los documentos para usar IA con orden.", items: ["Política de uso de IA que tu equipo entienda", "Registro de casos de uso y riesgos", "Un responsable por cada caso", "Brechas frente a la Ley 21.719 y plan para cerrarlas"] },
        { tag: "Para seguir", title: "Asesoría mensual", time: "Mes a mes", desc: "Acompañamiento a la gerencia cuando aparecen herramientas, proveedores o casos nuevos.", items: ["Una sesión al mes con la gerencia", "Revisión de herramientas y proveedores", "Consultas por escrito entre sesiones"] },
      ],
      legal: "No doy asesoría legal. Lo que requiera revisión jurídica lo ve tu abogado, y le entrego el material ordenado.",
    },
    how: {
      eyebrow: "Cómo funciona el sprint",
      heading: "Cuatro semanas, un resultado por semana.",
      weeks: [
        { title: "Mirar", desc: "Hablo con tu equipo y armamos la lista de herramientas, datos y casos de uso." },
        { title: "Priorizar", desc: "Clasificamos cada caso según su riesgo y decidimos cuáles siguen, cuáles cambian y cuáles paran." },
        { title: "Definir", desc: "Escribimos la política, nombramos responsables y revisamos las brechas frente a la ley." },
        { title: "Instalar", desc: "Lo presentamos al equipo, resolvemos dudas y queda un plan para los meses siguientes." },
      ],
    },
    about: {
      eyebrow: "Quién soy",
      heading: "Trabajas conmigo, de principio a fin.",
      role: "Fundador",
      bio1: "Soy ingeniero de software convertido en líder de producto. Llevo desde 2019 trabajando en una empresa de software en Dinamarca, donde el GDPR es parte del día a día. Hoy defino productos con IA y sé lo que cuesta pasar de una política en papel a algo que un equipo usa.",
      bio2: "Soy chileno, vivo entre Santiago y Copenhague, y soy socio de la Cámara Chilena de Inteligencia Artificial.",
      link: "Lee lo que escribo en cabargas.com",
    },
    contact: {
      eyebrow: "Contacto",
      heading: "Cuéntame cómo usan IA hoy.",
      sub: "En 30 minutos vemos si te puedo ayudar. Si no soy la persona indicada, te lo digo.",
      book: "Agendar 30 minutos",
      or: "O escríbeme por aquí:",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "Tu email",
      msgPlaceholder: "¿En qué está tu empresa con la IA?",
      submit: "Enviar mensaje",
      rights: "Todos los derechos reservados.",
    },
  },

  en: {
    nav: { problem: "The problem", services: "Services", how: "How it works", about: "About me", contact: "Contact", cta: "Book 30 minutes" },
    hero: {
      eyebrow: "AI-led digital transformation for companies in Chile",
      heading: "I help your company work better with AI, with clear rules.",
      sub: "We redesign the processes where AI really saves time, and settle which tools to use, with what data, and who's accountable.",
      btnTalk: "Book 30 minutes",
      btnServices: "See services",
      note: "For companies of 30 to 200 people that handle customer data.",
    },
    problem: {
      eyebrow: "The problem",
      heading: "Three questions your company should be able to answer today.",
      questions: [
        "Which processes have really improved since your team started using AI?",
        "What customer data has ended up pasted into those tools?",
        "If something goes wrong, who's accountable?",
      ],
      p: "If you don't have all three answers, you don't need to buy more tools or ban AI. You need to choose well where to use it, and short rules people can follow.",
      law: "And there's a date: Chile's personal data protection law (Ley 21.719) takes effect on October 15, 2027.",
    },
    services: {
      eyebrow: "Services",
      heading: "Start small. Continue only if it helps.",
      sub: "We start with the assessment. It shows whether to set the rules first, transform a process, or both. Every project has a fixed price, agreed before we start.",
      offers: [
        { tag: "To start", title: "AI and data assessment", time: "1 week", desc: "A clear picture of how your company uses AI today and where to start.", items: ["Interviews with key people", "List of tools and data in use", "The processes with most potential and the main risks, in order of priority"] },
        { tag: "To transform", title: "Process transformation with AI", time: "8 to 12 weeks", desc: "We take a process that eats up time today and redesign it with AI, together with the team that uses it.", items: ["One process at a time, chosen for its impact", "A pilot with the real team", "Measurement before and after", "Training and documentation so it runs without me"] },
        { tag: "To set the rules", title: "AI governance sprint", time: "4 weeks", desc: "The rules, owners and documents to use AI in an orderly way.", items: ["An AI use policy your team understands", "Register of use cases and risks", "One owner per use case", "Gaps against Ley 21.719 and a plan to close them"] },
        { tag: "To continue", title: "Monthly advisory", time: "Month to month", desc: "Support for management when new tools, vendors or use cases come up.", items: ["One session a month with management", "Review of tools and vendors", "Written questions between sessions"] },
      ],
      legal: "I don't give legal advice. Anything that needs legal review goes to your lawyer, and I hand over the material in order.",
    },
    how: {
      eyebrow: "How the sprint works",
      heading: "Four weeks, one result per week.",
      weeks: [
        { title: "Look", desc: "I talk to your team and we list the tools, data and use cases." },
        { title: "Prioritise", desc: "We sort each case by risk and decide which continue, which change and which stop." },
        { title: "Define", desc: "We write the policy, name owners and review the gaps against the law." },
        { title: "Put in place", desc: "We present it to the team, answer questions and leave a plan for the following months." },
      ],
    },
    about: {
      eyebrow: "About me",
      heading: "You work with me, start to finish.",
      role: "Founder",
      bio1: "I'm a software engineer turned product leader. I've worked at a software company in Denmark since 2019, where GDPR is part of the day to day. Today I define products with AI, and I know what it takes to get from a policy on paper to something a team uses.",
      bio2: "I'm Chilean, I live between Santiago and Copenhagen, and I'm a member of the Chilean Chamber of Artificial Intelligence.",
      link: "Read what I write at cabargas.com",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Tell me how you use AI today.",
      sub: "In 30 minutes we'll see if I can help. If I'm not the right person, I'll tell you.",
      book: "Book 30 minutes",
      or: "Or write to me here:",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      msgPlaceholder: "Where is your company with AI?",
      submit: "Send message",
      rights: "All rights reserved.",
    },
  },

  da: {
    nav: { problem: "Problemet", services: "Ydelser", how: "Sådan foregår det", about: "Om mig", contact: "Kontakt", cta: "Book 30 minutter" },
    hero: {
      eyebrow: "Digital transformation med AI for virksomheder i Chile",
      heading: "Jeg hjælper jer med at arbejde bedre med AI, med klare regler.",
      sub: "Vi gentænker de processer, hvor AI virkelig sparer tid, og aftaler, hvilke værktøjer I bruger, med hvilke data, og hvem der har ansvaret.",
      btnTalk: "Book 30 minutter",
      btnServices: "Se ydelser",
      note: "For virksomheder med 30 til 200 medarbejdere, der håndterer kundedata.",
    },
    problem: {
      eyebrow: "Problemet",
      heading: "Tre spørgsmål, jeres virksomhed bør kunne svare på i dag.",
      questions: [
        "Hvilke processer er reelt blevet bedre, siden jeres team begyndte at bruge AI?",
        "Hvilke kundedata er blevet sat ind i værktøjerne?",
        "Hvem har ansvaret, hvis noget går galt?",
      ],
      p: "Mangler I et af de tre svar, behøver I hverken købe flere værktøjer eller forbyde AI. I skal vælge rigtigt, hvor I bruger den, og have korte regler, som folk kan følge.",
      law: "Og der er en dato: Chiles lov om beskyttelse af persondata (Ley 21.719) træder i kraft den 15. oktober 2027.",
    },
    services: {
      eyebrow: "Ydelser",
      heading: "Start småt. Fortsæt kun, hvis det hjælper.",
      sub: "Vi starter med analysen. Den viser, om I først skal have regler på plads, ændre en proces eller begge dele. Alle projekter har en fast pris, som aftales, før vi går i gang.",
      offers: [
        { tag: "Til at starte med", title: "Analyse af AI og data", time: "1 uge", desc: "Et klart billede af, hvordan I bruger AI i dag, og hvor I bør starte.", items: ["Interviews med nøglepersoner", "Liste over værktøjer og data i brug", "Processerne med størst potentiale og de vigtigste risici i prioriteret rækkefølge"] },
        { tag: "Til at forandre", title: "Forandring af processer med AI", time: "8 til 12 uger", desc: "Vi tager en proces, der koster tid i dag, og gentænker den med AI sammen med det team, der bruger den.", items: ["Én proces ad gangen, valgt efter effekt", "Pilot med det rigtige team", "Måling før og efter", "Oplæring og dokumentation, så det kører uden mig"] },
        { tag: "Til at få styr på det", title: "Sprint i AI-governance", time: "4 uger", desc: "Reglerne, de ansvarlige og dokumenterne til at bruge AI med orden.", items: ["En AI-politik, som teamet forstår", "Oversigt over anvendelser og risici", "Én ansvarlig pr. anvendelse", "Mangler i forhold til Ley 21.719 og en plan for at lukke dem"] },
        { tag: "Til at fortsætte", title: "Månedlig rådgivning", time: "Måned for måned", desc: "Støtte til ledelsen, når der kommer nye værktøjer, leverandører eller anvendelser.", items: ["Ét møde om måneden med ledelsen", "Gennemgang af værktøjer og leverandører", "Skriftlige spørgsmål mellem møderne"] },
      ],
      legal: "Jeg giver ikke juridisk rådgivning. Det, der kræver juridisk gennemgang, tager jeres advokat sig af, og jeg afleverer materialet ordnet.",
    },
    how: {
      eyebrow: "Sådan foregår sprintet",
      heading: "Fire uger, ét resultat pr. uge.",
      weeks: [
        { title: "Se", desc: "Jeg taler med teamet, og vi laver listen over værktøjer, data og anvendelser." },
        { title: "Prioritere", desc: "Vi vurderer risikoen ved hver anvendelse og beslutter, hvad der fortsætter, ændres eller stopper." },
        { title: "Definere", desc: "Vi skriver politikken, udpeger ansvarlige og gennemgår manglerne i forhold til loven." },
        { title: "Indføre", desc: "Vi præsenterer det for teamet, svarer på spørgsmål og efterlader en plan for de næste måneder." },
      ],
    },
    about: {
      eyebrow: "Om mig",
      heading: "I arbejder med mig fra start til slut.",
      role: "Stifter",
      bio1: "Jeg er softwareingeniør og blev senere produktleder. Siden 2019 har jeg arbejdet i en softwarevirksomhed i Danmark, hvor GDPR er en del af hverdagen. I dag definerer jeg produkter med AI, og jeg ved, hvad det kræver at gå fra en politik på papir til noget, et team bruger.",
      bio2: "Jeg er chilener, bor mellem Santiago og København og er medlem af det chilenske kammer for kunstig intelligens (CCHIA).",
      link: "Læs, hvad jeg skriver, på cabargas.com",
    },
    contact: {
      eyebrow: "Kontakt",
      heading: "Fortæl mig, hvordan I bruger AI i dag.",
      sub: "På 30 minutter finder vi ud af, om jeg kan hjælpe. Er jeg ikke den rette, siger jeg det.",
      book: "Book 30 minutter",
      or: "Eller skriv til mig her:",
      namePlaceholder: "Dit navn",
      emailPlaceholder: "Din e-mail",
      msgPlaceholder: "Hvor er jeres virksomhed med AI?",
      submit: "Send besked",
      rights: "Alle rettigheder forbeholdes.",
    },
  },
};

const LEGAL: Record<Lang, { privacy: string; cookies: string }> = {
  es: { privacy: "Privacidad", cookies: "Cookies" },
  en: { privacy: "Privacy", cookies: "Cookie settings" },
  da: { privacy: "Privatliv", cookies: "Cookie-indstillinger" },
};

// ── CONTACT FORM ─────────────────────────────────────────────────────────────
// Web3Forms (free plan) with three layers against bots: a hidden honeypot, a minimum
// time on the form, and hCaptcha, which loads only once someone starts typing.

const WEB3FORMS_KEY = "7ac0e4af-adb2-449f-844e-cc31baa6e58c";
const MIN_SECONDS = 4;

const FORM: Record<Lang, { sending: string; sent: string; sentSub: string; error: string; again: string; captcha: string }> = {
  es: { sending: "Enviando…", sent: "Gracias, recibimos tu mensaje.", sentSub: "Te respondemos dentro de dos días hábiles.", error: "No se pudo enviar. Intenta de nuevo o escríbenos a contact@cabargas.consulting.", again: "Enviar otro mensaje", captcha: "Completa la verificación antes de enviar." },
  en: { sending: "Sending…", sent: "Thanks, we got your message.", sentSub: "We reply within two working days.", error: "It didn't go through. Try again, or email contact@cabargas.consulting.", again: "Send another message", captcha: "Please complete the check before sending." },
  da: { sending: "Sender…", sent: "Tak, vi har modtaget din besked.", sentSub: "Vi svarer inden for to hverdage.", error: "Beskeden blev ikke sendt. Prøv igen, eller skriv til contact@cabargas.consulting.", again: "Send en ny besked", captcha: "Gennemfør venligst tjekket, før du sender." },
};

type FormState = "idle" | "sending" | "sent" | "error" | "captcha";

function ContactForm({ lang, t }: { lang: Lang; t: (typeof T)[Lang] }) {
  const [state, setState] = useState<FormState>("idle");
  const [startedAt] = useState(() => Date.now());
  const [captchaLoaded, setCaptchaLoaded] = useState(false);
  const f = FORM[lang];

  const loadCaptcha = () => {
    if (captchaLoaded) return;
    setCaptchaLoaded(true);
    const s = document.createElement("script");
    s.src = "https://web3forms.com/client/script.js";
    s.async = true;
    s.defer = true;
    document.body.appendChild(s);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // bots fill the hidden box, or submit faster than a person can type
    if (data.get("botcheck") || (Date.now() - startedAt) / 1000 < MIN_SECONDS) {
      setState("sent");
      return;
    }
    if (!data.get("h-captcha-response")) {
      setState("captcha");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setState("sent");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="bg-[#1a3d6b] border border-[#2e5484] rounded p-8" role="status">
        <p className="font-display text-2xl font-bold mb-2">{f.sent}</p>
        <p className="text-blue-200 text-sm mb-6">{f.sentSub}</p>
        <button type="button" onClick={() => setState("idle")} className="text-sm underline underline-offset-4 text-blue-200 hover:text-white">
          {f.again}
        </button>
      </div>
    );
  }

  const field = "w-full bg-[#1a3d6b] border border-[#2e5484] text-white placeholder-blue-400 rounded px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-white";
  return (
    <form onSubmit={onSubmit} onFocus={loadCaptcha} className="space-y-4" noValidate={false}>
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <input type="hidden" name="subject" value="New message from cabargas.consulting" />
      <input type="hidden" name="from_name" value="cabargas.consulting" />
      {/* honeypot: hidden from people and screen readers, bots fill it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div>
        <label htmlFor="name" className="sr-only">Name</label>
        <input type="text" name="name" id="name" placeholder={t.contact.namePlaceholder} required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="sr-only">Email</label>
        <input type="email" name="email" id="email" placeholder={t.contact.emailPlaceholder} required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="sr-only">Message</label>
        <textarea name="message" id="message" rows={5} placeholder={t.contact.msgPlaceholder} required className={`${field} resize-none`} />
      </div>
      <div className="h-captcha" data-captcha="true" />
      {state === "captcha" && <p className="text-sm text-amber-200" role="alert">{f.captcha}</p>}
      {state === "error" && <p className="text-sm text-red-200" role="alert">{f.error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full bg-white text-[#0f2b4c] font-semibold py-3 px-6 rounded hover:bg-blue-50 transition-colors duration-200 text-sm disabled:opacity-60"
      >
        {state === "sending" ? f.sending : t.contact.submit}
      </button>
    </form>
  );
}

// ── COMPONENT ────────────────────────────────────────────────────────────────

const LandingPage: NextPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const base = navigator.language.split("-")[0].toLowerCase();
    if (base === "da") setLang("da");
    else if (base === "es") setLang("es");
    else setLang("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = T[lang];

  const navLinks = [
    { href: "#problema", label: t.nav.problem },
    { href: "#servicios", label: t.nav.services },
    { href: "#como", label: t.nav.how },
    { href: "#nosotros", label: t.nav.about },
    { href: "#contacto", label: t.nav.contact },
  ];

  return (
    <div className="bg-white text-gray-800 min-h-screen flex flex-col font-serif">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Cabargas Solutions & Consulting"
              width={180}
              height={48}
              className="h-11 w-auto"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm whitespace-nowrap text-gray-600 hover:text-[#0f2b4c] transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex items-center border border-gray-200 rounded overflow-hidden text-xs">
              {(["es", "en", "da"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1.5 transition-colors duration-150 ${
                    lang === l
                      ? "bg-[#0f2b4c] text-white"
                      : "text-gray-500 hover:text-[#0f2b4c]"
                  }`}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
            <a
              href={BOOKING_URL}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[#0f2b4c] text-white text-sm px-6 py-2.5 rounded hover:bg-[#1a3d6b] transition-colors duration-200"
            >
              {t.nav.cta}
              <ChevronRight size={14} />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-600 hover:text-[#0f2b4c]"
            aria-label="Menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 pb-6">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-600 hover:text-[#0f2b4c] transition-colors py-1"
                >
                  {label}
                </a>
              ))}
              {/* Mobile language toggle */}
              <div className="flex items-center border border-gray-200 rounded overflow-hidden text-xs self-start mt-1">
                {(["es", "en", "da"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-2 transition-colors duration-150 ${
                      lang === l
                        ? "bg-[#0f2b4c] text-white"
                        : "text-gray-500 hover:text-[#0f2b4c]"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
              <a
                href={BOOKING_URL}
                className="mt-1 bg-[#0f2b4c] text-white text-sm text-center px-6 py-3 rounded hover:bg-[#1a3d6b] transition-colors"
              >
                {t.nav.cta}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className="relative bg-white overflow-hidden">
          {/* Decorative right panel with SVG illustration */}
          <div className="absolute inset-y-0 right-0 w-1/3 bg-[#e8eef5] hidden lg:flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 400 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              {/* Dot grid */}
              <defs>
                <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1.5" fill="#0f2b4c" fillOpacity="0.12" />
                </pattern>
              </defs>
              <rect width="400" height="500" fill="url(#dots)" />

              {/* Outer ring — large */}
              <circle cx="200" cy="250" r="140" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" />
              {/* Middle ring */}
              <circle cx="200" cy="250" r="95" stroke="#0f2b4c" strokeOpacity="0.15" strokeWidth="1" />
              {/* Inner ring */}
              <circle cx="200" cy="250" r="50" stroke="#0f2b4c" strokeOpacity="0.2" strokeWidth="1" />

              {/* Central node */}
              <circle cx="200" cy="250" r="10" fill="#0f2b4c" fillOpacity="0.7" />
              <circle cx="200" cy="250" r="16" stroke="#0f2b4c" strokeOpacity="0.25" strokeWidth="1.5" fill="none" />

              {/* Spoke lines from center to outer nodes */}
              <line x1="200" y1="250" x2="200" y2="110" stroke="#0f2b4c" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="200" y1="250" x2="321" y2="320" stroke="#0f2b4c" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="200" y1="250" x2="79" y2="320" stroke="#0f2b4c" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="200" y1="250" x2="340" y2="175" stroke="#0f2b4c" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="200" y1="250" x2="60" y2="175" stroke="#0f2b4c" strokeOpacity="0.13" strokeWidth="1" strokeDasharray="4 4" />

              {/* Outer nodes — primary */}
              <circle cx="200" cy="110" r="8" fill="#0f2b4c" fillOpacity="0.55" />
              <circle cx="321" cy="320" r="8" fill="#0f2b4c" fillOpacity="0.55" />
              <circle cx="79" cy="320" r="8" fill="#0f2b4c" fillOpacity="0.55" />

              {/* Outer nodes — secondary */}
              <circle cx="340" cy="175" r="5.5" fill="#0f2b4c" fillOpacity="0.35" />
              <circle cx="60" cy="175" r="5.5" fill="#0f2b4c" fillOpacity="0.35" />

              {/* Cross-links between outer nodes */}
              <line x1="200" y1="110" x2="321" y2="320" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" />
              <line x1="200" y1="110" x2="79" y2="320" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" />
              <line x1="321" y1="320" x2="79" y2="320" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" />
              <line x1="340" y1="175" x2="321" y2="320" stroke="#0f2b4c" strokeOpacity="0.08" strokeWidth="1" />
              <line x1="60" y1="175" x2="79" y2="320" stroke="#0f2b4c" strokeOpacity="0.08" strokeWidth="1" />
              <line x1="340" y1="175" x2="200" y2="110" stroke="#0f2b4c" strokeOpacity="0.08" strokeWidth="1" />
              <line x1="60" y1="175" x2="200" y2="110" stroke="#0f2b4c" strokeOpacity="0.08" strokeWidth="1" />

              {/* Floating accent circles */}
              <circle cx="310" cy="110" r="22" stroke="#0f2b4c" strokeOpacity="0.12" strokeWidth="1" fill="none" />
              <circle cx="310" cy="110" r="6" fill="#0f2b4c" fillOpacity="0.2" />
              <circle cx="85" cy="410" r="16" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" fill="none" />
              <circle cx="85" cy="410" r="4" fill="#0f2b4c" fillOpacity="0.18" />
              <circle cx="355" cy="390" r="10" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" fill="none" />
              <circle cx="355" cy="390" r="3" fill="#0f2b4c" fillOpacity="0.15" />
              <circle cx="45" cy="90" r="8" stroke="#0f2b4c" strokeOpacity="0.1" strokeWidth="1" fill="none" />
              <circle cx="45" cy="90" r="2.5" fill="#0f2b4c" fillOpacity="0.15" />
            </svg>
          </div>
          <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 lg:py-32 relative">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2e5484] mb-6">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#0f2b4c] leading-tight max-w-2xl">
              {t.hero.heading}
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
              {t.hero.sub}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={BOOKING_URL}
                className="inline-flex items-center justify-center gap-2 bg-[#0f2b4c] text-white px-8 py-4 rounded hover:bg-[#1a3d6b] transition-colors duration-200 text-sm tracking-wide"
              >
                {t.hero.btnTalk}
                <ArrowRight size={16} />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 border border-[#0f2b4c] text-[#0f2b4c] px-8 py-4 rounded hover:bg-[#e8eef5] transition-colors duration-200 text-sm tracking-wide"
              >
                {t.hero.btnServices}
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-600">{t.hero.note}</p>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6">
          <hr className="border-gray-100" />
        </div>

        {/* ── PROBLEM ───────────────────────────────────────── */}
        <section id="problema" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2e5484] mb-3">{t.problem.eyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2b4c] mb-12 max-w-3xl">{t.problem.heading}</h2>
            <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {t.problem.questions.map((q) => (
                <li key={q} className="border-t-2 border-[#0f2b4c] pt-6 font-display text-xl leading-snug text-[#0f2b4c]">{q}</li>
              ))}
            </ol>
            <p className="mt-12 text-lg text-gray-600 leading-relaxed max-w-2xl">{t.problem.p}</p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-2xl">{t.problem.law}</p>
          </div>
        </section>

        {/* ── SERVICES ──────────────────────────────────────── */}
        <section id="servicios" className="py-24 bg-[#e8eef5] scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2e5484] mb-3">{t.services.eyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2b4c]">{t.services.heading}</h2>
            <p className="mt-4 mb-14 text-gray-600 leading-relaxed">{t.services.sub}</p>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {t.services.offers.map((o, i) => {
                const main = i === 1 || i === 2;
                return (
                  <div key={o.title} className={`rounded-lg p-8 ${main ? "bg-[#0f2b4c] text-white" : "bg-white text-[#0f2b4c]"}`}>
                    <p className={`text-sm mb-6 ${main ? "text-blue-200" : "text-[#2e5484]"}`}>{o.tag} · {o.time}</p>
                    <h3 className="font-display text-2xl font-bold mb-4">{o.title}</h3>
                    <p className={`leading-relaxed mb-6 ${main ? "text-blue-100" : "text-gray-600"}`}>{o.desc}</p>
                    <ul className="space-y-3">
                      {o.items.map((item) => (
                        <li key={item} className={`flex items-start gap-3 text-sm ${main ? "text-white" : "text-gray-700"}`}>
                          <Check size={16} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="mt-8 text-sm text-gray-600 max-w-2xl leading-relaxed">{t.services.legal}</p>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────── */}
        <section id="como" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2e5484] mb-3">{t.how.eyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2b4c] mb-12">{t.how.heading}</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.how.weeks.map((w, i) => (
                <li key={w.title}>
                  <p className="font-display text-4xl text-[#2e5484] mb-3">{i + 1}</p>
                  <h3 className="font-display text-xl font-bold text-[#0f2b4c] mb-2">{w.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{w.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6">
          <hr className="border-gray-100" />
        </div>

        {/* ── ABOUT ─────────────────────────────────────────── */}
        <section id="nosotros" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2e5484] mb-3">{t.about.eyebrow}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f2b4c] mb-12">{t.about.heading}</h2>
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="relative flex-shrink-0 z-0">
                <Image src="/fp.png" alt="Felipe Cabargas" width={220} height={220} className="w-52 h-52 rounded-lg object-cover grayscale" />
                <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-[#0f2b4c] rounded-lg -z-10" />
              </div>
              <div className="pt-2">
                <h3 className="font-display text-2xl font-bold text-[#0f2b4c]">Felipe Cabargas</h3>
                <p className="text-sm text-[#2e5484] tracking-wide mt-1 mb-6">{t.about.role}</p>
                <p className="text-gray-600 leading-relaxed max-w-xl">{t.about.bio1}</p>
                <p className="mt-4 text-gray-600 leading-relaxed max-w-xl">{t.about.bio2}</p>
                <a href="https://cabargas.com" className="inline-block mt-6 text-[#0f2b4c] underline underline-offset-4 hover:text-[#2e5484]">{t.about.link}</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER / CONTACT ─────────────────────────────── */}
      <footer id="contacto" className="bg-[#0f2b4c] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-16 items-start">

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-blue-300 mb-4">
                {t.contact.eyebrow}
              </p>
              <h3 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
                {t.contact.heading}
              </h3>
              <p className="text-blue-200 leading-relaxed mb-10 max-w-sm">
                {t.contact.sub}
              </p>
              <a
                href={BOOKING_URL}
                className="inline-flex items-center gap-2 bg-white text-[#0f2b4c] font-semibold px-8 py-4 rounded hover:bg-blue-50 transition-colors duration-200 text-sm mb-10"
              >
                {t.contact.book}
                <ArrowRight size={16} />
              </a>
              <div className="space-y-4">
                <a
                  href="mailto:contacto@cabargas.cl"
                  className="flex items-center gap-3 text-blue-200 hover:text-white transition-colors"
                >
                  <Mail size={16} className="flex-shrink-0" />
                  <span className="text-sm">contacto@cabargas.cl</span>
                </a>
                <a
                  href="mailto:contact@cabargas.consulting"
                  className="flex items-center gap-3 text-blue-200 hover:text-white transition-colors"
                >
                  <Mail size={16} className="flex-shrink-0 opacity-0" />
                  <span className="text-sm">contact@cabargas.consulting</span>
                </a>
                <div className="flex items-start gap-3 text-blue-200">
                  <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                  <div className="text-sm space-y-0.5">
                    <p>Santiago, Chile</p>
                    <p>Copenhagen, Denmark</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-blue-200 mb-4">{t.contact.or}</p>
              <ContactForm lang={lang} t={t} />
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-[#1a3d6b] flex flex-col sm:flex-row justify-between items-center gap-4">
            <Image
              src="/logo.png"
              alt="Cabargas Solutions & Consulting"
              width={140}
              height={36}
              className="h-8 w-auto brightness-0 invert opacity-60"
            />
            <div className="flex flex-col sm:items-end gap-2">
              <p className="text-blue-400 text-xs">
                &copy; {new Date().getFullYear()} Cabargas Solutions &amp; Consulting. {t.contact.rights}
              </p>
              <div className="flex gap-4 text-xs">
                <a href="/privacy" className="text-blue-300 hover:text-white transition-colors">{LEGAL[lang].privacy}</a>
                <a href="#" data-consent-settings className="text-blue-300 hover:text-white transition-colors">{LEGAL[lang].cookies}</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
