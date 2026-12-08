const modules = {
  pl: [
    ["Symulacja VR", "Nauczyciel wchodzi do wirtualnej klasy, obserwuje zachowanie ucznia i wybiera sposób reakcji. Może powtórzyć scenariusz i porównać swoje decyzje. Środowisko powstaje z użyciem Godot i OpenXR."],
    ["Moduł pomiarowy", "Moduł oparty na ESP32 rejestruje sygnały z czujników, takich jak pulsometr, podczas sesji. Po ćwiczeniu zapis może pomóc uczestnikowi i trenerowi omówić przebieg symulacji."],
    ["Aplikacja mobilna", "Aplikacja towarzyszy szkoleniu przed sesją i po niej. Łączy uczestnika z uruchomionym scenariuszem VR, odbiera zdarzenia i układa je na osi czasu. Po ćwiczeniu pomaga przejrzeć raport, zapisać refleksję i wrócić do wybranych momentów. Asystent AI może omówić je w odniesieniu do materiałów Accedo, wspierając rozmowę z trenerem."],
  ],
  en: [
    ["VR simulation", "Teachers enter a virtual classroom, observe a student and choose how to respond. They can repeat the scenario and compare their decisions. The environment is built with Godot and OpenXR."],
    ["Sensor module", "The ESP32 module records sensor signals, including pulse data, during the session. Afterwards, the recording can help the participant and trainer discuss what happened in the simulation."],
    ["Mobile app", "The app supports training before and after each session. It connects the participant to an active VR scenario, receives its events and arranges them on a timeline. Afterwards, participants can review a report, record reflections and revisit selected moments. The AI assistant can discuss them in the context of Accedo learning materials and support a conversation with the trainer."],
  ],
  de: [
    ["VR-Simulation", "Lehrkräfte betreten ein virtuelles Klassenzimmer, beobachten das Kind und wählen eine Reaktion. Sie können das Szenario wiederholen und ihre Entscheidungen vergleichen. Die Umgebung entsteht mit Godot und OpenXR."],
    ["Sensormodul", "Das ESP32-Modul erfasst während der Übung Sensorsignale wie den Puls. Die Aufzeichnung kann anschließend bei der gemeinsamen Besprechung der Simulation helfen."],
    ["Mobile App", "Die App begleitet das Training vor und nach jeder Sitzung. Sie verbindet Teilnehmende mit einem laufenden VR-Szenario, empfängt Ereignisse und ordnet sie auf einer Zeitleiste. Anschließend können sie einen Bericht ansehen, eigene Überlegungen festhalten und ausgewählte Momente erneut betrachten. Der KI-Assistent kann diese im Zusammenhang mit den Accedo-Lernmaterialien besprechen und das Gespräch mit der Lehrkraft unterstützen."],
  ],
  fr: [
    ["Simulation en réalité virtuelle", "Les enseignants entrent dans une salle virtuelle, observent un élève et choisissent comment réagir. Ils peuvent rejouer la situation et comparer leurs décisions. L’environnement est développé avec Godot et OpenXR."],
    ["Module de mesure", "Le module ESP32 enregistre les signaux des capteurs, notamment le pouls, pendant la séance. Les mesures peuvent ensuite servir de support à la discussion avec le formateur."],
    ["Application mobile", "L’application accompagne la formation avant et après chaque séance. Elle relie le participant à un scénario VR en cours, reçoit ses événements et les organise sur une chronologie. Après l’exercice, il peut consulter un compte rendu, noter sa réflexion et revoir certains moments. L’assistant IA peut les commenter à la lumière des ressources pédagogiques Accedo et soutenir l’échange avec le formateur."],
  ],
  es: [
    ["Simulación en realidad virtual", "El docente entra en un aula virtual, observa a un estudiante y elige cómo responder. Puede repetir el escenario y comparar sus decisiones. El entorno se desarrolla con Godot y OpenXR."],
    ["Módulo de medición", "El módulo ESP32 registra señales de los sensores, como el pulso, durante la sesión. El registro puede servir para comentar lo ocurrido con el formador."],
    ["Aplicación móvil", "La aplicación acompaña la formación antes y después de cada sesión. Conecta al participante con un escenario de VR activo, recibe sus eventos y los organiza en una cronología. Después permite consultar un informe, anotar una reflexión y volver a momentos concretos. El asistente de IA puede comentarlos a partir de los materiales de aprendizaje de Accedo y apoyar la conversación con el formador."],
  ],
  "zh-Hans": [
    ["VR 模拟", "教师进入虚拟教室，观察学生并选择如何回应，也可以重复情境、比较不同决定。虚拟环境使用 Godot 和 OpenXR 构建。"],
    ["传感模块", "ESP32 模块在练习中记录心率等传感器数据，供参与者和培训者在结束后回顾模拟过程。"],
    ["移动应用", "这款应用为每次训练提供课前和课后的支持。它连接正在进行的 VR 情境，接收其中的事件并整理成时间线。训练结束后，参与者可以查看报告、记录反思并重温选定时刻。AI 助手可结合 Accedo 学习资料讨论这些时刻，并为与指导者的交流提供支持。"],
  ],
  "zh-Hant": [
    ["VR 模擬", "教師進入虛擬教室，觀察學生並選擇如何回應，也能重做情境、比較不同的決定。虛擬環境使用 Godot 和 OpenXR 建構。"],
    ["感測模組", "ESP32 模組在練習中記錄心率等感測資料，供參與者及指導者在結束後回顧模擬過程。"],
    ["行動應用程式", "應用程式在每次訓練前後提供支援。它會連接進行中的 VR 情境、接收事件並整理成時間軸。練習結束後，參與者可以查看報告、記錄反思並重溫選定時刻。AI 助理可結合 Accedo 學習資料討論這些時刻，並協助參與者與指導者交流。"],
  ],
  ko: [
    ["VR 시뮬레이션", "교사는 가상 교실에 들어가 학생을 관찰하고 대응 방법을 선택합니다. 같은 상황을 반복하며 결정을 비교할 수 있습니다. 가상 환경은 Godot과 OpenXR로 개발합니다."],
    ["측정 모듈", "ESP32 모듈은 훈련 중 맥박 등 센서 신호를 기록합니다. 참가자와 지도자는 이 기록을 바탕으로 훈련 과정을 돌아볼 수 있습니다."],
    ["모바일 앱", "앱은 세션 전후의 훈련을 지원합니다. 진행 중인 VR 시나리오에 연결해 이벤트를 받고 타임라인으로 정리합니다. 훈련 후에는 보고서를 확인하고 성찰을 기록하며 선택한 순간을 다시 살펴볼 수 있습니다. AI 어시스턴트는 Accedo 학습 자료를 바탕으로 해당 순간을 함께 검토하고 지도자와의 대화를 돕습니다."],
  ],
  ja: [
    ["VRシミュレーション", "教員は仮想教室に入り、児童・生徒を観察して対応を選びます。練習を繰り返して判断を比較できます。仮想環境はGodotとOpenXRで開発しています。"],
    ["計測モジュール", "ESP32モジュールは練習中に脈拍などのセンサー情報を記録します。記録は参加者と指導者が練習を振り返る際に活用できます。"],
    ["モバイルアプリ", "アプリはセッションの前後で研修をサポートします。実行中のVRシナリオに接続してイベントを受信し、タイムラインに整理します。終了後はレポートを確認し、振り返りを記録して選んだ場面を見直せます。AIアシスタントはAccedoの学習資料に沿って場面を一緒に検討し、指導者との対話を支援します。"],
  ],
  ar: [
    ["محاكاة الواقع الافتراضي", "يدخل المعلّم صفًا افتراضيًا ويراقب الطالب ويختار طريقة الاستجابة. ويمكنه تكرار الموقف ومقارنة قراراته. تُبنى البيئة باستخدام Godot وOpenXR."],
    ["وحدة القياس", "تسجل وحدة ESP32 إشارات المستشعرات، مثل النبض، أثناء التمرين. ويمكن استخدام التسجيل بعد الجلسة لمناقشة ما حدث في المحاكاة مع المدرّب."],
    ["تطبيق الهاتف المحمول", "يدعم التطبيق التدريب قبل كل جلسة وبعدها. ويرتبط بسيناريو الواقع الافتراضي الجاري، ويتلقى أحداثه ويرتبها في خط زمني. وبعد التمرين، يمكن للمشارك مراجعة التقرير وتدوين تأمله والعودة إلى لحظات مختارة. ويمكن للمساعد الذكي مناقشة هذه اللحظات بالاستناد إلى مواد Accedo التعليمية ودعم الحوار مع المدرّب."],
  ],
  th: [
    ["การจำลองด้วย VR", "ครูเข้าสู่ห้องเรียนเสมือน สังเกตนักเรียน และเลือกวิธีตอบสนอง ผู้ฝึกสามารถทำซ้ำและเปรียบเทียบการตัดสินใจได้ สภาพแวดล้อมพัฒนาด้วย Godot และ OpenXR"],
    ["โมดูลวัดสัญญาณ", "โมดูล ESP32 บันทึกสัญญาณจากเซนเซอร์ เช่น ชีพจร ระหว่างการฝึก ข้อมูลช่วยให้ผู้ฝึกและผู้สอนทบทวนเหตุการณ์หลังจบการจำลองได้"],
    ["แอปมือถือ", "แอปช่วยสนับสนุนการฝึกทั้งก่อนและหลังแต่ละเซสชัน โดยเชื่อมต่อกับสถานการณ์ VR ที่กำลังทำงาน รับเหตุการณ์ และจัดเรียงเป็นไทม์ไลน์ หลังฝึก ผู้เข้าร่วมสามารถดูรายงาน บันทึกการทบทวน และกลับไปดูช่วงเวลาที่เลือกได้ ผู้ช่วย AI สามารถช่วยพูดคุยเกี่ยวกับช่วงเวลาเหล่านั้นโดยอ้างอิงสื่อการเรียนรู้ของ Accedo และสนับสนุนการสนทนากับผู้ฝึกสอน"],
  ],
  ru: [
    ["Симуляция в VR", "Учитель входит в виртуальный класс, наблюдает за учеником и выбирает способ реакции. Сценарий можно повторить и сравнить решения. Среда создаётся с помощью Godot и OpenXR."],
    ["Модуль измерения", "Модуль на ESP32 записывает сигналы датчиков, в том числе пульс, во время занятия. Запись может помочь участнику и инструктору обсудить ход симуляции."],
    ["Мобильное приложение", "Приложение сопровождает обучение до и после каждого занятия. Оно подключается к активному VR-сценарию, получает события и располагает их на временной шкале. После упражнения участник может просмотреть отчёт, записать свои размышления и вернуться к выбранным моментам. ИИ-ассистент может обсудить их с опорой на учебные материалы Accedo и помочь в разговоре с инструктором."],
  ],
};

export default function modulesFor(lang) {
  return modules[lang].map(([title, description]) => ({ title, description }));
}
