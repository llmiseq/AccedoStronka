import systemFor from "./i18n/system";
import EducationSection from "./components/EducationSection";
import education from "./i18n/education";
import useSlideshow from "./components/useSlideshow";
import productFor from "./i18n/product";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import AccessibilityWidget from "./components/AccessibilityWidget";
import CookieNotice from "./components/CookieNotice";
import GoogleAnalytics from "./components/GoogleAnalytics";
import PrototypeGallery from "./components/PrototypeGallery";
import Documentation from "./components/Documentation";
import privacyCopy from "./i18n/privacy";
import messages, { detectLanguage } from "./i18n/showcase";
import experienceFor from "./i18n/experience";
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
  const [ios, setIos] = useState(true);
  const { current: frame, advance, toggle, playing, container } = useSlideshow(3);
  const screens = ios ? ["ios-home.png", "ios-sessions.png"] : ["sessions.png", "catalog.png"];
  const text = messages[lang];
  const project = translations[translationKeys[lang] || lang] || translations.pl;
  const labels = detailsFor(lang);
  const product = productFor(lang);
  const system = systemFor(lang, product.sensor);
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
      <AccessibilityWidget language={lang} />
      <GoogleAnalytics />
      <CookieNotice language={lang} />
      <Header text={{...text, sponsors: product.partners}} labels={labels} language={language} setLanguage={setLanguage} />
      <main className="site-main">
        <section id="hero" className="product-intro">
          <div className="wrap intro-grid">
            <div>
              <span className="overline"><i /> Accedo · VR</span>
              <h1>{text.title}</h1>
              <p>{text.lead}</p>
              <div className="intro-actions">
                <a className="button button-accent" href="#about">{text.learn} <Arrow down /></a>
                <a href="#film"><span aria-hidden="true">▷</span> {videoTitles[lang]}</a>
              </div>
            </div>
            <figure className="frames" ref={container}>
              <div className="frame-stack">
                {["support.png", "class.png", "response.png"].map((file, i) => (
                  <img key={file} className={frame === i ? "visible-frame" : ""} aria-hidden={frame !== i}
                    src={assets + file} alt={[labels.captions[6], text.classroom, product.scenarios[0]][i]} />
                ))}
                {playing && <i key={frame} className="frame-timer" />}
              </div>
              <figcaption>
                <span aria-live={playing ? "off" : "polite"}>0{frame + 1} / 03　{[labels.captions[6], labels.captions[1], product.scenarios[0]][frame]}</span>
                <button aria-label={experience.previous} onClick={() => advance(-1)}>←</button>
                <button aria-label={text.animation} aria-pressed={playing} onClick={toggle}>{playing ? "Ⅱ" : "▶"}</button>
                <button aria-label={experience.next} onClick={() => advance(1)}>→</button>
              </figcaption>
            </figure>
          </div>
        </section>
        <div className="wrap" id="about">
          <ol className="journey">
            {product.steps.map(([title], i) => <li key={title}><a href={"#stage-" + i}><b>0{i+1}</b>{title}</a></li>)}
          </ol>
        </div>
        <EducationSection id="purpose" content={education[lang].purpose} />
        <section id="scenarios" className="wrap section exercises">
          <h2>{experience.title}</h2>
          <div className="exercise-list">
            {[experience.sensory, ...product.scenarios].map((name, i) => (
              <article key={name}>
                <header>
                  <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><path d={[
                  "M3 14v4m5-9v14m5-19v24m6-20v16m5-13v10m5-7v4",
                  "M2 17h7l4-12 6 22 4-14 2 4h5",
                  "M11 28v-5l-5-1 2-6H4l4-6a10 10 0 1 1 16 11v7M15 12h8m-4-4v8",
                  "M5 9h22m-19 0 2 19h12l2-19M12 9V5h8v4m-6 5v9m4-9v9"
                ][i]} /></svg>
                  <h3>{name}</h3>
                </header>
                {product.prompts && <p>{product.prompts[i]}</p>}
                {i < 2 && <img loading="lazy" src={assets + (i ? "response.png" : "class.png")} alt="" />}
              </article>
            ))}
          </div>
        </section>
        <section id="technology" className="section training">
          <div className="wrap training-layout">
            <div>
              <span className="overline">iOS　/　Android　/　VR</span>
              <h2>{text.practice}</h2>
              {product.steps.map(([title, body], i) => (
                <article key={title} id={"stage-" + i}>
                  <h3><b>0{i+1}</b>{title}</h3><p>{body}</p>
                </article>
              ))}
            </div>
            <figure className="screens">
              <div className="platform-switch">
                <button aria-pressed={ios} onClick={() => setIos(true)}>iOS</button>
                <button aria-pressed={!ios} onClick={() => setIos(false)}>Android</button>
              </div>
              {screens.map((file, i) => (
                <a key={file} href={assets + file}>
                  <img src={assets + file} alt={ios ? ["iOS · Start", "iOS · " + text.practice][i] : "Android · " + product.steps[i ? 0 : 2][0]} loading="lazy" />
                </a>
              ))}
              <figcaption>Accedo　/　{ios ? "iOS" : "Android"} · PL</figcaption>
            </figure>
          </div>
          <div className="wrap system-overview">
            <div className="system-modules">
              {system.modules.map(([label, title, description]) => (
                <article key={label}>
                  <span className="overline">{label}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className="system-summary">
              <h2>{system.title}</h2>
              <p>{system.summary}</p>
            </div>
          </div>
        </section>
        <PrototypeGallery assets={assets} labels={labels} experience={experience} animation={text.animation} />

        <EducationSection id="development" content={education[lang].development} />
        <section id="team" className="section people">
          <div className="wrap">
            <h2>{text.ourTeam}</h2>
            <ul className="people-list">
              {project.team.members.map(member => (
                <li className="team-card" key={member.email}>
                  <a className="team-email" href={`mailto:${member.email}`}>
                    <strong>{member.name}</strong><span><bdi>{member.email}</bdi><Arrow /></span>
                  </a>
                  <TeamSocials member={member} />
                </li>
              ))}
            </ul>
            <div className="support-grid">
              <section id="supervisors">
                <h3>{text.support}</h3>
                {mentors.map(({ name, role }, index) => (
                  <div className="support-row" key={name}>
                    <strong>{name}</strong>
                    <p>{text.roles?.[index] || role}</p>
                  </div>
                ))}
              </section>
              <section id="institutions">
                <h3>{text.partners}</h3>
                <div className="institution-cards">
                {project.institutions.items.map((institution, index) => (
                  <a className={`institution-card${index === 0 ? " institution-card-featured" : ""}`} href={institution.url} key={institution.url}>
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
            <h2 id="film-title">{videoTitles[lang]}</h2>
            <video className="project-film" lang="pl" aria-labelledby="film-title" controls playsInline preload="none" poster={assets + "accedo-film-poster.jpg"}>
              <source src={assets + "accedo-film.mp4"} type="video/mp4" />
            </video>
          </div>
        </section>

        <section id="sponsors" className="sponsor-strip">
          <div className="wrap partner-area">
            <h2>{product.partners}</h2>
            <div className="partner-space">
              <a href="https://jzwik.pl/dlaczego-warto-pic-kranowke/" target="_blank" rel="noopener noreferrer">
                <img src={assets + "jzwik.svg"} alt="Wodociągi Jastrzębie-Zdrój · Piję wodę prosto z kranu" lang="pl" />
              </a>
              <a href="https://www.bielaszka.pl/" target="_blank" rel="noopener noreferrer">
                <img src={assets + "bielaszka.jpg"} alt="PTHU Bielaszka" />
              </a>
            </div>
            <a href={`mailto:${school.email}?subject=Accedo`}>{text.sponsorship} <Arrow /></a>
          </div>
        </section>

        <Documentation lang={lang} assets={assets} />

      </main>
      <footer id="contact" className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <h2>{text.invitation}</h2>
            <h3 className="contact-team-title">{text.ourTeam}</h3>
            <ul className="contact-members">
              {project.team.members.map(member => (
                <li key={member.email}>
                  <a href={`mailto:${member.email}`}>
                    <strong>{member.name}</strong><bdi>{member.email}</bdi><Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div lang="pl">
            <address className="school-contact">
              <a className="text-link" href={school.url}>{school.name} <Arrow /></a>
              <a className="school-email" href={`mailto:${school.email}`}><bdi>{school.email}</bdi></a>
            </address>
            <a className="text-link" href={school.article} lang="pl">Accedo na stronie szkoły <Arrow /></a>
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
