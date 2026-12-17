"use client";
import { useEffect, useState } from "react";

type Lang = "es" | "en" | "da";

type Section = { h: string; p: (string | JSX.Element)[] };
type Copy = { title: string; updated: string; back: string; cookies: string; short: string; sections: Section[] };

const settings = (label: string) => (
  <a href="#" data-consent-settings className="underline underline-offset-4">{label}</a>
);
const link = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" className="underline underline-offset-4">{label}</a>
);
const mail = <a href="mailto:contact@cabargas.consulting" className="underline underline-offset-4">contact@cabargas.consulting</a>;
const GOOGLE_TERMS = "https://business.safety.google/adsprocessorterms/";
const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const WEB3FORMS_PRIVACY = "https://web3forms.com/privacy";
const HCAPTCHA_PRIVACY = "https://www.hcaptcha.com/privacy";

const COPY: Record<Lang, Copy> = {
  es: {
    title: "Privacidad",
    updated: "Última actualización: 17 de diciembre de 2026",
    back: "← Volver al inicio",
    cookies: "Cookies",
    short: "Este sitio cuenta visitas con Google Analytics y recibe los mensajes que nos envías por el formulario. En Europa la analítica solo se activa si aceptas. Sin publicidad y nada se vende.",
    sections: [
      { h: "Quién es responsable", p: ["Cabargas Solutions & Consulting, a cargo de Felipe Cabargas, decide qué datos se recogen en cabargas.consulting. Para cualquier tema sobre tus datos, escribe a ", mail, "."] },
      { h: "Formulario de contacto", p: ["Si nos escribes, recibimos tu nombre, tu correo y tu mensaje. El formulario los envía a través de Web3Forms (", link(WEB3FORMS_PRIVACY, "su política de privacidad"), ") a nuestra bandeja de correo. Para frenar a los bots usa hCaptcha (", link(HCAPTCHA_PRIVACY, "su política de privacidad"), "), que se carga solo cuando empiezas a llenar el formulario y revisa datos técnicos de tu navegador. Usamos tus datos solo para responderte y los guardamos mientras dure la conversación o una posible relación comercial."] },
      { h: "Analítica", p: ["Cuando la analítica está activa, Google Analytics 4 registra las páginas que ves, el sitio desde el que llegaste, tu ubicación aproximada (país y ciudad, calculada a partir de tu IP, que Google Analytics no guarda), tu dispositivo, navegador e idioma, e interacciones simples como el scroll y los clics en enlaces externos. Google Signals y la personalización de anuncios están desactivados. Usa dos cookies, _ga y _ga_LJBR3NCC0H, que duran hasta dos años y solo se crean con la analítica activa."] },
      { h: "Tu decisión", p: ["Si estás en la UE o el EEE, el Reino Unido o Suiza, la analítica queda apagada hasta que aceptes. En el resto del mundo está activa y puedes apagarla. Puedes cambiar de opinión cuando quieras desde ", settings("Cookies"), ", al final de cada página. Si rechazas, se borran las cookies de analítica."] },
      { h: "Base legal", p: ["Para la analítica, tu consentimiento donde la ley lo exige, incluido el RGPD, y en otros lugares nuestro interés legítimo en saber cómo se usa el sitio. Para el formulario, tu solicitud de contacto."] },
      { h: "Proveedores y transferencias", p: ["Google procesa los datos de analítica por encargo nuestro, bajo sus ", link(GOOGLE_TERMS, "condiciones de tratamiento de datos"), ", y pueden procesarse en Estados Unidos bajo el Marco de Privacidad de Datos UE-EE. UU. Los datos de eventos se guardan dos meses y los datos a nivel de usuario 14 meses. GitHub Pages aloja el sitio y puede registrar direcciones IP por seguridad (", link(GITHUB_PRIVACY, "declaración de privacidad"), "). Las fuentes se sirven desde este mismo sitio, sin llamadas a Google Fonts."] },
      { h: "Tus derechos", p: ["Puedes pedir acceso a tus datos, corregirlos, borrarlos u oponerte a su uso, escribiendo a ", mail, ". También puedes reclamar ante una autoridad de protección de datos, como Datatilsynet en Dinamarca o la de tu país."] },
    ],
  },
  en: {
    title: "Privacy",
    updated: "Last updated December 17, 2026",
    back: "← Back to the homepage",
    cookies: "Cookie settings",
    short: "This site counts visits with Google Analytics and receives the messages you send through the contact form. In Europe, analytics only runs after you accept. No ads, nothing sold.",
    sections: [
      { h: "Who's responsible", p: ["Cabargas Solutions & Consulting, run by Felipe Cabargas, decides what data is collected on cabargas.consulting. For anything about your data, email ", mail, "."] },
      { h: "Contact form", p: ["If you write to us, we receive your name, email and message. The form sends them through Web3Forms (", link(WEB3FORMS_PRIVACY, "its privacy policy"), ") to our inbox. To keep bots out it uses hCaptcha (", link(HCAPTCHA_PRIVACY, "its privacy policy"), "), which loads only once you start filling in the form and checks technical data from your browser. We use your details only to reply, and keep them for as long as the conversation or a possible working relationship lasts."] },
      { h: "Analytics", p: ["When analytics is on, Google Analytics 4 records the pages you view, the site that sent you here, your rough location (country and city, worked out from your IP address, which Google Analytics doesn't store), your device, browser and language, and simple interactions like scrolling and clicks on outbound links. Google signals and ad personalisation are off. It sets two cookies, _ga and _ga_LJBR3NCC0H, which last up to two years and are only set once analytics is on."] },
      { h: "Your choice", p: ["If you're in the EU or EEA, the UK or Switzerland, analytics stays off until you accept. Everywhere else it's on, and you can turn it off. You can change your mind any time with ", settings("Cookie settings"), " at the bottom of every page. Declining removes the analytics cookies."] },
      { h: "Legal basis", p: ["For analytics, your consent where the law requires it, including under the GDPR, and elsewhere our legitimate interest in understanding how the site is used. For the contact form, your request to get in touch."] },
      { h: "Providers and transfers", p: ["Google processes the analytics data for us under its ", link(GOOGLE_TERMS, "data processing terms"), ", and it may be processed in the United States under the EU-US Data Privacy Framework. Event data is kept for two months and user-level data for 14 months. GitHub Pages hosts the site and may log IP addresses for security (", link(GITHUB_PRIVACY, "privacy statement"), "). Fonts are served from this site, with no calls to Google Fonts."] },
      { h: "Your rights", p: ["You can ask to see, correct or delete your data, or object to its use, by emailing ", mail, ". You can also complain to a data protection authority, such as Datatilsynet in Denmark or the one where you live."] },
    ],
  },
  da: {
    title: "Privatliv",
    updated: "Senest opdateret 17. december 2026",
    back: "← Tilbage til forsiden",
    cookies: "Cookie-indstillinger",
    short: "Dette site tæller besøg med Google Analytics og modtager de beskeder, du sender via kontaktformularen. I Europa kører analytics kun, når du har accepteret. Ingen annoncer, intet bliver solgt.",
    sections: [
      { h: "Dataansvarlig", p: ["Cabargas Solutions & Consulting, drevet af Felipe Cabargas, bestemmer, hvilke data der indsamles på cabargas.consulting. Skriv til ", mail, " om alt, der handler om dine data."] },
      { h: "Kontaktformular", p: ["Når du skriver til os, modtager vi dit navn, din e-mail og din besked. Formularen sender dem via Web3Forms (", link(WEB3FORMS_PRIVACY, "deres privatlivspolitik"), ") til vores indbakke. For at holde bots ude bruger den hCaptcha (", link(HCAPTCHA_PRIVACY, "deres privatlivspolitik"), "), som først indlæses, når du begynder at udfylde formularen, og tjekker tekniske data fra din browser. Vi bruger kun dine oplysninger til at svare dig og gemmer dem, så længe samtalen eller et eventuelt samarbejde varer."] },
      { h: "Analytics", p: ["Når analytics er slået til, registrerer Google Analytics 4 de sider, du ser, hvilket site der sendte dig hertil, din omtrentlige placering (land og by, beregnet ud fra din IP-adresse, som Google Analytics ikke gemmer), din enhed, browser og dit sprog samt simple handlinger som scroll og klik på eksterne links. Google Signals og annoncetilpasning er slået fra. Der sættes to cookies, _ga og _ga_LJBR3NCC0H, som gælder i op til to år og kun sættes, når analytics er slået til."] },
      { h: "Dit valg", p: ["Er du i EU/EØS, Storbritannien eller Schweiz, er analytics slået fra, indtil du accepterer. Alle andre steder er det slået til, og du kan slå det fra. Du kan altid ændre dit valg under ", settings("Cookie-indstillinger"), " nederst på hver side. Afviser du, slettes analytics-cookies."] },
      { h: "Retsgrundlag", p: ["For analytics: dit samtykke, hvor loven kræver det, herunder efter GDPR, og ellers vores legitime interesse i at forstå, hvordan sitet bruges. For kontaktformularen: din henvendelse."] },
      { h: "Leverandører og overførsler", p: ["Google behandler analytics-data på vores vegne under sine ", link(GOOGLE_TERMS, "databehandlervilkår"), ", og de kan blive behandlet i USA under EU-US Data Privacy Framework. Hændelsesdata gemmes i to måneder og brugerdata i 14 måneder. GitHub Pages hoster sitet og kan logge IP-adresser af sikkerhedshensyn (", link(GITHUB_PRIVACY, "privatlivserklæring"), "). Skrifttyperne leveres fra dette site, uden kald til Google Fonts."] },
      { h: "Dine rettigheder", p: ["Du kan bede om indsigt i, rettelse eller sletning af dine data eller gøre indsigelse mod brugen ved at skrive til ", mail, ". Du kan også klage til Datatilsynet eller datatilsynet i dit land."] },
    ],
  },
};

export default function PrivacyPage() {
  const [lang, setLang] = useState<Lang>("es");
  useEffect(() => {
    const base = navigator.language.split("-")[0].toLowerCase();
    if (base === "da") setLang("da");
    else if (base === "es") setLang("es");
    else setLang("en");
  }, []);
  useEffect(() => { document.documentElement.lang = lang; document.title = `${COPY[lang].title} · Cabargas Solutions & Consulting`; }, [lang]);
  const c = COPY[lang];
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-12">
          <a href="/" className="text-sm text-[#0f2b4c] hover:underline">{c.back}</a>
          <div className="flex gap-1 text-xs">
            {(["es", "en", "da"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                className={`px-2.5 py-1 rounded ${lang === l ? "bg-[#0f2b4c] text-white" : "text-gray-500 hover:text-[#0f2b4c]"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <h1 className="font-display text-5xl font-bold text-[#0f2b4c] mb-3">{c.title}</h1>
        <p className="text-xs tracking-wide text-gray-500 mb-10">{c.updated}</p>
        <p className="text-lg leading-relaxed text-gray-800 mb-10">{c.short}</p>
        {c.sections.map((s) => (
          <section key={s.h} className="mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0f2b4c] mb-3">{s.h}</h2>
            <p className="leading-relaxed text-gray-700">{s.p.map((x, i) => <span key={i}>{x}</span>)}</p>
          </section>
        ))}
        <p className="mt-12 text-sm">{settings(c.cookies)}</p>
      </div>
    </main>
  );
}
