const copy = {
  pl: ["Dokumentacja techniczna", "Jak elektrody EKG, moduł ESP32 i aplikacja VR współpracują podczas sesji? Dokumentacja zawiera schematy połączeń, zdjęcia prototypu, opis scenariuszy i plany rozwoju."],
  en: ["Technical documentation", "How do the ECG electrodes, ESP32 module and VR application work together during a session? Explore wiring diagrams, prototype photos, training scenarios and development plans."],
  de: ["Technische Dokumentation", "Schaltpläne, Fotos des Prototyps, VR-Trainingsszenarien und Entwicklungspläne."],
  fr: ["Documentation technique", "Schémas de câblage, photos du prototype, scénarios de formation en réalité virtuelle et perspectives de développement."],
  es: ["Documentación técnica", "Diagramas de conexiones, fotos del prototipo, escenarios de formación en realidad virtual y planes de desarrollo."],
  "zh-Hans": ["技术文档", "查看接线图、原型照片、虚拟现实训练场景和开发计划。"],
  "zh-Hant": ["技術文件", "查看接線圖、原型照片、虛擬實境訓練情境及開發計畫。"],
  ja: ["技術資料", "配線図、試作機の写真、VR研修シナリオ、今後の開発計画を掲載しています。"],
  ko: ["기술 문서", "배선도, 시제품 사진, VR 훈련 시나리오 및 개발 계획을 확인하세요."],
  ar: ["الوثائق التقنية", "مخططات التوصيل وصور النموذج الأولي وسيناريوهات التدريب بالواقع الافتراضي وخطط التطوير."],
  th: ["เอกสารทางเทคนิค", "แผนผังการเชื่อมต่อ ภาพถ่ายต้นแบบ สถานการณ์ฝึกในโลกเสมือนจริง และแผนการพัฒนา"],
  ru: ["Техническая документация", "Схемы подключения, фотографии прототипа, учебные сценарии VR и планы развития."]
};

export default function Documentation({ lang, assets }) {
  const [title, description] = copy[lang] || copy.en;
  return (
    <section id="documentation" className="section documentation" aria-labelledby="documentation-title">
      <div className="wrap documentation-inner">
        <img loading="lazy" width="576" height="768" src={assets + "docs/prototype.jpg"} alt="" />
        <div>
          <h2 id="documentation-title" data-reveal>{title}</h2>
          <p>{description}</p>
          <div className="doc-downloads">
            {[["PL", "pl", "Pobierz po polsku"], ["EN", "en", "Download in English"]].map(([code, language, label]) => (
              <a key={code} lang={language} href={assets + "docs/Accedo-v5.0-" + code + ".pdf"} download>
                {label} <small>PDF · v5.0</small><span aria-hidden="true">↓</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
