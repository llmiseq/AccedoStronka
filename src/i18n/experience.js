const copy = {
  "pl": [
    "Co nauczyciel może przećwiczyć?",
    "Przeciążenie sensoryczne",
    "Powiększ",
    "Zamknij",
    "Poprzednie zdjęcie",
    "Następne zdjęcie"
  ],
  "en": [
    "What can teachers practise?",
    "Sensory overload",
    "Enlarge",
    "Close",
    "Previous image",
    "Next image"
  ],
  "de": [
    "Was können Lehrkräfte üben?",
    "Reizüberflutung",
    "Vergrößern",
    "Schließen",
    "Vorheriges Bild",
    "Nächstes Bild"
  ],
  "fr": [
    "Que peuvent travailler les enseignants ?",
    "Surcharge sensorielle",
    "Agrandir",
    "Fermer",
    "Image précédente",
    "Image suivante"
  ],
  "es": [
    "¿Qué pueden practicar los docentes?",
    "Sobrecarga sensorial",
    "Ampliar",
    "Cerrar",
    "Imagen anterior",
    "Imagen siguiente"
  ],
  "zh-Hans": [
    "教师可以练习什么？",
    "感官过载",
    "放大",
    "关闭",
    "上一张",
    "下一张"
  ],
  "zh-Hant": [
    "教師可以練習什麼？",
    "感官負荷過重",
    "放大",
    "關閉",
    "上一張",
    "下一張"
  ],
  "ko": [
    "교사는 무엇을 연습할 수 있나요?",
    "감각 과부하",
    "확대",
    "닫기",
    "이전 이미지",
    "다음 이미지"
  ],
  "ja": [
    "教員は何を練習できますか？",
    "感覚過負荷",
    "拡大",
    "閉じる",
    "前の画像",
    "次の画像"
  ],
  "ar": [
    "ماذا يمكن للمعلمين أن يتدرّبوا عليه؟",
    "فرط التحفيز الحسي",
    "تكبير",
    "إغلاق",
    "الصورة السابقة",
    "الصورة التالية"
  ],
  "th": [
    "ครูสามารถฝึกอะไรได้บ้าง?",
    "ภาวะรับสิ่งเร้ามากเกินไป",
    "ขยาย",
    "ปิด",
    "ภาพก่อนหน้า",
    "ภาพถัดไป"
  ],
  "ru": [
    "Что могут отработать учителя?",
    "Сенсорная перегрузка",
    "Увеличить",
    "Закрыть",
    "Предыдущее изображение",
    "Следующее изображение"
  ]
};
export default function experienceFor(lang) {
  const [title, sensory, enlarge, close, previous, next] = copy[lang];
  return { title, sensory, enlarge, close, previous, next };
}
