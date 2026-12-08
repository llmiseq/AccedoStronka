import { useEffect, useState } from "react";
import Header from "./components/Header";
import SignalField from "./components/SignalField";
import PageEffects from "./components/PageEffects";
import AccessibilityWidget from "./components/AccessibilityWidget";
import CookieNotice from "./components/CookieNotice";
import GoogleAnalytics from "./components/GoogleAnalytics";
import EducationSection from "./components/EducationSection";
import PrototypeGallery from "./components/PrototypeGallery";
import Documentation from "./components/Documentation";
import privacyCopy from "./i18n/privacy";
import messages, { detectLanguage } from "./i18n/showcase";
import experienceFor from "./i18n/experience";
import education from "./i18n/education";
import modulesFor from "./i18n/modules";
import { detailsFor } from "./i18n/details";
import { translations } from "./i18n/translations";
import { openConsentSettingsEvent } from "./analyticsConsent";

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
const socialProfiles = {
  "Jakub Michalik": [
    { network: "LinkedIn", url: "https://www.linkedin.com/in/jakub-michalik-07b7513a0/" },
    { network: "GitHub", url: "https://github.com/llmiseq" },
  ],
  "Kryspin Wilczyński": [
    { network: "LinkedIn", url: "https://www.linkedin.com/in/kryspin-wilczy%C5%84ski-a1004639a/" },
    { network: "GitHub", url: "https://github.com/Bokisii" },
  ],
  "Oskar Gala": [
    { network: "GitHub", url: "https://github.com/RedDuo" },
  ],
};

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

function TeamSocials({ member }) {
  const profiles = socialProfiles[member.name];
  if (!profiles) return null;

  return (
    <div className="team-socials" aria-label={`${member.name} profile links`}>
      {profiles.map(({ network, url }) => (
        <a href={url} key={network} target="_blank" rel="noreferrer" aria-label={`${member.name} on ${network}`}>
          {network === "LinkedIn" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.5V11h.1a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5v5.9h-3.7v-5.2c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.3H9.2v-11Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.3 11.3 0 0 0-3.6 22c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.4.8 1 .8 2v3.4c0 .3.2.7.8.6A11.3 11.3 0 0 0 12 .8Z" /></svg>
          )}
        </a>
      ))}
    </div>
  );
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
  const privacy = privacyCopy[lang] || privacyCopy.en;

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
      <AccessibilityWidget language={lang} />
      <GoogleAnalytics />
      <CookieNotice language={lang} />
      <Header text={text} labels={labels} language={language} setLanguage={setLanguage} />
      <main className={paused ? "site-main motion-paused" : "site-main"}>
        <section id="hero" className="hero">
          <div className="hero-space" aria-hidden="true">
            <span className="space-word">ACCEDO</span>
            <svg className="space-stars" viewBox="0 0 1000 500" preserveAspectRatio="none">
              <g fill="currentColor">
                <circle cx="85" cy="68" r="1.4"/><circle cx="190" cy="145" r="1"/><circle cx="314" cy="54" r="1.2"/>
                <circle cx="441" cy="106" r="1"/><circle cx="565" cy="52" r="1.5"/><circle cx="708" cy="132" r="1"/>
                <circle cx="844" cy="62" r="1.3"/><circle cx="932" cy="167" r="1"/><circle cx="118" cy="338" r="1"/>
                <circle cx="292" cy="264" r="1.2"/><circle cx="493" cy="392" r="1"/><circle cx="648" cy="286" r="1.4"/>
                <circle cx="826" cy="375" r="1"/><circle cx="946" cy="302" r="1.2"/>
              </g>
            </svg>
          </div>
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
          <svg className="technology-backdrop scenario-tech-backdrop" viewBox="0 0 1200 620" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M600 200 0 620M600 200 120 620M600 200 240 620M600 200 360 620M600 200 480 620M600 200 600 620M600 200 720 620M600 200 840 620M600 200 960 620M600 200 1080 620M600 200 1200 620" />
              <path d="M0 270H1200M0 330H1200M0 405H1200M0 500H1200M0 610H1200" />
              <ellipse cx="600" cy="235" rx="420" ry="150" />
              <ellipse cx="600" cy="235" rx="300" ry="106" />
            </g>
            <g fill="currentColor"><circle cx="600" cy="200" r="4"/><circle cx="900" cy="240" r="3"/><circle cx="380" cy="180" r="3"/></g>
          </svg>
          <canvas className="scenario-backdrop" aria-hidden="true" />
          <div className="wrap scenario-layout">
            <div className="scenario-intro" data-reveal>
              <h2>{experience.title}</h2>
              <p>{experience.intro}</p>
            </div>
            <div className="scenario-grid" style={{ "--scenario-count": experience.topics.length }}>
              {experience.topics.map(({ title, description }, index) => (
                <article key={title} data-scroll-step data-step-index={String(index + 1).padStart(2, "0")} data-reveal data-scroll-motion>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="technology" className="section technology-section">
          <svg className="technology-backdrop" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M80 300H340C390 300 390 220 450 220H650C710 220 710 340 770 340H1120" />
              <path d="M80 318H325C385 318 405 238 460 238H640C695 238 720 358 785 358H1120" opacity=".55" />
              <rect x="160" y="246" width="130" height="84" rx="25" />
              <path d="M183 246 196 224H254L267 246M182 330 194 347H256L268 330" />
              <rect x="515" y="169" width="108" height="102" rx="12" />
              <path d="M537 198H600M537 218H590M537 238H576" />
              <rect x="900" y="286" width="108" height="112" rx="12" />
              <path d="M923 316H985M923 337H985M923 358H971" />
              <circle cx="450" cy="229" r="8" /><circle cx="770" cy="349" r="8" />
            </g>
            <g fill="currentColor"><circle cx="80" cy="309" r="5"/><circle cx="1120" cy="349" r="5"/></g>
          </svg>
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
        <PrototypeGallery assets={assets} labels={labels} experience={experience} />

        <section id="team" className="section people">
          <div className="wrap">
            <h2 data-reveal>{text.ourTeam}</h2>
            <ul className="people-list">
              {project.team.members.map(member => (
                <li className="team-card" key={member.email} data-reveal>
                  <a className="team-email" href={`mailto:${member.email}`}>
                    <strong>{member.name}</strong><span><bdi>{member.email}</bdi><Arrow /></span>
                  </a>
                  <TeamSocials member={member} />
                </li>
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
                <div className="institution-cards">
                {project.institutions.items.map((institution, index) => (
                  <a className={`institution-card${index === 0 ? " institution-card-featured" : ""}`} href={institution.url} key={institution.url} data-reveal>
                    <span className="institution-card-logo">
                      <img className={index === 0 ? "institution-logo-school" : "institution-logo-university"} src={assets + ["sobieski.png", "us_logo.png"][index]} alt="" loading="lazy" />
                    </span>
                    <span className="institution-card-copy">
                      <strong>{text.institutions?.[index] || institution.name}</strong>
                      <span>{institution.desc}</span>
                      <small>{institution.location}</small>
                    </span>
                    <Arrow />
                  </a>
                ))}
                </div>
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
            <div className="sponsor-heading">
              <p className="sponsor-eyebrow">{text.sponsorKicker}</p>
              <h2>{text.sponsors}</h2>
              <p>{text.sponsorLead}</p>
            </div>
            <a className="sponsor-contact" href={`mailto:${school.email}?subject=${encodeURIComponent("Zapytanie o sponsoring projektu Accedo")}`}>{text.sponsorship}<Arrow /></a>
          </div>
        </section>

        <Documentation lang={lang} assets={assets} />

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
              <p><strong>Adres:</strong> ul. Harcerska 12, 44-335 Jastrzębie-Zdrój</p>
              {school.phones.map(phone => (
                <p key={phone.value}><strong>{phone.label}:</strong> <a href={`tel:${phone.value}`}><bdi>{phone.display}</bdi></a></p>
              ))}
              <dl>
                {school.records.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>
                ))}
              </dl>
            </details>
          </div>
        </div>
        <div className="wrap privacy-note" lang={lang}>
          <details>
            <summary>{privacy.title}</summary>
            <p>{privacy.body}</p>
            <button className="privacy-settings" type="button" onClick={() => window.dispatchEvent(new Event(openConsentSettingsEvent))}>{privacy.manage}</button>
          </details>
        </div>
        <div className="wrap"><p className="site-credit">{text.siteCredit} <bdi>Jakub Michalik</bdi></p></div>
      </footer>
    </>
  );
}
