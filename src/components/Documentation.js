const copy = {
  pl: ["Dokumentacja techniczna", "Jak elektrody EKG, moduł ESP32 i aplikacja VR współpracują podczas sesji? Dokumentacja zawiera schematy połączeń, zdjęcia prototypu, opis scenariuszy i plany rozwoju.", ["Budowa prototypu i dobór elementów", "Rejestracja sygnałów z czujników podczas ćwiczenia", "Scenariusze VR, schematy oraz dalsze kierunki prac"]],
  en: ["Technical documentation", "How do the ECG electrodes, ESP32 module and VR application work together during a session? Explore wiring diagrams, prototype photos, training scenarios and development plans.", ["Prototype construction and component selection", "Sensor signal recording during an exercise", "VR scenarios, wiring diagrams and next steps"]],
  de: ["Technische Dokumentation", "Schaltpläne, Fotos des Prototyps, VR-Trainingsszenarien und Entwicklungspläne.", ["Aufbau des Prototyps und Bauteile", "Aufzeichnung von Sensorsignalen während der Übung", "VR-Szenarien, Schaltpläne und nächste Schritte"]],
  fr: ["Documentation technique", "Schémas de câblage, photos du prototype, scénarios de formation en réalité virtuelle et perspectives de développement.", ["Construction du prototype et choix des composants", "Enregistrement des signaux des capteurs pendant l’exercice", "Scénarios VR, schémas et prochaines étapes"]],
  es: ["Documentación técnica", "Diagramas de conexiones, fotos del prototipo, escenarios de formación en realidad virtual y planes de desarrollo.", ["Construcción del prototipo y selección de componentes", "Registro de señales de sensores durante el ejercicio", "Escenarios VR, esquemas y próximos pasos"]],
  "zh-Hans": ["技术文档", "查看接线图、原型照片、虚拟现实训练场景和开发计划。", ["原型结构与元件选择", "练习过程中的传感器信号记录", "VR 场景、电路图与后续计划"]],
  "zh-Hant": ["技術文件", "查看接線圖、原型照片、虛擬實境訓練情境及開發計畫。", ["原型結構與元件選擇", "練習過程中的感測器訊號記錄", "VR 情境、電路圖與後續計畫"]],
  ja: ["技術資料", "配線図、試作機の写真、VR研修シナリオ、今後の開発計画を掲載しています。", ["試作機の構成と部品選定", "練習中のセンサー信号の記録", "VRシナリオ、配線図、今後の計画"]],
  ko: ["기술 문서", "배선도, 시제품 사진, VR 훈련 시나리오 및 개발 계획을 확인하세요.", ["시제품 구성과 부품 선정", "훈련 중 센서 신호 기록", "VR 시나리오, 배선도 및 다음 단계"]],
  ar: ["الوثائق التقنية", "مخططات التوصيل وصور النموذج الأولي وسيناريوهات التدريب بالواقع الافتراضي وخطط التطوير.", ["بنية النموذج الأولي واختيار المكونات", "تسجيل إشارات المستشعرات أثناء التمرين", "سيناريوهات الواقع الافتراضي والمخططات والخطوات التالية"]],
  th: ["เอกสารทางเทคนิค", "แผนผังการเชื่อมต่อ ภาพถ่ายต้นแบบ สถานการณ์ฝึกในโลกเสมือนจริง และแผนการพัฒนา", ["โครงสร้างต้นแบบและการเลือกอุปกรณ์", "การบันทึกสัญญาณจากเซนเซอร์ระหว่างการฝึก", "สถานการณ์ VR แผนผังการเชื่อมต่อ และขั้นตอนถัดไป"]],
  ru: ["Техническая документация", "Схемы подключения, фотографии прототипа, учебные сценарии VR и планы развития.", ["Конструкция прототипа и выбор компонентов", "Запись сигналов датчиков во время упражнения", "Сценарии VR, схемы и дальнейшие шаги"]]
};

export default function Documentation({ lang, assets }) {
  const [title, description, highlights] = copy[lang] || copy.en;
  return (
    <section id="documentation" className="section documentation" aria-labelledby="documentation-title">
      <div className="wrap documentation-inner">
        <img loading="lazy" width="576" height="768" src={assets + "docs/prototype.jpg"} alt="" />
        <div>
          <h2 id="documentation-title" data-reveal>{title}</h2>
          <p>{description}</p>
          <ul className="documentation-highlights">
            {highlights.map(item => <li key={item}>{item}</li>)}
          </ul>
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
