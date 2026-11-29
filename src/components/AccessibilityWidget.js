import { useEffect, useState } from "react";

const copy = {
  pl: { open: "Otwórz ustawienia dostępności", title: "Dostępność", close: "Zamknij", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "Wysoki kontrast", read: "Czytaj stronę na głos", stop: "Zatrzymaj czytanie", unsupported: "Ta przeglądarka nie obsługuje czytania na głos." },
  en: { open: "Open accessibility settings", title: "Accessibility", close: "Close", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "High contrast", read: "Read page aloud", stop: "Stop reading", unsupported: "Read aloud is not supported by this browser." },
  de: { open: "Einstellungen zur Barrierefreiheit öffnen", title: "Barrierefreiheit", close: "Schließen", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "Hoher Kontrast", read: "Seite vorlesen", stop: "Vorlesen beenden", unsupported: "Diese Funktion wird vom Browser nicht unterstützt." },
  fr: { open: "Ouvrir les réglages d’accessibilité", title: "Accessibilité", close: "Fermer", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "Contraste élevé", read: "Lire la page à voix haute", stop: "Arrêter la lecture", unsupported: "La lecture à voix haute n’est pas disponible." },
  es: { open: "Abrir ajustes de accesibilidad", title: "Accesibilidad", close: "Cerrar", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "Alto contraste", read: "Leer la página en voz alta", stop: "Detener lectura", unsupported: "El navegador no admite la lectura en voz alta." },
  "zh-Hans": { open: "打开无障碍设置", title: "无障碍", close: "关闭", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "高对比度", read: "朗读页面", stop: "停止朗读", unsupported: "此浏览器不支持朗读。" },
  "zh-Hant": { open: "開啟無障礙設定", title: "無障礙", close: "關閉", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "高對比", read: "朗讀頁面", stop: "停止朗讀", unsupported: "此瀏覽器不支援朗讀。" },
  ko: { open: "접근성 설정 열기", title: "접근성", close: "닫기", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "고대비", read: "페이지 소리 내어 읽기", stop: "읽기 중지", unsupported: "이 브라우저는 소리 내어 읽기를 지원하지 않습니다." },
  ja: { open: "アクセシビリティ設定を開く", title: "アクセシビリティ", close: "閉じる", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "高コントラスト", read: "ページを読み上げる", stop: "読み上げを停止", unsupported: "このブラウザーは読み上げに対応していません。" },
  ar: { open: "فتح إعدادات إمكانية الوصول", title: "إمكانية الوصول", close: "إغلاق", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "تباين مرتفع", read: "اقرأ الصفحة بصوت عالٍ", stop: "إيقاف القراءة", unsupported: "المتصفح لا يدعم القراءة الصوتية." },
  th: { open: "เปิดการตั้งค่าการเข้าถึง", title: "การเข้าถึง", close: "ปิด", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "ความคมชัดสูง", read: "อ่านหน้าเว็บออกเสียง", stop: "หยุดอ่าน", unsupported: "เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง" },
  ru: { open: "Открыть настройки доступности", title: "Доступность", close: "Закрыть", reset: "A", decrease: "A−", decreaseMore: "A−−", increase: "A+", increaseMore: "A++", contrast: "Высокая контрастность", read: "Прочитать страницу вслух", stop: "Остановить чтение", unsupported: "Браузер не поддерживает чтение вслух." },
};

const scaleNames = ["decreaseMore", "decrease", "reset", "increase", "increaseMore"];
const scaleValues = ["88%", "94%", "100%", "108%", "116%"];

export default function AccessibilityWidget({ language }) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(2);
  const [highContrast, setHighContrast] = useState(false);
  const [reading, setReading] = useState(false);
  const labels = copy[language] || copy.en;

  useEffect(() => {
    document.documentElement.style.setProperty("--text-scale", scaleValues[scale]);
    document.documentElement.classList.toggle("high-contrast", highContrast);
    return () => {
      document.documentElement.style.removeProperty("--text-scale");
      document.documentElement.classList.remove("high-contrast");
      window.speechSynthesis?.cancel();
    };
  }, [scale, highContrast]);

  function toggleReading() {
    if (reading) {
      window.speechSynthesis.cancel();
      setReading(false);
      return;
    }
    if (!("speechSynthesis" in window)) {
      window.alert(labels.unsupported);
      return;
    }
    const text = document.querySelector("main")?.innerText || document.body.innerText;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.onend = () => setReading(false);
    utterance.onerror = () => setReading(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setReading(true);
  }

  return (
    <div className="accessibility-widget">
      {open && <section className="accessibility-panel" aria-labelledby="accessibility-title">
        <div className="accessibility-heading"><h2 id="accessibility-title">{labels.title}</h2><button type="button" onClick={() => setOpen(false)} aria-label={labels.close}>×</button></div>
        <div className="text-scale-controls" role="group" aria-label={labels.title}>
          {scaleNames.map((name, index) => <button type="button" key={name} aria-pressed={scale === index} onClick={() => setScale(index)}>{labels[name]}</button>)}
        </div>
        <button className="accessibility-action" type="button" aria-pressed={highContrast} onClick={() => setHighContrast(value => !value)}>{labels.contrast}</button>
        <button className="accessibility-action" type="button" onClick={toggleReading}>{reading ? labels.stop : labels.read}</button>
      </section>}
      <button className="accessibility-trigger" type="button" aria-label={labels.open} aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M5 8.5h14M12 7v12m0-7-5 8m5-8 5 8"/></svg>
      </button>
    </div>
  );
}
