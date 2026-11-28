import type { LangCode } from '../types/rosco';

export interface EditorialSectionBlock {
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EditorialTranslation {
  guideHeading: string;
  guideLead: string;
  sections: EditorialSectionBlock[];
  faqHeading: string;
  faqs: FaqItem[];
  transparentNotice: string;
  footerRights: string;
}

export const EDITORIAL_I18N: Record<LangCode, EditorialTranslation> = {
  en: {
    guideHeading: 'How to Master the Word Wheel & WhatsApp Challenges',
    guideLead: 'Practical strategies for pacing your timer, using the Pass button wisely, and running zero-server 5-option duels with friends.',
    sections: [
      {
        title: '1. Pacing the Clock with Pass',
        body: 'In a 5-option letter wheel test, rushing a shaky answer costs a permanent red mark. Whenever you hesitate between two choices, tap Pass (or press Space) to park that letter in amber and keep your momentum alive through high-confidence clues first.',
      },
      {
        title: '2. Zero-Server WhatsApp Challenge Links',
        body: 'When you share a challenge link, RoscoCue encodes the deterministic wheel seed, topic, clue mode, timer duration, and your final score directly into the URL query parameter. Your friend opens the link on their phone, plays the exact same clues independently, and sends back a rematch link with one tap.',
      },
      {
        title: '3. Improving Vocabulary & Clue Recognition',
        body: 'Pay close attention to grammatical cues inside each definition—whether the clue describes a noun, verb, instrument, or geographical landform—and switch between Starts With and Contains modes to train lateral recall. Save missed entries straight into your local Vocabulary Notes for quick review.',
      },
      {
        title: '4. Hosting Friends & Family Tournaments',
        body: 'Set a consistent 150-second timer, choose Science & Nature or Geography & Culture for themed rounds, or print the clean Rosco sheet to play offline around the living room table with a stopwatch.',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'How do WhatsApp challenge links work without an account or server?',
        answer: 'Each Rosco wheel is generated from a deterministic numeric seed. That seed, along with your topic, clue mode, and final score, is packed into the ?c= URL parameter so your friend receives the identical word wheel on their device.',
      },
      {
        question: 'Does RoscoCue accept answers without accents or uppercase letters?',
        answer: 'Yes. Answer matching automatically ignores capitalization, extra spaces, and diacritical marks across Latin, Arabic, and Cyrillic scripts, and accepts Pinyin or Romaji aliases in Chinese and Japanese.',
      },
      {
        question: 'Where are my scores, match history, and notes stored?',
        answer: 'Everything is stored locally in your browser via localStorage. You can export a full JSON backup at any time and import it on another device.',
      },
      {
        question: 'Can I print a Rosco sheet to play on paper?',
        answer: 'Yes. Click the Print button to open a clean print layout containing the wheel summary and all clues while automatically hiding ads and navigation.',
      },
    ],
    transparentNotice: '100% client-side word wheel game with shareable challenge links. Challenges are encoded in the link without a backend or live sync, and all scores and notes run locally in your browser without AI API calls.',
    footerRights: 'RoscoCue · Client-Side Word Wheel & WhatsApp Challenge',
  },
  es: {
    guideHeading: 'Cómo dominar el Rosco Tipo Test y los retos por WhatsApp',
    guideLead: 'Consejos prácticos para gestionar el cronómetro, usar el botón Pasar y organizar duelos de 5 opciones entre amigos.',
    sections: [
      {
        title: '1. Estrategia con el botón Pasar y gestión del tiempo',
        body: 'Un fallo en el rosco tipo test resta opciones de victoria. Si dudas entre varias de las 5 opciones disponibles, pulsa Pasar para dejar la letra en ámbar y asegurar primero todos los aciertos directos de la primera vuelta.',
      },
      {
        title: '2. Cómo funciona el reto por enlace de WhatsApp sin servidor',
        body: 'Al compartir tu marca, RoscoCue codifica en el propio enlace la semilla exacta del rosco, la temática, el modo (Empieza por o Contiene), el tiempo y tu puntuación. Tu amigo abre el enlace en su móvil, juega exactamente el mismo rosco en su dispositivo y te devuelve la revancha.',
      },
      {
        title: '3. Cómo mejorar en juegos de vocabulario y definiciones',
        body: 'Fíjate en la categoría gramatical de la pista y alterna entre Empieza por y Contiene para agilizar la memoria léxica. Al acabar, guarda tus fallos en Notas de vocabulario con un clic para repasarlos antes de la próxima partida.',
      },
      {
        title: '4. Partidas en familia, clase o reuniones',
        body: 'Elige una temática compartida, fija 150 segundos en el reloj y usa el botón Imprimir para llevar el rosco en papel limpio a reuniones familiares o talleres educativos.',
      },
    ],
    faqHeading: 'Preguntas frecuentes',
    faqs: [
      {
        question: '¿Cómo juegan dos amigos el mismo rosco por WhatsApp sin servidor?',
        answer: 'La aplicación genera cada rosco mediante una semilla determinista que viaja codificada en el enlace (?c=...). Así ambos jugadores ven exactamente las mismas letras y definiciones en su propio dispositivo.',
      },
      {
        question: '¿Hace falta escribir tildes o mayúsculas exactas?',
        answer: 'No. La validación tolera mayúsculas, espacios sobrantes y omisión de tildes o diacríticos para que jugar desde el móvil sea rápido y cómodo.',
      },
      {
        question: '¿Dónde se guardan mis récords y notas?',
        answer: 'Se guardan localmente en el navegador (localStorage). Además puedes exportar e importar toda tu actividad en un archivo JSON.',
      },
      {
        question: '¿Se puede imprimir el rosco sin anuncios ni menús?',
        answer: 'Sí, la vista @media print oculta automáticamente menús, botones y espacios publicitarios para imprimir únicamente la hoja de juego y repaso.',
      },
    ],
    transparentNotice: 'Juego de rosco de palabras 100 % en el navegador con enlaces de reto compartibles. Los desafíos se codifican en la URL sin backend ni sincronización en vivo, y todas las puntuaciones y notas funcionan localmente sin llamadas a APIs de IA.',
    footerRights: 'RoscoCue · Rosco de Palabras Local y Retos WhatsApp',
  },
  fr: {
    guideHeading: 'Maîtriser la Roue des Mots et les duels WhatsApp',
    guideLead: 'Astuces pour gérer votre chrono, utiliser le bouton Passer et défier vos proches par lien.',
    sections: [
      {
        title: '1. Gérer le temps et les tours de roue',
        body: 'Ne bloquez pas sur une définition incertaine. Utilisez Passer pour marquer la lettre en ambre, enchaîner les réponses évidentes et garder de précieuses secondes pour le second tour.',
      },
      {
        title: '2. Défis WhatsApp encodés dans l’URL',
        body: 'Chaque lien de défi contient la graine de tirage, le thème, le mode et le score de votre adversaire. Chacun joue sur son propre appareil sans serveur ni inscription.',
      },
      {
        title: '3. Enrichir son vocabulaire au quotidien',
        body: 'Alternez entre Commence par et Contient et enregistrez vos erreurs dans les notes locales pour mémoriser durablement les termes rares.',
      },
      {
        title: '4. Jouer en famille ou sur papier',
        body: 'Lancez une session chronométrée à 150 secondes ou imprimez la fiche épurée grâce au bouton Imprimer.',
      },
    ],
    faqHeading: 'Questions fréquentes',
    faqs: [
      { question: 'Faut-il créer un compte pour envoyer un défi WhatsApp ?', answer: 'Non. Le défi est entièrement encodé dans le lien partagé et fonctionne localement dans le navigateur.' },
      { question: 'Les accents et majuscules sont-ils tolérés ?', answer: 'Oui, la validation ignore la casse, les espaces superflus et les accents.' },
      { question: 'Comment sauvegarder mes scores sur un autre appareil ?', answer: 'Utilisez les boutons Exporter JSON et Importer JSON dans l’onglet Historique.' },
      { question: 'Puis-je imprimer le récapitulatif sans publicités ?', answer: 'Oui, la mise en page d’impression masque automatiquement les annonces et barres de navigation.' },
    ],
    transparentNotice: 'Jeu de roue des mots 100 % côté client avec liens de défi partageables. Les défis sont encodés dans le lien sans backend ni synchronisation en direct, et tous les scores fonctionnent localement sans appel API IA.',
    footerRights: 'RoscoCue · Roue des Mots & Défis WhatsApp',
  },
  de: {
    guideHeading: 'Tipps für das Wortrad & WhatsApp-Duelle',
    guideLead: 'So nutzt du den Weiter-Sprung im 5-Optionen-Test clever und vergleichst Punktzahlen ohne Server.',
    sections: [
      {
        title: '1. Zeitmanagement am Buchstabenrad',
        body: 'Wenn dir ein Begriff nicht innerhalb weniger Sekunden einfällt, drücke auf Weiter. So bleibt die Lösungsserie sauber und du kehrst in der zweiten Runde mit klarem Kopf zurück.',
      },
      {
        title: '2. WhatsApp-Challenges ohne Backend',
        body: 'Dein Challenge-Link speichert Seed, Thema, Zeitlimit und deine Punktzahl direkt im URL-Parameter. Freunde spielen exakt dieselben Hinweise auf ihrem Gerät und senden sofort eine Revanche.',
      },
      {
        title: '3. Wortschatz gezielt trainieren',
        body: 'Wechsle zwischen Beginnt mit und Enthält und speichere verpasste Wörter direkt in den lokalen Vokabelnotizen.',
      },
      {
        title: '4. Druckansicht für Spieleabende',
        body: 'Mit einem Klick auf Drucken erhältst du ein aufgeräumtes Blatt ohne Menüs oder Anzeigen.',
      },
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faqs: [
      { question: 'Wie funktioniert der WhatsApp-Link ohne Server?', answer: 'Das Rad wird deterministisch aus einer Seed-Zahl erzeugt, die zusammen mit deinem Ergebnis im Link steht.' },
      { question: 'Werden Großschreibung und Akzente ignoriert?', answer: 'Ja, Antworten werden tolerant hinsichtlich Groß-/Kleinschreibung, Leerzeichen und Akzenten geprüft.' },
      { question: 'Wo werden meine Notizen gespeichert?', answer: 'Ausschließlich lokal im Browser-Speicher (localStorage), inklusive JSON-Export und -Import.' },
      { question: 'Kann ich das Ergebnis sauber ausdrucken?', answer: 'Ja, das Druck-Stylesheet blendet Navigation und Werbeblöcke automatisch aus.' },
    ],
    transparentNotice: '100 % clientseitiges Wortrad-Spiel mit teilbaren Challenge-Links. Herausforderungen werden ohne Backend im Link kodiert; alle Punktestände und Notizen laufen lokal ohne KI-API-Aufrufe.',
    footerRights: 'RoscoCue · Lokales Wortrad & WhatsApp-Challenge',
  },
  pt: {
    guideHeading: 'Como dominar a Roda de Palavras e os desafios no WhatsApp',
    guideLead: 'Estratégias de tempo, uso inteligente do botão Passar e duelos por link sem servidor.',
    sections: [
      {
        title: '1. Ritmo e uso do botão Passar',
        body: 'Evite arriscar no escuro logo na primeira volta. Use Passar para deixar a letra em âmbar e resolver primeiro todas as pistas imediatas.',
      },
      {
        title: '2. Desafios por WhatsApp sem backend',
        body: 'O link gerado guarda a semente determinística da roda, o tema, o modo e o seu placar. Seu amigo abre no celular e joga exatamente o mesmo desafio.',
      },
      {
        title: '3. Treino de vocabulário e notas locais',
        body: 'Alterne entre Começa com e Contém e salve palavras difíceis diretamente nas suas Notas de vocabulário.',
      },
      {
        title: '4. Impressão limpa para jogar em papel',
        body: 'Use o botão Imprimir para gerar uma folha pronta sem menus nem anúncios.',
      },
    ],
    faqHeading: 'Perguntas frequentes',
    faqs: [
      { question: 'Como o desafio funciona sem servidor?', answer: 'A mesma semente numérica gera exatamente as mesmas pistas nos dois dispositivos a partir do parâmetro na URL.' },
      { question: 'Preciso digitar acentos ou maiúsculas?', answer: 'Não. A verificação ignora maiúsculas, espaços extras e acentos.' },
      { question: 'Posso fazer backup do meu histórico?', answer: 'Sim, use Exportar JSON e Importar JSON na área de histórico.' },
      { question: 'Os anúncios aparecem na impressão?', answer: 'Não, a folha de impressão oculta navegação e blocos de anúncios.' },
    ],
    transparentNotice: 'Jogo de roda de palavras 100% no navegador com links compartilháveis. Os desafios são codificados na URL sem backend nem sincronização ao vivo, e todos os placares e notas funcionam localmente sem chamadas de API de IA.',
    footerRights: 'RoscoCue · Roda de Palavras & Desafios WhatsApp',
  },
  ar: {
    guideHeading: 'كيف تتقن لعبة عجلة الحروف وتحديات واتساب',
    guideLead: 'نصائح عملية لإدارة الوقت، استخدام التمرير بذكاء، وإرسال تحديات مباشرة للأصدقاء.',
    sections: [
      {
        title: '1. إدارة الوقت وزر التمرير',
        body: 'إذا ترددت في إجابة لأكثر من بضع ثوانٍ، اضغط على تمرير لتأجيل الحرف إلى الجولة الثانية والحفاظ على سلسلتك الصحيحة.',
      },
      {
        title: '2. تحديات واتساب بدون خادم',
        body: 'يحمل رابط التحدي بذرة العجلة والموضوع ونتيجتك داخل الرابط نفسه، ليلعب صديقك نفس الأسئلة تماماً على جهازه.',
      },
      {
        title: '3. تطوير المفردات والملاحظات',
        body: 'جرّب وضعي يبدأ بـ ويحتوي على، واحفظ الكلمات الصعبة في ملاحظاتك المحلية لمراجعتها.',
      },
      {
        title: '4. طباعة نظيفة للعب الورقي',
        body: 'اضغط على طباعة للحصول على ورقة مرتبة خالية من القوائم والإعلانات.',
      },
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      { question: 'كيف يعمل رابط التحدي بدون تسجيل دخول؟', answer: 'يتم تشفير رقم البذرة والنتيجة في رابط URL نفسه لتظهر نفس العجلة لدى الطرفين.' },
      { question: 'هل يتم قبول الإجابات بدون تشكيل أو همزات؟', answer: 'نعم، يتحقق المحرك بمرونة من الهمزات والتاء المربوطة والحركات والمسافات الإضافية.' },
      { question: 'أين تُحفظ النتائج والملاحظات؟', answer: 'تحفظ محلياً في متصفحك مع إمكانية التصدير والاستيراد بصيغة JSON.' },
      { question: 'هل تظهر الإعلانات عند الطباعة؟', answer: 'لا، يتم إخفاء الإعلانات والأزرار تلقائياً في وضع الطباعة.' },
    ],
    transparentNotice: 'لعبة عجلة كلمات تعمل 100% في المتصفح مع روابط تحدٍ قابلة للمشاركة. يتم ترميز التحديات في الرابط دون خادم أو مزامنة حية، وتعمل جميع النتائج والملاحظات محلياً دون استدعاء واجهات ذكاء اصطناعي.',
    footerRights: 'RoscoCue · عجلة الحروف وتحديات واتساب',
  },
  hi: {
    guideHeading: 'शब्द चक्र और WhatsApp चैलेंज में माहिर कैसे बनें',
    guideLead: 'समय प्रबंधन, पास बटन का सही उपयोग और बिना सर्वर दोस्तों के साथ मुकाबले की मार्गदर्शिका।',
    sections: [
      {
        title: '1. पास बटन के साथ समय की बचत',
        body: 'यदि किसी संकेत का उत्तर तुरंत याद न आए, तो गलत अनुमान लगाने के बजाय पास करें दबाएँ और आसान अक्षर पहले पूरे करें।',
      },
      {
        title: '2. बिना सर्वर WhatsApp चैलेंज लिंक',
        body: 'शेयर किए गए लिंक में चक्र का बीज, विषय और आपका स्कोर शामिल होता है, जिससे आपका मित्र अपने फ़ोन पर ठीक वही प्रश्न खेल सकता है।',
      },
      {
        title: '3. शब्दावली अभ्यास और नोट्स',
        body: 'शुरू अक्षर और अक्षर शामिल दोनों मोड आज़माएँ और गलत हुए शब्दों को स्थानीय नोट्स में सहेजें।',
      },
      {
        title: '4. साफ़ प्रिंट शीट',
        body: 'प्रिंट बटन से बिना विज्ञापन के कागज़ पर खेलने योग्य शीट प्राप्त करें।',
      },
    ],
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      { question: 'WhatsApp चैलेंज बिना सर्वर कैसे काम करता है?', answer: 'लिंक में मौजूद न्यूमेरिक सीड दोनों डिवाइस पर एक समान चक्र तैयार करता है।' },
      { question: 'क्या उत्तर में बड़े/छोटे अक्षर या अतिरिक्त स्पेस की छूट है?', answer: 'हाँ, मिलान प्रणाली स्वचालित रूप से स्पेस और स्वर चिह्नों की छूट देती है।' },
      { question: 'मेरा स्कोर कहाँ सुरक्षित रहता है?', answer: 'सब कुछ आपके ब्राउज़र के localStorage में रहता है और JSON के रूप में निर्यात किया जा सकता है।' },
      { question: 'क्या प्रिंट में विज्ञापन दिखते हैं?', answer: 'नहीं, प्रिंट लेआउट में नेविगेशन और विज्ञापन छिपा दिए जाते हैं।' },
    ],
    transparentNotice: '100% क्लाइंट-साइड शब्द चक्र खेल जिसमें साझा करने योग्य चैलेंज लिंक हैं। चुनौतियाँ बिना बैकएंड या लाइव सिंक के लिंक में एन्कोड होती हैं, और सभी स्कोर व नोट्स बिना किसी AI API कॉल के स्थानीय रूप से चलते हैं।',
    footerRights: 'RoscoCue · क्लाइंट-साइड शब्द चक्र और WhatsApp चैलेंज',
  },
  ru: {
    guideHeading: 'Как побеждать в Колесе Слов и дуэлях WhatsApp',
    guideLead: 'Советы по тактике прокрутки, экономии секунд и проведению дуэлей по ссылке.',
    sections: [
      {
        title: '1. Тактика пропуска сложных букв',
        body: 'Не тратьте время на сомнительную букву в первом круге. Нажмите «Пас», соберите все уверенные ответы и вернитесь к отложенным словам на втором круге.',
      },
      {
        title: '2. Ссылки для WhatsApp без сервера',
        body: 'Числовой ключ генерации, тема, время и ваш результат кодируются прямо в URL. Друг открывает ссылку и проходит точно такое же колесо.',
      },
      {
        title: '3. Тренировка словарного запаса',
        body: 'Чередуйте режимы «Начинается на» и «Содержит», а ошибки сохраняйте в локальные заметки.',
      },
      {
        title: '4. Печать бланка для игры на бумаге',
        body: 'Кнопка «Печать» открывает чистый лист без навигации и рекламных блоков.',
      },
    ],
    faqHeading: 'Частые вопросы',
    faqs: [
      { question: 'Как работает ссылка-вызов без регистрации?', answer: 'Ключ набора слов и ваши очки шифруются в URL-параметре ?c= и раскрываются прямо в браузере соперника.' },
      { question: 'Учитывается ли регистр или буква ё?', answer: 'Нет, проверка автоматически приравнивает «ё» к «е» и игнорирует регистр и лишние пробелы.' },
      { question: 'Где хранится история игр?', answer: 'Вся статистика хранится локально в localStorage с возможностью экспорта и импорта JSON.' },
      { question: 'Можно ли распечатать результаты?', answer: 'Да, режим печати скрывает рекламу и элементы управления.' },
    ],
    transparentNotice: '100% клиентская игра с общими ссылками-вызовами. Вызовы кодируются в ссылке без сервера и живой синхронизации, а все рекорды и заметки работают локально в браузере без вызовов AI API.',
    footerRights: 'RoscoCue · Колесо Слов и Вызовы WhatsApp',
  },
  zh: {
    guideHeading: '如何玩转字母转盘与 WhatsApp 好友挑战',
    guideLead: '掌握跳过节奏、无服务器链接对战机制以及词汇记忆技巧。',
    sections: [
      {
        title: '1. 善用“跳过”按钮掌控倒计时',
        body: '遇到一时想不起的词条不要硬猜扣分，点击“跳过”把字母留到第二圈，先拿满第一圈的稳妥分数。',
      },
      {
        title: '2. 无需服务器的 WhatsApp 挑战链接',
        body: '分享链接中直接编码了随机种子、主题、模式与你的得分。好友在自己手机上打开即可游玩完全一致的转盘并回发复赛。',
      },
      {
        title: '3. 双模式提升词汇反应',
        body: '在“拼音首字母”和“拼音包含”之间切换，答题同时支持汉字与拼音，错题可一键存入本地笔记。',
      },
      {
        title: '4. 纯净纸面打印模式',
        body: '点击打印即可生成不含菜单与广告的清晰题单，适合线下聚会。',
      },
    ],
    faqHeading: '常见问题',
    faqs: [
      { question: '没有服务器，好友如何玩到完全一样的题目？', answer: '转盘由 URL 中的确定性数字种子生成，因此双方设备会还原出完全相同的字母与提示。' },
      { question: '需要区分大小写或声调吗？', answer: '不需要，系统会自动忽略大小写、多余空格以及拼音声调符号。' },
      { question: '我的成绩和笔记保存在哪里？', answer: '全部保存在浏览器本地 localStorage 中，支持随时导出和导入 JSON 备份。' },
      { question: '打印页面会包含广告吗？', answer: '不会，打印样式会自动隐藏所有导航栏、按钮与广告位。' },
    ],
    transparentNotice: '100% 纯前端运行的字母转盘游戏，支持分享挑战链接。挑战数据直接编码在链接中，无需后端或实时同步，所有分数与笔记均在本地浏览器运行，不调用任何 AI 接口。',
    footerRights: 'RoscoCue · 纯前端字母转盘与 WhatsApp 挑战',
  },
  ja: {
    guideHeading: 'ワードホイールとWhatsApp対戦の攻略ガイド',
    guideLead: 'パス機能の活用法、サーバー不要のリンク対戦、語彙力アップのコツをご紹介します。',
    sections: [
      {
        title: '1. パスを使って時間と連続正解を守る',
        body: '迷った問題で無理に答えると不正解マークがつきます。数秒考えて出ない場合は「パス」を押し、確実な問題から先に埋めて2周目で落ち着いて答えましょう。',
      },
      {
        title: '2. サーバー不要のWhatsApp挑戦リンク',
        body: '共有リンクには問題シード値、テーマ、制限時間、あなたのスコアが直接埋め込まれています。相手も同じ問題を自分の端末で解き、ワンタップでリマッチを送れます。',
      },
      {
        title: '3. 漢字・かな・ローマ字対応の柔軟な判定',
        body: '「頭文字」と「文字を含む」の両モードを切り替えられ、日本語IMEでもローマ字入力でもスムーズに判定されます。',
      },
      {
        title: '4. 紙で遊べるクリーンな印刷レイアウト',
        body: '印刷ボタンを押すと、ナビゲーションや広告を除いた見やすい復習シートが出力されます。',
      },
    ],
    faqHeading: 'よくある質問',
    faqs: [
      { question: 'アカウント登録なしでどうやって同じ問題を共有できますか？', answer: 'URLの ?c= パラメータに問題生成シードとスコアがエンコードされているため、両方の端末で同一の問題が再現されます。' },
      { question: '大文字・小文字やスペースは無視されますか？', answer: 'はい、余分な空白や大文字小文字の違いは自動的に吸収されます。' },
      { question: 'スコアや単語ノートはどこに保存されますか？', answer: 'ブラウザの localStorage に保存され、JSON形式でいつでもエクスポート・インポートできます。' },
      { question: '印刷時に広告は表示されますか？', answer: 'いいえ、印刷用スタイルにより広告や操作バーは自動的に非表示になります。' },
    ],
    transparentNotice: '100%クライアント側で動作するワードホイールゲームです。対戦データはバックエンドやライブ同期を使わずリンク内にエンコードされ、すべてのスコアとノートはAI API呼び出しなしでブラウザ内にローカル保存されます。',
    footerRights: 'RoscoCue · ローカル完結ワードホイール＆WhatsApp対戦',
  },
};
