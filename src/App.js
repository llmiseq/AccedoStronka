import { useEffect, useState } from "react";
import Header from "./components/Header";
import SignalField from "./components/SignalField";
import PageEffects from "./components/PageEffects";
import EducationSection from "./components/EducationSection";
import PrototypeGallery from "./components/PrototypeGallery";
import Documentation from "./components/Documentation";
import Recognition from "./components/Recognition";
import messages, { detectLanguage } from "./i18n/showcase";
import experienceFor from "./i18n/experience";
import education from "./i18n/education";
import modulesFor from "./i18n/modules";
import { detailsFor } from "./i18n/details";
import { translations } from "./i18n/translations";

const assets = `${process.env.PUBLIC_URL}/assets/`;
const school = {
  name: "Zespół Szkół nr 6 im. Króla Jana III Sobieskiego",
  url: "https://zs6sobieski.pl",
  article: "https://zs6sobieski.pl/accedo-inny-w-edukacji/",
  email: "szkola@zs6sobieski.edu.pl",
  phones: [
    { label: "Tel./fax", display: "+48 32 471 72 64", value: "+48324717264" },
    { label: "Tel.", display: "+48 32 473 25 50", value: "+48324732550" },
  ],
  records: [
    ["e-Doręczenia", "AE:PL-73226-13803-GEDIS-31"],
    ["ePUAP", "/ZS6-JASTRZEBIE-ZDROJ/SkrytkaESP"],
    ["REGON", "000835408"],
    ["NIP", "633-18-20-220"],
  ],
};
const videoTitles = {
  pl: "Accedo w praktyce", en: "Accedo in practice", de: "Accedo in der Praxis",
  fr: "Accedo en pratique", es: "Accedo en la práctica", "zh-Hans": "Accedo 演示",
  "zh-Hant": "Accedo 示範", ko: "Accedo 시연", ja: "Accedoのデモ",
  ar: "عرض توضيحي لمشروع Accedo", th: "ชมการสาธิต Accedo", ru: "Accedo на практике",
};
const languageStorageKey = "accedo-language";
const translationKeys = { ja: "jp", "zh-Hans": "zh" };

// Add confirmed sponsors with their name, website and logo filename in public/assets.
const sponsors = [];

function deviceLanguage() {
  return detectLanguage([...(navigator.languages || []), navigator.language || ""]);
}

function savedLanguage() {
  try {
    const value = localStorage.getItem(languageStorageKey);
    return Object.hasOwn(messages, value) ? value : "auto";
  } catch {
    return "auto";
  }
}

function Arrow({ down = false }) {
  return <span aria-hidden="true" dir="ltr">{down ? "↓" : "↗"}</span>;
}

export default function App() {
  const [automaticLanguage, setAutomaticLanguage] = useState(deviceLanguage);
  const [language, setLanguage] = useState(savedLanguage);
  const lang = language === "auto" ? automaticLanguage : language;
  const [paused, setPaused] = useState(false);
  const text = messages[lang];
  const project = translations[translationKeys[lang] || lang] || translations.pl;
  const labels = detailsFor(lang);
  const modules = modulesFor(lang);
  const experience = experienceFor(lang);
  const mentors = [...project.supervisors.school, ...project.supervisors.academic];
  const contactEmail = project.team.members[0].email;

  useEffect(() => {
    const updateLanguage = () => setAutomaticLanguage(deviceLanguage());
    window.addEventListener("languagechange", updateLanguage);
    return () => window.removeEventListener("languagechange", updateLanguage);
  }, []);

  useEffect(() => {
    try {
      if (language === "auto") localStorage.removeItem(languageStorageKey);
      else localStorage.setItem(languageStorageKey, language);
    } catch {
      // The selection still works for this page when browser storage is blocked.
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `Accedo | ${text.title}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", text.lead);
  }, [lang, text]);

  return (
    <>
      <PageEffects language={lang} paused={paused} />
      <Header text={text} labels={labels} language={language} setLanguage={setLanguage} />
      <main className={paused ? "site-main motion-paused" : "site-main"}>
        <section id="hero" className="hero">
          <div className="hero-orbit" aria-hidden="true">
            <span className="orbit-ring orbit-ring-one" />
            <span className="orbit-ring orbit-ring-two" />
            <span className="orbit-node orbit-node-one" />
            <span className="orbit-node orbit-node-two" />
            <span className="orbit-node orbit-node-three" />
          </div>
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <h1>{text.title}</h1>
              <p>{text.lead}</p>
              <div className="hero-links">
                <a className="button button-accent" href="#about">{text.learn} <Arrow down /></a>
                <a className="text-link" href={school.article} lang="pl">Accedo na stronie szkoły <Arrow /></a>
              </div>
            </div>
            <div className="hero-figure">
              <div className="signal-panel">
                <SignalField paused={paused} />
                <button type="button" className="motion-button" aria-label={text.animation} aria-pressed={!paused} title={text.animation} onClick={() => setPaused(value => !value)}>
                  <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section practice">
          <div className="wrap practice-layout">
            <div data-reveal>
              <h2>{text.practice}</h2>
              <p>{text.description}</p>
            </div>
            <ol className="steps">
              {text.steps.map(step => <li key={step} data-reveal data-scroll-motion>{step}</li>)}
            </ol>
          </div>
        </section>

        <EducationSection id="purpose" content={education[lang].purpose} />

        <section id="scenarios" className="section scenario-section">
          <canvas className="scenario-backdrop" aria-hidden="true" />
          <div className="wrap scenario-layout">
            <div className="scenario-intro" data-reveal>
              <h2>{experience.title}</h2>
              <p>{experience.intro}</p>
            </div>
            <div className="scenario-grid">
              {experience.topics.map(({ title, description }) => (
                <article key={title} data-scroll-step data-reveal data-scroll-motion>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="technology" className="section technology-section">
          <div className="wrap">
            <h2 data-reveal>{labels.tech}</h2>
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 technology-grid">
              {modules.map(({ title, description }) => (
                <div className="col" key={title}>
                  <article data-reveal data-scroll-motion>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <EducationSection id="development" content={education[lang].development} />
        <Recognition lang={lang} sourceUrl={school.article} />

        <PrototypeGallery assets={assets} labels={labels} experience={experience} />
        <Documentation lang={lang} assets={assets} />

        <section id="team" className="section people">
          <div className="wrap">
            <h2 data-reveal>{text.ourTeam}</h2>
            <ul className="people-list">
              {project.team.members.map(member => (
                <li key={member.email} data-reveal><a href={`mailto:${member.email}`}>{member.name} <Arrow /></a></li>
              ))}
            </ul>
            <div className="support-grid">
              <section id="supervisors">
                <h3 data-reveal>{text.support}</h3>
                {mentors.map(({ name, role }, index) => (
                  <div className="support-row" key={name} data-reveal>
                    <strong>{name}</strong>
                    <p>{text.roles?.[index] || role}</p>
                  </div>
                ))}
              </section>
              <section id="institutions">
                <h3 data-reveal>{text.partners}</h3>
                {project.institutions.items.map((institution, index) => (
                  <a className="institution support-row" href={institution.url} key={institution.url} data-reveal>
                    <img src={assets + ["sobieski.png", "us_logo.png"][index]} alt="" loading="lazy" />
                    <strong>{text.institutions?.[index] || institution.name} <Arrow /></strong>
                  </a>
                ))}
              </section>
            </div>
          </div>
        </section>

        <section id="film" className="section film-section" aria-labelledby="film-title">
          <div className="wrap">
            <h2 id="film-title" data-reveal>{videoTitles[lang]}</h2>
            <video data-reveal className="project-film" lang="pl" aria-labelledby="film-title" controls playsInline preload="none" poster={assets + "accedo-film-poster.jpg"}>
              <source src={assets + "accedo-film.mp4"} type="video/mp4" />
            </video>
          </div>
        </section>

        <section id="sponsors" className="sponsor-strip">
          <div className="wrap sponsor-inner">
            <h2>{text.sponsors}</h2>
            {sponsors.length > 0 && (
              <ul className="sponsor-logos">
                {sponsors.map(({ name, url, logo }) => (
                  <li key={name}><a href={url}><img src={assets + logo} alt={name} loading="lazy" /></a></li>
                ))}
              </ul>
            )}
            <a className="text-link" href={`mailto:${contactEmail}`}>{text.sponsorship} <Arrow /></a>
          </div>
        </section>

      </main>
      <footer id="contact" className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <h2 data-reveal>{text.invitation}</h2>
            <h3 className="contact-team-title" data-reveal>{text.ourTeam}</h3>
            <ul className="contact-members">
              {project.team.members.map(member => (
                <li key={member.email} data-reveal>
                  <a href={`mailto:${member.email}`}>
                    <strong>{member.name}</strong><bdi>{member.email}</bdi><Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div lang="pl">
            <address className="school-contact" data-reveal>
              <a className="text-link" href={school.url}>{school.name} <Arrow /></a>
              <a className="school-email" href={`mailto:${school.email}`}><bdi>{school.email}</bdi></a>
            </address>
            <details className="school-records">
              <summary>Adres, telefony i dane urzędowe</summary>
              <p>ul. Harcerska 12, 44-335 Jastrzębie-Zdrój</p>
              {school.phones.map(phone => (
                <p key={phone.value}>{phone.label} <a href={`tel:${phone.value}`}><bdi>{phone.display}</bdi></a></p>
              ))}
              <dl>
                {school.records.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>
                ))}
              </dl>
            </details>
          </div>
        </div>
        <div className="wrap"><p className="site-credit">{text.siteCredit} <bdi>Jakub Michalik</bdi></p></div>
      </footer>
    </>
  );
}
