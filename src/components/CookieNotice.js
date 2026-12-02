import { useEffect, useState } from "react";
import { analyticsConsentKey, openConsentSettingsEvent, setAnalyticsConsent } from "../analyticsConsent";

const copy = {
  pl: { title: "Twoja prywatność ma znaczenie", body: "Chcemy sprawdzić, które części Accedo są najbardziej przydatne. Google Analytics 4 pomaga nam mierzyć ogólny ruch na stronie. Analityka uruchomi się tylko wtedy, gdy wyrazisz zgodę.", extra: "Po zgodzie Google może zapisać identyfikatory cookies i otrzymywać informacje o korzystaniu z tej strony. Nie wysyłamy danych wpisywanych w formularzach. Wybór możesz zmienić w sekcji Prywatność i pliki cookies w stopce.", accept: "Zgadzam się na analitykę", reject: "Odrzuć analitykę", details: "Jak to działa", hide: "Ukryj szczegóły" },
  en: { title: "Your privacy matters", body: "We would like to understand which parts of Accedo are most useful. Google Analytics 4 helps us measure overall site traffic. Analytics will run only if you give consent.", extra: "After consent, Google may store cookie identifiers and receive information about how this site is used. We do not send information entered in forms. You can change your choice in Privacy and cookies in the footer.", accept: "Allow analytics", reject: "Reject analytics", details: "How it works", hide: "Hide details" },
  de: { title: "Ihre Privatsphäre ist wichtig", body: "Wir möchten erfahren, welche Bereiche von Accedo besonders hilfreich sind. Google Analytics 4 hilft uns, die allgemeine Nutzung der Website zu messen. Die Analyse startet nur mit Ihrer Zustimmung.", extra: "Nach Ihrer Zustimmung kann Google Cookie-Kennungen speichern und Informationen zur Nutzung dieser Website erhalten. Formulareingaben werden nicht übermittelt. Sie können Ihre Auswahl im Abschnitt Datenschutz und Cookies in der Fußzeile ändern.", accept: "Analyse erlauben", reject: "Nur notwendige", details: "So funktioniert es", hide: "Details ausblenden" },
  fr: { title: "Votre vie privée compte", body: "Nous aimerions savoir quelles parties d’Accedo sont les plus utiles. Google Analytics 4 nous aide à mesurer la fréquentation générale du site. L’analyse ne démarre qu’avec votre accord.", extra: "Après votre accord, Google peut enregistrer des identifiants de cookies et recevoir des informations sur l’utilisation du site. Les données saisies dans les formulaires ne sont pas envoyées. Vous pouvez modifier votre choix dans Confidentialité et cookies, en bas de page.", accept: "Autoriser l’analyse", reject: "Nécessaires uniquement", details: "Comment ça marche", hide: "Masquer les détails" },
  es: { title: "Tu privacidad importa", body: "Queremos saber qué partes de Accedo resultan más útiles. Google Analytics 4 nos ayuda a medir el tráfico general del sitio. La analítica solo se activará si das tu consentimiento.", extra: "Tras aceptar, Google puede guardar identificadores de cookies y recibir información sobre el uso del sitio. No enviamos los datos introducidos en formularios. Puedes cambiar tu elección en Privacidad y cookies, al pie de página.", accept: "Permitir analítica", reject: "Solo necesarias", details: "Cómo funciona", hide: "Ocultar detalles" },
  "zh-Hans": { title: "您的隐私很重要", body: "我们希望了解 Accedo 哪些部分最有帮助。Google Analytics 4 可帮助我们统计网站整体访问情况。只有在您同意后，分析功能才会启用。", extra: "同意后，Google 可能会保存 Cookie 标识符并接收有关网站使用情况的信息。我们不会发送您在表单中填写的内容。您可以在页脚的“隐私与 Cookie”中更改选择。", accept: "同意使用分析", reject: "仅必要功能", details: "工作方式", hide: "隐藏详情" },
  "zh-Hant": { title: "您的隱私很重要", body: "我們希望了解 Accedo 哪些部分最有幫助。Google Analytics 4 可協助我們統計網站整體流量。只有在您同意後，分析功能才會啟用。", extra: "同意後，Google 可能會儲存 Cookie 識別碼並接收網站使用資訊。我們不會傳送您在表單中輸入的內容。您可以在頁尾的「隱私與 Cookie」中變更選擇。", accept: "同意使用分析", reject: "僅必要功能", details: "運作方式", hide: "隱藏詳細資訊" },
  ko: { title: "개인정보는 중요합니다", body: "Accedo에서 어떤 부분이 가장 유용한지 알고 싶습니다. Google Analytics 4는 사이트의 전반적인 방문을 측정하는 데 도움이 됩니다. 동의한 경우에만 분석 기능이 실행됩니다.", extra: "동의 후 Google은 쿠키 식별자를 저장하고 사이트 이용 정보를 받을 수 있습니다. 양식에 입력한 내용은 전송하지 않습니다. 푸터의 개인정보 및 쿠키 항목에서 선택을 변경할 수 있습니다.", accept: "분석 허용", reject: "필수 항목만", details: "작동 방식", hide: "세부정보 숨기기" },
  ja: { title: "プライバシーを大切にします", body: "Accedoのどの部分が役立っているかを知るため、Google Analytics 4でサイト全体の利用状況を測定します。分析機能は同意いただいた場合にのみ動作します。", extra: "同意後、GoogleがCookie識別子を保存し、サイトの利用情報を受け取る場合があります。フォームに入力した内容は送信しません。選択はフッターの「プライバシーとCookie」から変更できます。", accept: "分析を許可", reject: "必須項目のみ", details: "仕組みを見る", hide: "詳細を隠す" },
  ar: { title: "خصوصيتك مهمة", body: "نرغب في معرفة الأجزاء الأكثر فائدة في Accedo. تساعدنا خدمة Google Analytics 4 على قياس الزيارات العامة للموقع. لن تعمل التحليلات إلا بعد موافقتك.", extra: "بعد الموافقة، قد تحفظ Google معرّفات ملفات تعريف الارتباط وتتلقى معلومات عن استخدام الموقع. لا نرسل المعلومات التي تُدخل في النماذج. يمكنك تغيير اختيارك من قسم الخصوصية وملفات تعريف الارتباط في أسفل الصفحة.", accept: "السماح بالتحليلات", reject: "الضرورية فقط", details: "كيف يعمل ذلك", hide: "إخفاء التفاصيل" },
  th: { title: "ความเป็นส่วนตัวของคุณสำคัญ", body: "เราอยากทราบว่าส่วนใดของ Accedo มีประโยชน์มากที่สุด Google Analytics 4 ช่วยวัดจำนวนการเข้าชมเว็บไซต์โดยรวม ระบบวิเคราะห์จะทำงานเมื่อคุณยินยอมเท่านั้น", extra: "หลังจากยินยอม Google อาจบันทึกตัวระบุคุกกี้และรับข้อมูลการใช้งานเว็บไซต์ เราจะไม่ส่งข้อมูลที่กรอกในแบบฟอร์ม คุณเปลี่ยนตัวเลือกได้ที่หัวข้อความเป็นส่วนตัวและคุกกี้ท้ายหน้า", accept: "อนุญาตการวิเคราะห์", reject: "เฉพาะที่จำเป็น", details: "ดูวิธีการทำงาน", hide: "ซ่อนรายละเอียด" },
  ru: { title: "Ваша конфиденциальность важна", body: "Мы хотим понять, какие разделы Accedo наиболее полезны. Google Analytics 4 помогает измерять общую посещаемость сайта. Аналитика включится только с вашего согласия.", extra: "После согласия Google может сохранять идентификаторы cookie и получать сведения об использовании сайта. Данные, введённые в формы, не отправляются. Вы можете изменить выбор в разделе «Конфиденциальность и файлы cookie» внизу страницы.", accept: "Разрешить аналитику", reject: "Только необходимое", details: "Как это работает", hide: "Скрыть подробности" },
};

export default function CookieNotice({ language }) {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const text = copy[language] || copy.en;

  useEffect(() => {
    const refresh = () => {
      try { setVisible(localStorage.getItem(analyticsConsentKey) === null); }
      catch { setVisible(true); }
    };
    const openSettings = () => setVisible(true);
    refresh();
    window.addEventListener(openConsentSettingsEvent, openSettings);
    return () => window.removeEventListener(openConsentSettingsEvent, openSettings);
  }, []);

  function choose(value) {
    setAnalyticsConsent(value);
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <aside className="cookie-notice" aria-labelledby="cookie-notice-title" role="dialog" aria-modal="false">
      <h2 id="cookie-notice-title">{text.title}</h2>
      <p>{text.body}</p>
      {expanded && <p className="cookie-extra">{text.extra}</p>}
      <div className="cookie-actions">
        <button className="button button-accent" type="button" onClick={() => choose("granted")}>{text.accept}</button>
        <button className="button cookie-reject" type="button" onClick={() => choose("denied")}>{text.reject}</button>
      </div>
      <button className="text-link cookie-details" type="button" onClick={() => setExpanded(value => !value)}>{expanded ? text.hide : text.details}</button>
    </aside>
  );
}
