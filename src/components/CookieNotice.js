import { useEffect, useState } from "react";

const copy = {
  pl: { title: "Informacja o cookies", body: "Strona nie używa cookies analitycznych ani reklamowych. Zapamiętujemy wybrany język w pamięci przeglądarki. Zamknięcie tego komunikatu również zostanie zapamiętane na tym urządzeniu.", close: "Rozumiem", details: "Więcej informacji" },
  en: { title: "Cookie information", body: "This site does not use analytics or advertising cookies. Your language choice is stored in browser storage. Dismissing this notice is also remembered on this device.", close: "Got it", details: "More information" },
  de: { title: "Informationen zu Cookies", body: "Diese Website verwendet keine Analyse- oder Werbe-Cookies. Die Sprachauswahl wird im Browserspeicher gespeichert. Auch das Schließen dieses Hinweises wird auf diesem Gerät gespeichert.", close: "Verstanden", details: "Weitere Informationen" },
  fr: { title: "Informations sur les cookies", body: "Ce site n’utilise pas de cookies publicitaires ou analytiques. La langue choisie est enregistrée dans le navigateur. La fermeture de ce message est également mémorisée sur cet appareil.", close: "Compris", details: "En savoir plus" },
  es: { title: "Información sobre cookies", body: "Este sitio no utiliza cookies analíticas ni publicitarias. El idioma elegido se guarda en el navegador. El cierre de este aviso también se recuerda en este dispositivo.", close: "Entendido", details: "Más información" },
  "zh-Hans": { title: "Cookie 信息", body: "本网站不使用分析或广告 Cookie。语言选择会保存在浏览器中。关闭此提示也会记录在此设备上。", close: "知道了", details: "更多信息" },
  "zh-Hant": { title: "Cookie 資訊", body: "本網站不使用分析或廣告 Cookie。語言選擇會儲存在瀏覽器中。關閉此提示也會記錄在此裝置上。", close: "知道了", details: "更多資訊" },
  ko: { title: "쿠키 안내", body: "이 사이트는 분석 또는 광고 쿠키를 사용하지 않습니다. 선택한 언어는 브라우저 저장소에 저장됩니다. 이 안내를 닫은 기록도 이 기기에 저장됩니다.", close: "확인", details: "자세히 보기" },
  ja: { title: "Cookieについて", body: "このサイトでは分析用・広告用Cookieを使用しません。選択した言語はブラウザーの保存領域に保存されます。この案内を閉じたこともこの端末に記録されます。", close: "確認しました", details: "詳細を見る" },
  ar: { title: "معلومات ملفات تعريف الارتباط", body: "لا يستخدم هذا الموقع ملفات تعريف ارتباط للتحليلات أو الإعلانات. يتم حفظ اللغة المختارة في مساحة تخزين المتصفح، كما يتم تذكّر إغلاق هذا الإشعار على هذا الجهاز.", close: "حسنًا", details: "مزيد من المعلومات" },
  th: { title: "ข้อมูลคุกกี้", body: "เว็บไซต์นี้ไม่ใช้คุกกี้เพื่อการวิเคราะห์หรือโฆษณา ภาษาที่เลือกจะถูกบันทึกไว้ในพื้นที่จัดเก็บของเบราว์เซอร์ และการปิดข้อความนี้จะถูกจดจำบนอุปกรณ์นี้ด้วย", close: "รับทราบ", details: "ข้อมูลเพิ่มเติม" },
  ru: { title: "Информация о cookie", body: "Сайт не использует аналитические или рекламные cookie. Выбранный язык сохраняется в хранилище браузера. Закрытие этого уведомления также запоминается на устройстве.", close: "Понятно", details: "Подробнее" },
};

const storageKey = "accedo-cookie-notice-seen";

export default function CookieNotice({ language }) {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const text = copy[language] || copy.en;

  useEffect(() => {
    try { setVisible(localStorage.getItem(storageKey) !== "true"); }
    catch { setVisible(true); }
  }, []);

  function dismiss() {
    try { localStorage.setItem(storageKey, "true"); }
    catch { /* The notice still closes for this visit when storage is blocked. */ }
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <aside className="cookie-notice" aria-labelledby="cookie-notice-title" role="dialog" aria-modal="false">
      <button className="cookie-dismiss" type="button" aria-label={text.close} onClick={dismiss}>×</button>
      <h2 id="cookie-notice-title">{text.title}</h2>
      <p>{text.body}</p>
      {expanded && <p className="cookie-extra">Jeśli w przyszłości dodamy narzędzia zewnętrzne lub cookies, podamy ich cel i sposób zarządzania tutaj.</p>}
      <div className="cookie-actions">
        <button className="button button-accent" type="button" onClick={dismiss}>{text.close}</button>
        <button className="text-link" type="button" onClick={() => setExpanded(value => !value)}>{expanded ? text.close : text.details}</button>
      </div>
    </aside>
  );
}
