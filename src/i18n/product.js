const content = {
  pl: [
    "Nasi partnerzy", "Wybierz ćwiczenie", "Wejdź do klasy VR", "Omów przebieg sesji",
    "Reakcja na napad padaczkowy", "Reakcja na uraz głowy", "Segregacja odpadów",
    "W katalogu na telefonie wybierz scenariusz i utwórz sesję. Jeśli gogle nie wykryją sesji, wpisz w nich pięciocyfrowy kod. Adres serwera możesz też ustawić ręcznie.",
    "W goglach obserwujesz sytuację i podejmujesz decyzje. Na osi czasu w aplikacji pojawiają się zdarzenia z ćwiczenia i postępy w realizacji celów.",
    "W historii otwórz raport i zapisz własną refleksję. Wybierz moment z osi czasu i zapytaj asystenta AI, jak Twoja decyzja ma się do materiałów szkoleniowych.",
    "Opcjonalny moduł badawczy ESP32 zapisuje surowe sygnały z czujników. Można je omówić z prowadzącym. Do ćwiczenia wystarczą gogle i telefon."
  ],
  en: [
    "Our Partners", "Choose an exercise", "Enter the VR classroom", "Review the session",
    "Response to a seizure", "Response to a head injury", "Waste sorting",
    "Choose a scenario from the mobile catalogue and create a session. If the headset cannot find it, enter the five-digit code in VR. You can also set the server address manually.",
    "Observe the scene in the headset and decide how to respond. The app adds events to a timeline and tracks progress towards the exercise goals.",
    "Open a report from your history and record a reflection. Pick a moment on the timeline and ask the AI assistant how your decision relates to the training materials.",
    "The optional ESP32 research module records raw sensor signals for discussion with a trainer. You can complete the exercise with just a headset and phone."
  ],
  de: ["Unsere Partner","Übung wählen","Im VR-Klassenzimmer üben","Sitzung besprechen","Reaktion auf einen epileptischen Anfall","Reaktion auf eine Kopfverletzung","Mülltrennung","Im App-Katalog eine Übung wählen und eine Sitzung erstellen. Bei Bedarf den fünfstelligen Code in der VR-Brille eingeben oder die Serveradresse manuell einstellen.","In VR entscheiden, wie Sie reagieren. Die App zeigt Ereignisse auf einer Zeitleiste und den Fortschritt bei den Lernzielen.","Im Verlauf den Bericht öffnen, Gedanken notieren und einzelne Ereignisse mit dem KI-Assistenten anhand der Lernmaterialien besprechen.","Das optionale ESP32-Forschungsmodul zeichnet Rohsignale der Sensoren für die Nachbesprechung auf."],
  fr: ["Nos partenaires","Choisir un exercice","Entrer en classe virtuelle","Revenir sur la séance","Réagir à une crise d’épilepsie","Réagir à un traumatisme crânien","Tri des déchets","Choisissez un scénario dans le catalogue mobile et créez une séance. Au besoin, saisissez le code à cinq chiffres dans le casque ou configurez manuellement l’adresse du serveur.","Décidez comment réagir en VR. L’application affiche la chronologie des événements et la progression vers les objectifs.","Ouvrez un rapport dans l’historique, notez vos réflexions et discutez des événements avec l’assistant IA à partir des ressources pédagogiques.","Le module de recherche ESP32 facultatif enregistre les signaux bruts des capteurs pour le bilan."],
  es: ["Nuestros socios","Elige un ejercicio","Entra en el aula virtual","Revisa la sesión","Respuesta ante una crisis epiléptica","Respuesta ante una lesión en la cabeza","Separación de residuos","Elige un escenario del catálogo móvil y crea una sesión. Si hace falta, introduce el código de cinco cifras en el visor o configura la dirección del servidor manualmente.","Decide cómo actuar en VR. La aplicación muestra los eventos en una línea de tiempo y el progreso de los objetivos.","Abre el informe del historial, anota tus reflexiones y comenta los eventos con el asistente de IA a partir del material didáctico.","El módulo opcional de investigación ESP32 registra señales sin procesar para comentarlas con el formador."],
  "zh-Hans": ["合作伙伴","选择练习","进入虚拟教室","回顾训练","应对癫痫发作","应对头部受伤","垃圾分类","在手机目录中选择情境并创建训练。如有需要，在头显中输入五位数代码，也可以手动设置服务器地址。","在 VR 中做出决定。应用的时间线显示事件及目标进度。","从历史记录打开报告，写下反思，并与 AI 助手结合学习资料讨论训练中的事件。","可选的 ESP32 研究模块记录原始传感器信号，供课后讨论。"],
  "zh-Hant": ["合作夥伴","選擇練習","進入虛擬教室","回顧訓練","因應癲癇發作","因應頭部受傷","垃圾分類","從手機目錄選擇情境並建立訓練。必要時在頭戴裝置輸入五位數代碼，也能手動設定伺服器位址。","在 VR 中做出決定。應用程式的時間軸顯示事件及目標進度。","從歷史紀錄開啟報告，寫下反思，並與 AI 助理結合教材討論訓練中的事件。","選用的 ESP32 研究模組記錄原始感測器訊號，供課後討論。"],
  ko: ["협력 기관","연습 선택","VR 교실 입장","훈련 돌아보기","뇌전증 발작 대응","머리 부상 대응","쓰레기 분리배출","모바일 목록에서 연습을 선택하고 세션을 만듭니다. 필요하면 헤드셋에 다섯 자리 코드를 입력하거나 서버 주소를 직접 설정합니다.","VR에서 대응을 결정합니다. 앱에서 사건 타임라인과 목표 진행 상황을 확인합니다.","기록에서 보고서를 열고 소감을 적습니다. AI 도우미와 학습 자료를 바탕으로 훈련 장면을 논의합니다.","선택형 ESP32 연구 모듈은 검토용 센서 원시 신호를 기록합니다."],
  ja: ["パートナー","練習を選ぶ","VR教室に入る","練習を振り返る","てんかん発作への対応","頭部のけがへの対応","ごみの分別","スマホの一覧から練習を選び、セッションを作成します。必要に応じてヘッドセットで5桁のコードを入力し、サーバーアドレスも手動で設定できます。","VRで対応を選びます。アプリでは出来事のタイムラインと目標の進捗を確認できます。","履歴からレポートを開き、振り返りを記録します。教材を参考にAIアシスタントと各場面を検討できます。","任意の研究用ESP32モジュールは振り返り用にセンサーの生信号を記録します。"],
  ar: ["شركاؤنا","اختر تمرينًا","ادخل الصف الافتراضي","راجع الجلسة","التعامل مع نوبة صرع","التعامل مع إصابة في الرأس","فرز النفايات","اختر تمرينًا من دليل الهاتف وأنشئ جلسة. عند الحاجة أدخل الرمز المكوّن من خمسة أرقام في النظارة أو اضبط عنوان الخادم يدويًا.","اختر استجابتك في الواقع الافتراضي. يعرض التطبيق الأحداث على خط زمني والتقدم نحو الأهداف.","افتح التقرير من السجل ودوّن تأملاتك وناقش أحداث الجلسة مع مساعد الذكاء الاصطناعي بالاستناد إلى المواد التعليمية.","تسجل وحدة البحث الاختيارية ESP32 إشارات المستشعرات الخام للمناقشة."],
  th: ["พันธมิตรของเรา","เลือกแบบฝึก","เข้าห้องเรียน VR","ทบทวนการฝึก","การรับมือเมื่อเกิดอาการชักจากโรคลมชัก","การรับมือเมื่อศีรษะบาดเจ็บ","การคัดแยกขยะ","เลือกแบบฝึกจากรายการบนมือถือแล้วสร้างเซสชัน หากจำเป็นให้ป้อนรหัสห้าหลักในแว่นหรือตั้งค่าที่อยู่เซิร์ฟเวอร์ด้วยตนเอง","ตัดสินใจใน VR แอปจะแสดงไทม์ไลน์เหตุการณ์และความคืบหน้าตามเป้าหมาย","เปิดรายงานจากประวัติ บันทึกข้อคิด และคุยกับผู้ช่วย AI เกี่ยวกับเหตุการณ์โดยอิงจากบทเรียน","โมดูลวิจัย ESP32 เสริมจะบันทึกสัญญาณดิบจากเซนเซอร์เพื่อใช้ในการทบทวน"],
  ru: ["Наши партнёры","Выберите упражнение","Войдите в VR-класс","Обсудите занятие","Реакция на эпилептический приступ","Реакция на травму головы","Сортировка отходов","Выберите сценарий в каталоге приложения и создайте сеанс. При необходимости введите пятизначный код в гарнитуре или задайте адрес сервера вручную.","Принимайте решения в VR. Приложение отображает события на временной шкале и прогресс по целям.","Откройте отчёт в истории, запишите свои мысли и обсудите события с ИИ-помощником на основе учебных материалов.","Дополнительный исследовательский модуль ESP32 записывает исходные сигналы датчиков для обсуждения."]
};

const prompts = {
  pl: ["Po czym poznasz, że hałas w klasie zaczyna przeszkadzać uczniowi? Spróbuj zmienić sposób przekazania polecenia.", "Co zauważysz najpierw? Po symulacji sprawdź na osi czasu kolejność swoich działań.", "Przyjrzyj się sytuacji po upadku. Podczas omówienia wyjaśnij, co wpłynęło na Twoje decyzje.", "Rozpoznaj materiał i wybierz pojemnik. Co zrobisz ze słoikiem z metalową pokrywką?"],
  en: ["How can you tell when classroom noise starts to overwhelm a student? Try changing how you give an instruction.", "What do you notice first? After the simulation, check the order of your actions on the timeline.", "Observe what happens after a fall. During the debrief, explain what guided your decisions.", "Identify the material and choose a bin. What would you do with a glass jar with a metal lid?"],
};

export default function productFor(lang) {
  const [partners, choose, enter, review, seizure, injury, waste, setup, live, report, sensor] = content[lang];
  const invite = {
    pl: "Zapraszamy szkoły i uczelnie do wspólnego pilotażu. Nauczyciele mogą wskazać sytuacje, których brakuje im w szkoleniach, a prowadzący pomóc ocenić scenariusze i raporty. Z partnerami technologicznymi chcemy sprawdzić, jak przygotować stanowiska VR do pracy z kolejnymi grupami. Napisz do nas, jaki rodzaj współpracy interesuje Twój zespół.",
    en: "We invite schools and universities to pilot Accedo with us. Teachers can suggest situations missing from their training, and instructors can review scenarios and reports. With technology partners, we want to explore how to set up VR stations for successive groups. Tell us how your team would like to take part.",
  }[lang];
  return { invite, prompts: prompts[lang], partners, scenarios: [seizure, injury, waste], steps: [[choose, setup], [enter, live], [review, report]], sensor };
}
