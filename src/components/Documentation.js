const copy = {
  pl: ["Pliki do pobrania", "Dokumentacja techniczna projektu w dwóch wersjach językowych. Kolejne materiały będą trafiać do tego zbioru.", "Dokumentacja Accedo · po polsku", "Dokumentacja Accedo · po angielsku", "Pobierz PDF"],
  en: ["Downloads", "The project’s technical documentation in Polish and English. Additional materials will be collected here.", "Accedo documentation · Polish", "Accedo documentation · English", "Download PDF"],
  de: ["Downloads", "Die technische Projektdokumentation auf Polnisch und Englisch. Weitere Materialien werden hier gesammelt.", "Accedo-Dokumentation · Polnisch", "Accedo-Dokumentation · Englisch", "PDF herunterladen"],
  fr: ["Téléchargements", "La documentation technique du projet en polonais et en anglais. Les prochains documents seront regroupés ici.", "Documentation Accedo · polonais", "Documentation Accedo · anglais", "Télécharger le PDF"],
  es: ["Descargas", "Documentación técnica del proyecto en polaco e inglés. Aquí se reunirán los próximos materiales.", "Documentación de Accedo · polaco", "Documentación de Accedo · inglés", "Descargar PDF"],
  "zh-Hans": ["下载资料", "项目技术文档提供波兰语和英语版本。后续资料也会集中放在这里。", "Accedo 文档 · 波兰语", "Accedo 文档 · 英语", "下载 PDF"],
  "zh-Hant": ["下載資料", "專案技術文件提供波蘭語與英語版本。後續資料也會集中放在這裡。", "Accedo 文件 · 波蘭語", "Accedo 文件 · 英語", "下載 PDF"],
  ko: ["자료 다운로드", "프로젝트 기술 문서의 폴란드어 및 영어 버전입니다. 추가 자료도 이곳에 모을 예정입니다.", "Accedo 문서 · 폴란드어", "Accedo 문서 · 영어", "PDF 다운로드"],
  ja: ["ダウンロード", "プロジェクトの技術資料をポーランド語と英語で公開しています。今後の資料もここにまとめます。", "Accedo 技術資料 · ポーランド語", "Accedo 技術資料 · 英語", "PDFをダウンロード"],
  ar: ["التنزيلات", "الوثائق التقنية للمشروع بالبولندية والإنجليزية. ستُجمع المواد الإضافية هنا.", "وثائق Accedo · البولندية", "وثائق Accedo · الإنجليزية", "تنزيل PDF"],
  th: ["ดาวน์โหลด", "เอกสารทางเทคนิคของโครงการมีทั้งภาษาโปแลนด์และภาษาอังกฤษ โดยจะรวบรวมเอกสารเพิ่มเติมไว้ที่นี่", "เอกสาร Accedo · ภาษาโปแลนด์", "เอกสาร Accedo · ภาษาอังกฤษ", "ดาวน์โหลด PDF"],
  ru: ["Файлы для скачивания", "Техническая документация проекта на польском и английском языках. Дополнительные материалы будут собираться здесь.", "Документация Accedo · польский", "Документация Accedo · английский", "Скачать PDF"],
};
const kickerCopy = {
  pl: "PLIKI PROJEKTU ACCEDO", en: "ACCEDO PROJECT FILES", de: "ACCEDO PROJEKTDATEIEN",
  fr: "FICHIERS DU PROJET ACCEDO", es: "ARCHIVOS DEL PROYECTO ACCEDO", "zh-Hans": "ACCEDO 项目文件",
  "zh-Hant": "ACCEDO 專案檔案", ko: "ACCEDO 프로젝트 파일", ja: "ACCEDO プロジェクト資料",
  ar: "ملفات مشروع ACCEDO", th: "ไฟล์โครงการ ACCEDO", ru: "ФАЙЛЫ ПРОЕКТА ACCEDO",
};

export default function Documentation({ lang, assets }) {
  const [title, description, polishLabel, englishLabel, downloadLabel] = copy[lang] || copy.en;
  const files = [
    ["PL", "pl", polishLabel, "Accedo-v5.0-PL.pdf"],
    ["EN", "en", englishLabel, "Accedo-v5.0-EN.pdf"],
  ];

  return (
    <section id="downloads" className="section downloads-section" aria-labelledby="downloads-title">
      <div className="wrap downloads-inner">
        <div className="downloads-heading" data-reveal>
          <p className="downloads-kicker">{kickerCopy[lang] || kickerCopy.en}</p>
          <h2 id="downloads-title">{title}</h2>
          <p>{description}</p>
        </div>
        <div className="download-list">
          {files.map(([code, language, label, file]) => (
            <a className="download-file" key={code} lang={language} href={assets + "docs/" + file} download>
              <span className="file-type" aria-hidden="true">PDF</span>
              <span className="file-copy"><strong>{label}</strong><small>v5.0 · {code}</small></span>
              <span className="download-action">{downloadLabel}<span aria-hidden="true">↓</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
