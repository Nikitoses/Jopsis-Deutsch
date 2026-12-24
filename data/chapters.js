window.CHAPTERS_DATA = [
  {
    id: "ch1",
    num: "01",
    title: "База чтения и алфавит",
    deTitle: "Alphabet & Aussprache",
    subtitle: "Умлауты (ä, ö, ü), буква ß и главные сочетания букв — учимся читать любое слово с нуля.",
    level: "A0 · БАЗА",
    sourceNote: "Базовый вводный курс фонетики (стандарт Goethe A1 / Deutsche Welle)",
    quickWords: ["Hallo", "Deutsch", "die Straße", "die Schule", "der Sport", "heute", "das Haus", "die Liebe", "die Frau", "vier", "fünf"],
    theory: {
      intro: "Немецкий намного проще английского в чтении: почти все слова читаются по чётким правилам, и здесь почти нет «немых» букв. Главное — запомнить 4 особые буквы (ä, ö, ü, ß) и 7 сочетаний.",
      blocks: [
        {
          title: "1. Особые буквы: умлауты и Eszett (ß)",
          type: "table",
          headers: ["Буква", "Как произносить", "Пример", "Подсказка"],
          rows: [
            ["Ä / ä", "Как твёрдое [э]", "spät", "Губы как на «э», не смягчать"],
            ["Ö / ö", "Губы на «о», язык на «э/ё»", "schön", "Похоже на рус. «ё» в слове «мёд», но без «й»"],
            ["Ü / ü", "Губы трубочкой «у», язык на «и»", "über", "Похоже на мягкое «ю» в «люк», без «й»"],
            ["ß", "Обычный глухой звук [с]", "die Straße", "Называется «Эсцет» (= ss после долгой гласной)"]
          ]
        },
        {
          title: "2. Волшебные сочетания букв (читаются одним звуком)",
          type: "table",
          headers: ["Сочетание", "Звук", "Пример", "Перевод"],
          rows: [
            ["ei / ai", "[ай]", "ein / mein", "один / мой"],
            ["ie", "[иː] (долгое «и»)", "die Liebe / vier", "любовь / четыре"],
            ["eu / äu", "[ой]", "heute / Deutsch", "сегодня / немецкий"],
            ["au", "[ау]", "das Haus / die Frau", "дом / женщина"],
            ["sch", "[ш]", "die Schule / schön", "школа / красивый"],
            ["sp / st (в начале!)", "[шп] / [шт]", "der Sport / die Stadt", "спорт / город"],
            ["ch (после a, o, u, au)", "Твёрдое [х]", "das Buch / nach", "книга / после"],
            ["ch (после i, e, ä, ö, ü)", "Мягкое [хь]", "ich / leicht", "я / лёгкий"],
            ["v", "Почти всегда [ф]!", "vier / das Viertel / vor", "четыре / четверть / перед"]
          ]
        },
        {
          title: "Лайфхак новичка: S в начале и V/F",
          type: "tip",
          text: "1) Одинокая буква S перед гласной читается как [з]: sieben [зи́бэн], Salat [зала́т].\n2) Буква V в немецких словах читается как [ф] (vier, vor, Vater), а W — как [в] (Wasser, Wurst)!"
        }
      ]
    },
    reading: {
      title: "Чтение // Первые фразы и распознавание звуков",
      sourceTag: "Учебный лист // Стандарт A0",
      hint: "Нажми на любое немецкое слово, чтобы услышать произношение и добавить его в свой Словарь!",
      lines: [
        { de: "Hallo! Ich lerne heute Deutsch.", ru: "Привет! Я учу сегодня немецкий." },
        { de: "Die Schule ist schön und neu.", ru: "Школа красивая и новая." },
        { de: "Das Haus liegt in der Stadt.", ru: "Дом находится в городе." },
        { de: "Frau Weber hat vier Bücher.", ru: "У госпожи Вебер четыре книги." }
      ],
      tasks: [
        {
          id: "ch1_r1",
          type: "choice",
          question: "Как правильно прочитать слово «heute» (сегодня)?",
          options: ["[хэ́утэ]", "[хо́йтэ]", "[ха́утэ]", "[хю́тэ]"],
          answer: 1,
          explain: "Сочетание eu всегда даёт звук [ой] — daher heute = [хо́йтэ]."
        },
        {
          id: "ch1_r2",
          type: "choice",
          question: "Как читается начало слова «die Straße»?",
          options: ["[стра́сэ]", "[штра́сэ]", "[сра́сэ]", "[шра́зэ]"],
          answer: 1,
          explain: "st в начале слова (или корня) читается как [шт], а ß — как [с]: [штра́сэ]."
        },
        {
          id: "ch1_r3",
          type: "choice",
          question: "Какой звук даёт сочетание «ie» в слове «vier»?",
          options: ["[ай]", "[иэ]", "Долгое [и]", "[ой]"],
          answer: 2,
          explain: "ie читается как долгое [и] (vier = [фи́ар]), не путай с ei ([ай])!"
        }
      ]
    },
    writing: {
      title: "Писание // Бланк тренировки букв F/f, V/v и сочетаний",
      sourceTag: "Скан-шаблон тетради // Орфография F/V и ei/ie",
      worksheetMode: true,
      tasks: [
        {
          id: "ch1_w1",
          prompt: "Впиши пропущенную букву F/f или V/v (как в настоящем школьном задании!). Помни про заглавную у существительных:",
          template: "_rau (женщина / госпожа)",
          placeholder: "F или V",
          accepted: ["F", "Frau"],
          caseSensitive: true,
          hint: "Слово «женщина» — существительное (пишется с большой буквы) и начинается на F.",
          explain: "Frau пишется через заглавную F (существительное)."
        },
        {
          id: "ch1_w2",
          prompt: "Впиши F/f или V/v:",
          template: "_ier (четыре)",
          placeholder: "f или v",
          accepted: ["v", "vier"],
          caseSensitive: true,
          hint: "Числа пишутся с маленькой буквы. Слово «четыре» начинается на букву, которая звучит как [ф], но пишется иначе.",
          explain: "vier пишется через строчную v (числительное, с маленькой буквы)."
        },
        {
          id: "ch1_w3",
          prompt: "Впиши F/f или V/v в конце слова:",
          template: "fün_ (пять)",
          placeholder: "f или v",
          accepted: ["f", "fünf"],
          caseSensitive: true,
          hint: "В конце слова «пять» стоит глухая строчная f.",
          explain: "fünf — в конце строчная буква f."
        },
        {
          id: "ch1_w4",
          prompt: "Напиши полностью слово «улица» на немецком (используй кнопку ß под полем):",
          template: "die ______",
          placeholder: "Straße",
          accepted: ["Straße", "die Straße"],
          caseSensitive: true,
          hint: "После долгого «а» в этом слове ставится ß, а само слово — существительное (с большой буквы!).",
          explain: "Straße пишется с заглавной S и буквой ß на конце перед e."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Заглавная или строчная буква?",
      sourceTag: "Базовое правило немецкого правописания",
      tasks: [
        {
          id: "ch1_g1",
          type: "choice",
          question: "Какие слова в немецком ВСЕГДА пишутся с заглавной буквы в любом месте предложения?",
          options: [
            "Только имена людей и названия городов",
            "Все имена существительные (предметы, люди, животные, понятия)",
            "Все глаголы (действия)",
            "Только первое слово в тексте"
          ],
          answer: 1,
          explain: "Это главное правило немецкого: ЛЮБОЕ существительное (Hase, Schule, Uhr, Viertel, Frau) всегда с заглавной буквы!"
        },
        {
          id: "ch1_g2",
          type: "choice",
          question: "Выбери правильно написанную фразу:",
          options: [
            "Ich gehe in die schule.",
            "ich gehe in die Schule.",
            "Ich gehe in die Schule.",
            "Ich Gehe in die Schule."
          ],
          answer: 2,
          explain: "«Ich» — начало предложения (с большой), «gehe» — глагол (с маленькой), «Schule» — существительное (с большой)."
        },
        {
          id: "ch1_g3",
          type: "choice",
          question: "Какое слово написано ОШИБОЧНО?",
          options: ["das Haus", "schön", "Auf", "der Freund"],
          answer: 2,
          explain: "«auf» (на) — это предлог, не существительное. В середине фразы он пишется с маленькой буквы: auf."
        }
      ]
    }
  },
  {
    id: "ch2",
    num: "02",
    title: "Приветствия, знакомство и sein",
    deTitle: "Hallo! Wie geht's?",
    subtitle: "Как поздороваться, представиться, заполнить анкету и спрягать главный глагол «быть» (sein).",
    level: "A1 · СТАРТ",
    sourceNote: "Стандарт Goethe-Zertifikat A1 (Sich vorstellen / Formular)",
    quickWords: ["Guten", "der Tag", "der Morgen", "der Abend", "danke", "bitte", "tschüss", "ich", "du", "bin", "bist", "ist", "sind", "der Name"],
    theory: {
      intro: "В немецком важно различать обращение на «ты» (du — к друзьям, детям, ровесникам) и вежливое «Вы» (Sie — к учителю, незнакомцам, в офисе, всегда с большой буквы S!).",
      blocks: [
        {
          title: "1. Базовые фразы приветствия и вежливости",
          type: "table",
          headers: ["Немецкий", "Когда говорят", "Перевод"],
          rows: [
            ["Hallo! / Tschüss!", "Друзьям (на «ты»)", "Привет! / Пока!"],
            ["Guten Morgen!", "Утром (до ~11:00)", "Доброе утро!"],
            ["Guten Tag!", "Днём (универсально)", "Добрый день!"],
            ["Guten Abend!", "Вечером", "Добрый вечер!"],
            ["Danke / Bitte", "Вежливость", "Спасибо / Пожалуйста"],
            ["Wie geht es dir?", "Неформально (другу)", "Как у тебя дела?"],
            ["Ich heiße Max.", "Знакомство", "Меня зовут Макс."]
          ]
        },
        {
          title: "2. Главный глагол SEIN (быть) — выучи наизусть!",
          type: "table",
          headers: ["Местоимение", "Перевод", "Форма sein", "Пример"],
          rows: [
            ["ich", "я", "bin", "Ich bin Alex. (Я Алекс)"],
            ["du", "ты", "bist", "Du bist nett. (Ты милый)"],
            ["er / sie / es", "он / она / оно", "ist", "Sie ist hier. (Она здесь)"],
            ["wir", "мы", "sind", "Wir sind Freunde. (Мы друзья)"],
            ["ihr", "вы (группа друзей)", "seid", "Ihr seid super! (Вы супер!)"],
            ["sie / Sie", "они / Вы (вежл.)", "sind", "Sie sind Lehrer. (Вы учитель)"]
          ]
        },
        {
          title: "Почему «я есть Алекс»?",
          type: "tip",
          text: "В русском мы говорим «Я дома» или «Я студент» без глагола. В немецком глагол-связка ОБЯЗАТЕЛЕН в каждом предложении: нельзя сказать «Ich Alex», надо «Ich bin Alex»!"
        }
      ]
    },
    reading: {
      title: "Чтение // Диалог при знакомстве (Lesen A1)",
      sourceTag: "Диалог A1 // Стандарт Start Deutsch 1",
      hint: "Прочитай короткий диалог (кликай на незнакомые слова для словаря) и ответь Richtig (верно) или Falsch (неверно).",
      lines: [
        { de: "Anna: Hallo! Ich heiße Anna. Wie heißt du?", ru: "Анна: Привет! Меня зовут Анна. Как тебя зовут?" },
        { de: "Taras: Guten Tag! Ich bin Taras.", ru: "Тарас: Добрый день! Я Тарас." },
        { de: "Taras: Ich komme aus der Ukraine und wohne jetzt in Berlin.", ru: "Тарас: Я из Украины и живу сейчас в Берлине." },
        { de: "Anna: Super! Ich lerne auch Deutsch. Wie geht es dir?", ru: "Анна: Супер! Я тоже учу немецкий. Как у тебя дела?" },
        { de: "Taras: Danke, gut!", ru: "Тарас: Спасибо, хорошо!" }
      ],
      tasks: [
        {
          id: "ch2_r1",
          type: "choice",
          question: "Taras kommt aus Deutschland. — Richtig (верно) или Falsch (неверно)?",
          options: ["Richtig (Верно)", "Falsch (Неверно)"],
          answer: 1,
          explain: "Falsch! В тексте: «Ich komme aus der Ukraine», а в Берлине он живёт сейчас (wohne in Berlin)."
        },
        {
          id: "ch2_r2",
          type: "choice",
          question: "Что означает фраза «Danke, gut!»?",
          options: ["Пожалуйста, заходи", "Спасибо, хорошо", "До завтра", "Меня зовут..."],
          answer: 1,
          explain: "Danke — спасибо, gut — хорошо."
        },
        {
          id: "ch2_r3",
          type: "choice",
          question: "Как Тарас назвал своё имя?",
          options: ["Ich heiße...", "Ich bin Taras.", "Mein Freund ist...", "Ich komme Taras."],
          answer: 1,
          explain: "Он сказал «Ich bin Taras» (я — Тарас). Оба варианта («Ich bin...» и «Ich heiße...») правильные для знакомства."
        }
      ]
    },
    writing: {
      title: "Писание // Заполнение анкеты A1 (Formular)",
      sourceTag: "Экзаменационный бланк Goethe A1 // Schreiben Teil 1",
      worksheetMode: true,
      tasks: [
        {
          id: "ch2_w1",
          prompt: "Допиши правильную форму глагола sein для «я»:",
          template: "Ich ___ Student.",
          placeholder: "впиши слово",
          accepted: ["bin"],
          caseSensitive: false,
          hint: "С местоимением ich глагол sein имеет особую форму из 3 букв.",
          explain: "ich bin — «я есть»."
        },
        {
          id: "ch2_w2",
          prompt: "Впиши приветствие «Добрый день»:",
          template: "_____ Tag!",
          placeholder: "Guten",
          accepted: ["Guten"],
          caseSensitive: true,
          hint: "Первое слово предложения пишется с заглавной буквы.",
          explain: "Guten Tag! — «Добрый день!»."
        },
        {
          id: "ch2_w3",
          prompt: "Впиши пропущенное слово в анкете (что значит «я родом из...»):",
          template: "Ich _____ aus der Ukraine.",
          placeholder: "глагол",
          accepted: ["komme"],
          caseSensitive: false,
          hint: "Глагол «приходить / быть родом» с окончанием -e для ich.",
          explain: "Ich komme aus... — «Я приехал / родом из...»."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Местоимения и глагол sein",
      sourceTag: "Грамматический тест A1",
      tasks: [
        {
          id: "ch2_g1",
          type: "choice",
          question: "Выбери правильный вариант: «Du ___ mein Freund.»",
          options: ["bin", "bist", "ist", "sind"],
          answer: 1,
          explain: "Для «du» (ты) всегда используется форма «bist»: Du bist mein Freund."
        },
        {
          id: "ch2_g2",
          type: "choice",
          question: "Выбери правильный вариант: «Wir ___ in der Schule.»",
          options: ["seid", "ist", "sind", "bin"],
          answer: 2,
          explain: "Для «wir» (мы) используется форма «sind»: Wir sind in der Schule."
        },
        {
          id: "ch2_g3",
          type: "choice",
          question: "Какое местоимение означает вежливое «Вы» (одному незнакомцу или учителю)?",
          options: ["ihr", "du", "Sie (с большой S)", "sie (с маленькой s)"],
          answer: 2,
          explain: "Вежливое «Вы» всегда пишется с большой буквы — Sie, даже в середине предложения!"
        }
      ]
    }
  },
  {
    id: "ch3",
    num: "03",
    title: "Существительные и артикли",
    deTitle: "Namenwörter (der / die / das)",
    subtitle: "Главный секрет немецкого: как отличать Namenwörter (Nomen) от глаголов/прилагательных и подбирать Begleiter (артикль).",
    level: "A1 · КЛЮЧЕВАЯ",
    sourceNote: "По материалам школьных листов «Namenwörter suchen» (Grundwissen Grammatik)",
    quickWords: ["der Hase", "die Tasche", "der Salat", "die Gans", "der Fluss", "der Löffel", "die Wurst", "die Kanne", "die Seife", "der Quark", "das Haar", "der Ring", "der Zettel", "das Meer", "das Holz", "der Honig"],
    theory: {
      intro: "В немецких учебниках существительные часто называют Namenwörter (слова-имена) или Nomen, а артикли называют Begleiter («спутники»). У каждого предмета есть свой род — и его надо учить сразу вместе со словом!",
      blocks: [
        {
          title: "1. Три спутника (bestimmte Begleiter / артикли)",
          type: "table",
          headers: ["Артикль", "Род", "Примеры", "Как запомнить"],
          rows: [
            ["der", "Мужской (maskulin)", "der Hase, der Salat, der Fluss, der Löffel", "Заяц, салат, река, ложка — в нем. мужского рода!"],
            ["die", "Женский (feminin)", "die Tasche, die Gans, die Wurst, die Uhr", "Большинство слов на -e (Tasche, Kanne, Seife) — die!"],
            ["das", "Средний (neutral)", "das Haar, das Meer, das Holz, das Haus", "Материалы, короткие слова, детеныши — часто das"]
          ]
        },
        {
          title: "2. Как отличить существительное (Nomen), если текст написан КАПСОМ?",
          type: "table",
          headers: ["Часть речи", "На какой вопрос отвечает", "Примеры из рабочей тетради"],
          rows: [
            ["Namenwort (Сущ.)", "Кто? Что? (можно поставить der/die/das)", "SEIFE (мыло), QUARK (творог), RING (кольцо)"],
            ["Tuwort (Глагол)", "Что делать?", "TRAGEN (носить), RUFEN (звать), WASCHEN (мыть)"],
            ["Wie-Wort (Прил.)", "Какой?", "FRISCH (свежий), LANG (длинный), WEICH (мягкий)"]
          ]
        },
        {
          title: "Важное отличие от русского языка!",
          type: "tip",
          text: "Род в немецком часто НЕ совпадает с русским! Например: «река» — der Fluss (м.р.), «ложка» — der Löffel (м.р.), «девочка» — das Mädchen (ср.р.). Всегда добавляй слово в Словарь вместе с артиклем!"
        }
      ]
    },
    reading: {
      title: "Чтение // На реке и на кухне (слова из тетради)",
      sourceTag: "Учебный мини-рассказ // Лексика Namenwörter",
      hint: "Нажимай на существительные с артиклями, чтобы собрать весь набор в свой Словарь.",
      lines: [
        { de: "Am Fluss sitzt ein Hase und sieht eine Gans.", ru: "У реки сидит заяц и видит гуся." },
        { de: "Auf dem Tisch stehen die Kanne, der Löffel und der Honig.", ru: "На столе стоят чайник, ложка и мёд." },
        { de: "In der Tasche sind frischer Quark, Salat und Wurst.", ru: "В сумке свежий творог, салат и колбаса." },
        { de: "Die Seife ist neu und weich.", ru: "Мыло новое и мягкое." }
      ],
      tasks: [
        {
          id: "ch3_r1",
          type: "choice",
          question: "Какие продукты лежат в сумке (in der Tasche)?",
          options: ["Мыло, кольцо и записка", "Творог, салат и колбаса", "Заяц, гусь и мёд", "Только чайник и ложка"],
          answer: 1,
          explain: "В 3-й строке: «In der Tasche sind frischer Quark (творог), Salat (салат) und Wurst (колбаса)»."
        },
        {
          id: "ch3_r2",
          type: "choice",
          question: "Что делает заяц (der Hase) у реки?",
          options: ["Моет посуду", "Сидит и видит гуся", "Празднует", "Удит рыбу"],
          answer: 1,
          explain: "«sitzt» — сидит, «sieht» — видит, «eine Gans» — гуся."
        },
        {
          id: "ch3_r3",
          type: "choice",
          question: "Какой предмет описан словами «neu und weich»?",
          options: ["die Seife (мыло)", "der Löffel (ложка)", "das Holz (дерево)", "der Ring (кольцо)"],
          answer: 0,
          explain: "«Die Seife ist neu und weich» — Мыло новое и мягкое."
        }
      ]
    },
    writing: {
      title: "Писание // Рабочий лист: выпиши Namenwörter с артиклем",
      sourceTag: "Бланк по типу Grundwissen Grammatik 3. Schuljahr",
      worksheetMode: true,
      tasks: [
        {
          id: "ch3_w1",
          prompt: "Выпиши слово UHR из задания КАПСОМ в правильном виде (артикль с маленькой буквы, существительное с заглавной):",
          template: "UHR → ___ ___",
          placeholder: "например: der Tisch",
          accepted: ["die Uhr"],
          caseSensitive: true,
          hint: "Слово «часы» в немецком женского рода (die) и как существительное пишется с большой буквы U.",
          explain: "Правильно: die Uhr (артикль die с маленькой, Uhr с большой!)."
        },
        {
          id: "ch3_w2",
          prompt: "Запиши слово SALAT с его определённым артиклем (bestimmter Begleiter):",
          template: "SALAT → ___ ___",
          placeholder: "der / die / das ...",
          accepted: ["der Salat"],
          caseSensitive: true,
          hint: "Салат — мужского рода (der), с заглавной S.",
          explain: "Правильно: der Salat."
        },
        {
          id: "ch3_w3",
          prompt: "Запиши слово MEER (море) с определённым артиклем:",
          template: "MEER → ___ ___",
          placeholder: "der / die / das ...",
          accepted: ["das Meer"],
          caseSensitive: true,
          hint: "В немецком «море» — среднего рода, как и в русском!",
          explain: "Правильно: das Meer."
        },
        {
          id: "ch3_w4",
          prompt: "Запиши слово HONIG (мёд) с определённым артиклем:",
          template: "HONIG → ___ ___",
          placeholder: "der / die / das ...",
          accepted: ["der Honig"],
          caseSensitive: true,
          hint: "Как и в русском («он мой мёд») — мужской род!",
          explain: "Правильно: der Honig."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Найди лишнее слово и выбери артикль",
      sourceTag: "Тренажёр по листу Namenwörter suchen",
      tasks: [
        {
          id: "ch3_g1",
          type: "choice",
          question: "Найди среди слов КАПСОМ настоящее существительное (Namenwort):",
          options: ["TRAGEN", "FRISCH", "ZETTEL", "WEICH"],
          answer: 2,
          explain: "ZETTEL (der Zettel — записка/листок) — предмет, можно поставить «der». Остальные: tragen (носить — глагол), frisch (свежий — прил.), weich (мягкий — прил.)."
        },
        {
          id: "ch3_g2",
          type: "choice",
          question: "Какое слово НЕ является существительным?",
          options: ["QUARK", "HOLZ", "RUFEN", "SEIFE"],
          answer: 2,
          explain: "RUFEN (звать, кричать) — это глагол (что делать?), к нему нельзя поставить der/die/das."
        },
        {
          id: "ch3_g3",
          type: "choice",
          question: "Выбери верный артикль для слова «Tasche» (сумка):",
          options: ["der Tasche", "die Tasche", "das Tasche"],
          answer: 1,
          explain: "Большинство немецких существительных на -e (die Tasche, die Kanne, die Seife, die Katze) имеют артикль die."
        },
        {
          id: "ch3_g4",
          type: "choice",
          question: "Выбери верный артикль для слова «Löffel» (ложка):",
          options: ["der Löffel", "die Löffel", "das Löffel"],
          answer: 0,
          explain: "В русском ложка — «она», а в немецком — мужской род: der Löffel!"
        }
      ]
    }
  },
  {
    id: "ch4",
    num: "04",
    title: "Числа и время (Uhrzeiten)",
    deTitle: "Zahlen & Wie spät ist es?",
    subtitle: "Считаем до 12 и понимаем немецкие часы: Uhr, Viertel nach, Viertel vor и главная хитрость с halb.",
    level: "A1 · ПРАКТИКА",
    sourceNote: "По материалам рабочих листов «Schreiben Sie die Uhrzeiten» (A1)",
    quickWords: ["eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "die Uhr", "das Viertel", "halb", "nach", "vor", "der Zug"],
    theory: {
      intro: "Вопрос «Который час?» звучит как «Wie spät ist es?» (букв. «Как поздно сейчас?») или «Wie viel Uhr ist es?». В ответе почти всегда начинают со слов «Es ist ...» (Сейчас есть...).",
      blocks: [
        {
          title: "1. Числа от 1 до 12 (основа для часов)",
          type: "table",
          headers: ["1–4", "5–8", "9–12"],
          rows: [
            ["1 — eins", "5 — fünf", "9 — neun"],
            ["2 — zwei", "6 — sechs", "10 — zehn"],
            ["3 — drei", "7 — sieben", "11 — elf"],
            ["4 — vier", "8 — acht", "12 — zwölf"]
          ]
        },
        {
          title: "2. 4 формулы разговорного времени",
          type: "table",
          headers: ["Время", "Формула по-немецки", "Как перевести логику"],
          rows: [
            ["08:00 (ровно)", "Es ist acht Uhr.", "Сейчас 8 часов (Uhr с большой!)"],
            ["12:15 (четверть после)", "Es ist Viertel nach zwölf.", "Четверть после 12 (Viertel с большой!)"],
            ["09:45 (без четверти)", "Es ist Viertel vor zehn.", "Четверть ДО 10 (9:45 → смотрим на 10!)"],
            ["10:30 (половина)", "Es ist halb elf.", "Половина 11-го! (называем СЛЕДУЮЩИЙ час!)"]
          ]
        },
        {
          title: "Главная ошибка всех новичков — «halb»!",
          type: "tip",
          text: "Если на часах 10:30 — по-немецки это НЕ «halb zehn», а «halb elf» (половина одиннадцатого, ровно как и в русском языке!). А 05:30 — это «halb sechs» (половина шестого)."
        }
      ]
    },
    reading: {
      title: "Чтение // Расписание встреч и поездов",
      sourceTag: "Упражнение Lesen A1 // Понимание времени в тексте",
      hint: "Обращай внимание на часы в тексте. Нажимай на незнакомые слова, чтобы сохранить в Словарь!",
      lines: [
        { de: "Der Zug nach Berlin fährt um acht Uhr.", ru: "Поезд в Берлин отправляется в восемь часов." },
        { de: "Um Viertel nach sieben trinke ich Kaffee.", ru: "В 7:15 (четверть после семи) я пью кофе." },
        { de: "Die Schule beginnt um halb neun.", ru: "Школа начинается в 8:30 (половина девятого)." },
        { de: "Um Viertel vor zehn habe ich Zeit.", ru: "В 9:45 (без четверти десять) у меня есть время." }
      ],
      tasks: [
        {
          id: "ch4_r1",
          type: "choice",
          question: "Во сколько начинается школа (halb neun)?",
          options: ["09:30", "08:30", "09:15", "08:15"],
          answer: 1,
          explain: "halb neun = «половина девятого» = 08:30!"
        },
        {
          id: "ch4_r2",
          type: "choice",
          question: "Во сколько я пью кофе (Viertel nach sieben)?",
          options: ["06:45", "07:15", "07:30", "07:45"],
          answer: 1,
          explain: "Viertel nach sieben = четверть (15 мин) ПОСЛЕ семи = 07:15."
        },
        {
          id: "ch4_r3",
          type: "choice",
          question: "Что означает «um Viertel vor zehn»?",
          options: ["10:15", "10:45", "09:45", "09:30"],
          answer: 2,
          explain: "Viertel vor zehn = четверть ДО десяти (без пятнадцати десять) = 09:45."
        }
      ]
    },
    writing: {
      title: "Писание // Бланк «Schreiben Sie die Uhrzeiten»",
      sourceTag: "Точный формат твоего школьного задания № 16",
      worksheetMode: true,
      tasks: [
        {
          id: "ch4_w1",
          prompt: "Напиши время разговорной фразой: [ 10:30 ]",
          template: "10:30 → ____________",
          placeholder: "Es ist ...",
          accepted: ["Es ist halb elf.", "Es ist halb elf"],
          caseSensitive: true,
          hint: "10:30 — это половина одиннадцатого! Не забудь заглавную E в Es.",
          explain: "Es ist halb elf. (10:30 → половина одиннадцатого)."
        },
        {
          id: "ch4_w2",
          prompt: "Напиши время: [ 08:00 ]",
          template: "08:00 → ____________",
          placeholder: "Es ist ...",
          accepted: ["Es ist acht Uhr.", "Es ist acht Uhr"],
          caseSensitive: true,
          hint: "Для ровного часа используем слово Uhr — обязательно с заглавной U!",
          explain: "Es ist acht Uhr. (Uhr — существительное, пишется с заглавной буквы)."
        },
        {
          id: "ch4_w3",
          prompt: "Напиши время: [ 07:15 ]",
          template: "07:15 → ____________",
          placeholder: "Es ist ...",
          accepted: ["Es ist Viertel nach sieben.", "Es ist Viertel nach sieben"],
          caseSensitive: true,
          hint: "Используй Viertel (с большой V!) + nach + семь.",
          explain: "Es ist Viertel nach sieben."
        },
        {
          id: "ch4_w4",
          prompt: "Напиши время: [ 09:45 ]",
          template: "09:45 → ____________",
          placeholder: "Es ist ...",
          accepted: ["Es ist Viertel vor zehn.", "Es ist Viertel vor zehn"],
          caseSensitive: true,
          hint: "09:45 — это без четверти 10: Viertel vor + десять.",
          explain: "Es ist Viertel vor zehn."
        },
        {
          id: "ch4_w5",
          prompt: "Напиши время: [ 05:30 ]",
          template: "05:30 → ____________",
          placeholder: "Es ist ...",
          accepted: ["Es ist halb sechs.", "Es ist halb sechs"],
          caseSensitive: true,
          hint: "Половина шестого (halb + 6)!",
          explain: "Es ist halb sechs."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Предлоги времени и порядок слов",
      sourceTag: "Базовая грамматика времени A1",
      tasks: [
        {
          id: "ch4_g1",
          type: "choice",
          question: "Какой предлог нужен, чтобы сказать «В 8 часов» (точное время встречи)?",
          options: ["auf acht Uhr", "um acht Uhr", "in acht Uhr", "nach acht Uhr"],
          answer: 1,
          explain: "Со временем на часах всегда используется предлог um: um acht Uhr, um halb elf."
        },
        {
          id: "ch4_g2",
          type: "choice",
          question: "Как правильно написать слово «четверть» в выражении «Es ist ... nach zwei»?",
          options: ["viertel", "Viertel", "Fiertel", "fiertel"],
          answer: 1,
          explain: "Viertel — существительное (das Viertel), поэтому пишется через V и с заглавной буквы!"
        },
        {
          id: "ch4_g3",
          type: "choice",
          question: "Сколько на часах, если говорят «Es ist halb zwölf»?",
          options: ["12:30", "11:30", "12:15", "11:45"],
          answer: 1,
          explain: "halb zwölf = половина двенадцатого = 11:30."
        }
      ]
    }
  },
  {
    id: "ch5",
    num: "05",
    title: "Глаголы, haben и вопросы",
    deTitle: "Verben & W-Fragen",
    subtitle: "Как менять окончания глаголов, глагол «иметь» (haben), порядок слов и 5 главных вопросительных слов.",
    level: "A1 · ПРЕДЛОЖЕНИЯ",
    sourceNote: "Стандарт Goethe A1 (Präsens, Satzbau, Schreiben Teil 2)",
    quickWords: ["haben", "habe", "hast", "hat", "wohnen", "lernen", "lesen", "schreiben", "sprechen", "wer", "was", "wo", "wann", "warum", "die Arbeit", "der Montag"],
    theory: {
      intro: "Чтобы строить фразы самому, нужно знать 1) формулу окончаний глаголов, 2) глагол haben («иметь») и 3) железное правило немецкого: в обычном предложении глагол ВСЕГДА стоит на 2-м месте!",
      blocks: [
        {
          title: "1. Обычные глаголы (на примере lernen — учить) и haben (иметь)",
          type: "table",
          headers: ["Кто", "Окончание", "lernen", "haben (иметь)"],
          rows: [
            ["ich (я)", "-e", "ich lerne", "ich habe"],
            ["du (ты)", "-st", "du lernst", "du hast (исключение без b!)"],
            ["er / sie / es", "-t", "er lernt", "er hat (без b!)"],
            ["wir (мы)", "-en", "wir lernen", "wir haben"],
            ["ihr (вы)", "-t", "ihr lernt", "ihr habt"],
            ["sie / Sie (они/Вы)", "-en", "Sie lernen", "Sie haben"]
          ]
        },
        {
          title: "2. Вопросы с буквы W (W-Fragen)",
          type: "table",
          headers: ["Слово", "Перевод", "Пример вопроса"],
          rows: [
            ["Wer?", "Кто?", "Wer ist das? (Кто это?)"],
            ["Was?", "Что?", "Was lernst du? (Что ты учишь?)"],
            ["Wo?", "Где?", "Wo wohnst du? (Где ты живёшь?)"],
            ["Wann?", "Когда?", "Wann hast du Zeit? (Когда у тебя время?)"],
            ["Wie?", "Как?", "Wie heißt du? (Как тебя зовут?)"],
            ["Warum?", "Почему?", "Warum lernst du Deutsch?"]
          ]
        },
        {
          title: "Правило второго места (V2)",
          type: "tip",
          text: "Сравните: «Ich lerne heute Deutsch» (глагол lerne — 2-й) И «Heute lerne ich Deutsch» (если «heute» поставили первым, глагол ВСЁ РАВНО остаётся на 2-м месте, а «ich» уходит за него!)."
        }
      ]
    },
    reading: {
      title: "Чтение // Сообщение от друга (формат Goethe A1 Lesen)",
      sourceTag: "Учебное письмо // Стандарт A1",
      hint: "Прочитай записку от Лукаса и отметь верные утверждения.",
      lines: [
        { de: "Hallo! Am Montag habe ich Arbeit bis halb fünf.", ru: "Привет! В понедельник у меня работа до 16:30." },
        { de: "Um fünf Uhr gehe ich nach Hause und lerne Deutsch.", ru: "В пять часов я иду домой и учу немецкий." },
        { de: "Hast du am Abend Zeit?", ru: "У тебя есть время вечером?" },
        { de: "Wir können Kaffee trinken und schreiben.", ru: "Мы можем выпить кофе и пописать (позаниматься)." }
      ],
      tasks: [
        {
          id: "ch5_r1",
          type: "choice",
          question: "До скольких Лукас работает в понедельник?",
          options: ["До 5:30", "До 4:30 (16:30)", "До 5:00", "У него выходной"],
          answer: 1,
          explain: "«bis halb fünf» = до половины пятого (16:30 / 4:30)."
        },
        {
          id: "ch5_r2",
          type: "choice",
          question: "Что он делает в 5 часов (um fünf Uhr)?",
          options: ["Идёт на работу", "Идёт домой и учит немецкий", "Пьёт чай в кафе", "Идёт спать"],
          answer: 1,
          explain: "«Um fünf Uhr gehe ich nach Hause und lerne Deutsch.»"
        },
        {
          id: "ch5_r3",
          type: "choice",
          question: "Что он предлагает сделать вечером?",
          options: ["Пойти в супермаркет", "Попить кофе и позаниматься письмом", "Поехать на поезде", "Купить часы"],
          answer: 1,
          explain: "«Wir können Kaffee trinken und schreiben.»"
        }
      ]
    },
    writing: {
      title: "Писание // Мини-сообщение и спряжение",
      sourceTag: "Практика письма A1",
      worksheetMode: true,
      tasks: [
        {
          id: "ch5_w1",
          prompt: "Впиши правильную форму глагола haben для «du»:",
          template: "____ du morgen Zeit?",
          placeholder: "Hast / Habe / Hat",
          accepted: ["Hast"],
          caseSensitive: true,
          hint: "С ду (du) буква b выпадает, пишем с большой буквы в начале вопроса!",
          explain: "Hast du morgen Zeit? — «У тебя есть завтра время?»."
        },
        {
          id: "ch5_w2",
          prompt: "Впиши правильное окончание глагола wohnen для «ich»:",
          template: "Ich _____ in Berlin.",
          placeholder: "wohne",
          accepted: ["wohne"],
          caseSensitive: false,
          hint: "Отбрасываем -en от wohnen и добавляем окончание для ich (-e).",
          explain: "Ich wohne in Berlin."
        },
        {
          id: "ch5_w3",
          prompt: "Впиши вопросительное слово «Где?»:",
          template: "__ ist der Bahnhof?",
          placeholder: "Wo / Wer / Wann",
          accepted: ["Wo"],
          caseSensitive: true,
          hint: "Вокзал — это место (где?), начинаем вопрос с большой буквы.",
          explain: "Wo ist der Bahnhof? — «Где вокзал?»."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Порядок слов и W-Fragen",
      sourceTag: "Грамматический тренажёр A1",
      tasks: [
        {
          id: "ch5_g1",
          type: "choice",
          question: "Выбери правильный порядок слов (если начать с «Heute»):",
          options: [
            "Heute ich lerne Deutsch.",
            "Heute lerne ich Deutsch.",
            "Heute Deutsch lerne ich.",
            "Lerne heute ich Deutsch."
          ],
          answer: 1,
          explain: "Глагол (lerne) в утвердительном предложении ВСЕГДА на 2-м месте: 1) Heute, 2) lerne, 3) ich Deutsch."
        },
        {
          id: "ch5_g2",
          type: "choice",
          question: "Какое слово подходит к вопросу «___ kostet das Buch?» (Сколько стоит книга?):",
          options: ["Wer", "Wo", "Wie viel / Was", "Wann"],
          answer: 2,
          explain: "О цене спрашивают «Wie viel kostet...?» или «Was kostet...?»."
        },
        {
          id: "ch5_g3",
          type: "choice",
          question: "Выбери верную форму для «er» (он): «Er ___ ein Buch.»",
          options: ["habe", "hast", "hat", "haben"],
          answer: 2,
          explain: "Для er / sie / es глагол haben имеет форму «hat»."
        }
      ]
    }
  },
  {
    id: "ch6",
    num: "06",
    title: "Еда, кафе и покупки",
    deTitle: "Essen, Trinken & Einkaufen",
    subtitle: "Вежливый заказ (Ich möchte...), базовые продукты, отрицание kein/nicht и первые шаги в падеже Akkusativ.",
    level: "A1 · ПОВСЕДНЕВНОСТЬ",
    sourceNote: "Стандарт Goethe A1 (Essen und Trinken / Einkaufen)",
    quickWords: ["das Wasser", "das Brot", "der Kaffee", "der Tee", "der Käse", "der Apfel", "die Suppe", "möchte", "kaufen", "kosten", "der Euro", "kein", "keine", "nicht"],
    theory: {
      intro: "В магазине и кафе достаточно знать фразу «Ich möchte ...» («Я бы хотел...») и помнить две простые вещи: 1) только мужской род der/ein меняется на einen (einen Kaffee), а die/das не меняются; 2) существительные отрицаем словом kein, а всё остальное — nicht.",
      blocks: [
        {
          title: "1. Заказ и винительный падеж (Akkusativ) без зубрёжки",
          type: "table",
          headers: ["Род предмета", "Слово само по себе", "После «Ich möchte / habe / kaufe...»"],
          rows: [
            ["Мужской (der)", "der Kaffee / der Salat", "Ich möchte EINEN Kaffee / EINEN Salat."],
            ["Женский (die)", "die Suppe / die Wurst", "Ich möchte EINE Suppe / EINE Wurst. (без изменений)"],
            ["Средний (das)", "das Wasser / das Brot", "Ich möchte EIN Wasser / EIN Brot. (без изменений)"]
          ]
        },
        {
          title: "2. Отрицание: KEIN или NICHT?",
          type: "table",
          headers: ["Слово", "Когда ставить", "Пример"],
          rows: [
            ["kein / keine / keinen", "Перед СУЩЕСТВИТЕЛЬНЫМ («нет / не»)", "Ich habe keine Zeit. / Ich trinke keinen Kaffee."],
            ["nicht", "С глаголом, прилагательным, именем", "Das ist nicht teuer. / Ich verstehe nicht."]
          ]
        },
        {
          title: "Секретная шпаргалка по роду",
          type: "tip",
          text: "Если видишь окончание -en (einen, keinen, den) — это точно мужской род (der)! Например: «Ich habe keinen Hund» (у меня нет собаки — der Hund)."
        }
      ]
    },
    reading: {
      title: "Чтение // В кафе и супермаркете",
      sourceTag: "Объявление и диалог A1 // Lesen",
      hint: "Нажимай на названия еды и напитков, чтобы пополнить Словарь.",
      lines: [
        { de: "Im Supermarkt gibt es heute frisches Brot, Käse und Äpfel.", ru: "В супермаркете сегодня есть свежий хлеб, сыр и яблоки." },
        { de: "Der Honig kostet vier Euro, aber der Quark ist nicht teuer.", ru: "Мёд стоит четыре евро, но творог недорогой." },
        { de: "Im Café: Ich möchte bitte eine Suppe und einen Tee.", ru: "В кафе: Я хотел бы, пожалуйста, суп и чай." },
        { de: "Ich möchte keinen Kaffee.", ru: "Кофе я не хочу." }
      ],
      tasks: [
        {
          id: "ch6_r1",
          type: "choice",
          question: "Сколько стоит мёд (der Honig)?",
          options: ["2 евро", "4 евро", "5 евро", "Цена не указана"],
          answer: 1,
          explain: "«Der Honig kostet vier Euro» — Мёд стоит четыре евро."
        },
        {
          id: "ch6_r2",
          type: "choice",
          question: "Что гость заказал в кафе?",
          options: ["Кофе и сыр", "Суп и чай", "Хлеб и яблоки", "Творог и воду"],
          answer: 1,
          explain: "«Ich möchte bitte eine Suppe und einen Tee» — суп и чай."
        },
        {
          id: "ch6_r3",
          type: "choice",
          question: "Творог (der Quark) дорогой?",
          options: ["Да, очень дорогой", "Нет, он недорогой (nicht teuer)"],
          answer: 1,
          explain: "«der Quark ist nicht teuer» — творог не дорогой."
        }
      ]
    },
    writing: {
      title: "Писание // Заказ и отрицание",
      sourceTag: "Практика письма A1",
      worksheetMode: true,
      tasks: [
        {
          id: "ch6_w1",
          prompt: "Впиши вежливую фразу «хотел(а) бы» (с умлаутом ö!):",
          template: "Ich ______ ein Wasser, bitte.",
          placeholder: "möchte",
          accepted: ["möchte"],
          caseSensitive: false,
          hint: "Используй кнопку ö под полем ввода: m + ö + chte.",
          explain: "Ich möchte ein Wasser, bitte. — «Я хотел бы воды, пожалуйста»."
        },
        {
          id: "ch6_w2",
          prompt: "Поставь правильный неопределённый артикль для мужского рода (der Kaffee) после möchte:",
          template: "Ich möchte _____ Kaffee.",
          placeholder: "ein / eine / einen",
          accepted: ["einen"],
          caseSensitive: false,
          hint: "После «хочу / имею / покупаю» мужской род получает окончание -en!",
          explain: "der Kaffee → Ich möchte einen Kaffee."
        },
        {
          id: "ch6_w3",
          prompt: "Выбери отрицание для существительного женского рода «die Zeit» (время):",
          template: "Ich habe _____ Zeit.",
          placeholder: "nicht / kein / keine",
          accepted: ["keine"],
          caseSensitive: false,
          hint: "Время (die Zeit) — существительное женского рода, значит отрицаем через kein + окончание -e.",
          explain: "Ich habe keine Zeit. — «У меня нет времени»."
        }
      ]
    },
    grammar: {
      title: "Грамматика // kein vs nicht и Akkusativ",
      sourceTag: "Итоговая проверка A1",
      tasks: [
        {
          id: "ch6_g1",
          type: "choice",
          question: "Заполни пропуск: «Das Haus ist ___ groß.» (Дом небольшой)",
          options: ["kein", "keine", "nicht", "keinen"],
          answer: 2,
          explain: "«groß» (большой) — прилагательное, а не существительное! Поэтому нужно «nicht»."
        },
        {
          id: "ch6_g2",
          type: "choice",
          question: "Заполни пропуск: «Ich kaufe ___ Salat.» (der Salat)",
          options: ["ein", "eine", "einen"],
          answer: 2,
          explain: "der Salat — мужской род, после глагола «kaufen» (покупаю что?) ставим «einen»."
        },
        {
          id: "ch6_g3",
          type: "choice",
          question: "Заполни пропуск: «Ich trinke ___ Wasser.» (das Wasser)",
          options: ["keinen", "keine", "kein", "nicht"],
          answer: 2,
          explain: "das Wasser — средний род, существительное: «kein Wasser»."
        }
      ]
    }
  },
  {
    id: "ch7",
    num: "07",
    title: "Местоимения и спряжение Präsens",
    deTitle: "Personalpronomen & Verben (-t/-d, -ß)",
    subtitle: "Местоимения для людей и предметов (der→er, die→sie, das→es) и особые окончания у глаголов типа arbeiten и heißen.",
    level: "A1 · ГЛАВА 7",
    sourceNote: "По материалам учебника Grammatik aktiv (гл. 1 и 2)",
    quickWords: ["ich", "du", "er", "sie", "es", "wir", "ihr", "arbeiten", "arbeitest", "arbeitet", "heiße", "heißt", "der Löffel", "die Gabel", "das Messer", "die Tassen"],
    theory: {
      intro: "В немецком местоимения «он / она / оно» зависят не от пола в русском языке, а от немецкого артикля слова! А у глаголов с основой на -t/-d (arbeiten) и -ß/-s/-z (heißen) есть две простые хитрости.",
      blocks: [
        {
          title: "1. Местоимения для предметов (Pronomen für Sachen)",
          type: "table",
          headers: ["Артикль предмета", "Пример из листа", "Заменяем на...", "Перевод по смыслу"],
          rows: [
            ["der (муж. род)", "der Löffel (ложка)", "er", "«он» (для предмета der!)"],
            ["die (жен. род)", "die Gabel (вилка)", "sie", "«она» (для предмета die!)"],
            ["das (средн. род)", "das Messer (нож)", "es", "«оно» (для предмета das!)"],
            ["die (множ. число)", "die Tassen (чашки)", "sie", "«они» (для любого мн. числа)"]
          ]
        },
        {
          title: "2. Особые основы глаголов в настоящем времени (Präsens)",
          type: "table",
          headers: ["Лицо", "Обычный: kommen", "На -t/-d: arbeiten (+e!)", "На -ß/-s/-z: heißen (без лишней s!)"],
          rows: [
            ["ich", "komme (-e)", "arbeite", "heiße"],
            ["du", "kommst (-st)", "arbeitest (+e перед st!)", "heißt (просто -t!)"],
            ["er / sie / es", "kommt (-t)", "arbeitet (+e перед t!)", "heißt"],
            ["wir", "kommen (-en)", "arbeiten", "heißen"],
            ["ihr", "kommt (-t)", "arbeitet (+e перед t!)", "heißt"],
            ["sie / Sie", "kommen (-en)", "arbeiten", "heißen"]
          ]
        },
        {
          title: "Не путай «ihr» (вы друзьям) и «Sie» (Вы вежливо)!",
          type: "tip",
          text: "Когда спрашиваешь двоих друзей (Marc und Dominic): «Wo wohnt ihr?» (окончание -t). А когда спрашиваешь вежливо взрослого или незнакомца: «Haben Sie Zeit?» / «Wie heißen Sie?» (окончание -en и Sie с большой буквы)."
        }
      ]
    },
    reading: {
      title: "Чтение // Мини-диалоги (Grammatik aktiv Kap. 1–2)",
      sourceTag: "Диалоги с рабочего листа // Lesen",
      hint: "Обрати внимание на окончания глаголов и замену имён на er / sie / Sie.",
      lines: [
        { de: "Das ist Herr Gupta, er kommt aus Indien.", ru: "Это господин Гупта, он из Индии." },
        { de: "Das ist Frau Kloka, sie kommt aus Japan.", ru: "Это госпожа Клока, она из Японии." },
        { de: "Marc und Dominic, wo wohnt ihr? Wir wohnen in Frankfurt.", ru: "Марк и Доминик, где вы живёте? Мы живём во Франкфурте." },
        { de: "Guten Tag, wie heißen Sie? Ich heiße Sato.", ru: "Добрый день, как Вас зовут? Меня зовут Сато." },
        { de: "Wo arbeitest du? Ich arbeite bei der Post.", ru: "Где ты работаешь? Я работаю на почте." }
      ],
      tasks: [
        {
          id: "ch7_r1",
          type: "choice",
          question: "На какой вопрос ответили «Wir wohnen in Frankfurt»?",
          options: ["Wie heißen Sie?", "Wo wohnt ihr?", "Wo arbeitest du?", "Woher kommt er?"],
          answer: 1,
          explain: "Когда спрашивают «вы» (ihr — Марк и Доминик), отвечают «мы» (wir)."
        },
        {
          id: "ch7_r2",
          type: "choice",
          question: "Откуда приехал господин Сато (Herr Sato)?",
          options: ["Из Индии", "Из Японии", "Из Германии", "Из Франкфурта"],
          answer: 1,
          explain: "По диалогам в листе: Herr Gupta — из Индии, Frau Kloka — из Японии, а фраза про работу: «Ich arbeite bei der Post»."
        },
        {
          id: "ch7_r3",
          type: "choice",
          question: "Каким местоимением заменяем предмет «die Gabel» (вилка)?",
          options: ["er", "es", "sie", "ihr"],
          answer: 2,
          explain: "У слова Gabel артикль die (женский род), поэтому заменяем на sie."
        }
      ]
    },
    writing: {
      title: "Писание // Окончания в диалогах и местоимения",
      sourceTag: "Бланк Grammatik aktiv (стр. 8–10)",
      worksheetMode: true,
      tasks: [
        {
          id: "ch7_w1",
          prompt: "Впиши правильную форму глагола arbeiten для «du» (добавь соединительную -e-!):",
          template: "Wo _______ du?",
          placeholder: "глагол целиком",
          accepted: ["arbeitest"],
          caseSensitive: false,
          hint: "Основа arbeit- заканчивается на -t, поэтому пишем arbeit + e + st.",
          explain: "Wo arbeitest du? — у глаголов на -t/-d перед -st вставляется буква e."
        },
        {
          id: "ch7_w2",
          prompt: "Впиши форму глагола heißen для вежливого «Sie»:",
          template: "Guten Tag, wie ______ Sie?",
          placeholder: "используй ß",
          accepted: ["heißen"],
          caseSensitive: false,
          hint: "Для Sie (Вы) глагол совпадает с начальной формой (-en).",
          explain: "wie heißen Sie? — «как Вас зовут?»."
        },
        {
          id: "ch7_w3",
          prompt: "Замени «das Messer» (нож) местоимением:",
          template: "Das Messer → __",
          placeholder: "er / sie / es",
          accepted: ["es"],
          caseSensitive: false,
          hint: "Артикль das (средний род) всегда заменяется на 2-буквенное местоимение.",
          explain: "das Messer → es."
        },
        {
          id: "ch7_w4",
          prompt: "Выбери правильное местоимение для двоих детей (обращение на «ты» во мн. числе):",
          template: "Hört ___ mir?",
          placeholder: "ihr / Sie / wir",
          accepted: ["ihr"],
          caseSensitive: false,
          hint: "Глагол стоит в форме «Hört» (окончание -t), значит подлежащее — вы (ребята)!",
          explain: "Hört ihr mir? (Для Sie было бы Hören Sie mir?)."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Точные окончания и выбор местоимений",
      sourceTag: "Тест по гл. 1–2",
      tasks: [
        {
          id: "ch7_g1",
          type: "choice",
          question: "Выбери верную форму: «Du ___ Anna.» (heißen)",
          options: ["heißst", "heißt", "heiße", "heißen"],
          answer: 1,
          explain: "После ß дополнительная s не пишется: du heißt!"
        },
        {
          id: "ch7_g2",
          type: "choice",
          question: "Чем заменить «der Löffel» (ложка) в предложении?",
          options: ["sie", "es", "er", "ihr"],
          answer: 2,
          explain: "der Löffel — мужского рода (der), значит в немецком это «он» — er."
        },
        {
          id: "ch7_g3",
          type: "choice",
          question: "Заполни пропуск: «Herr Gupta und Frau Kloka sind in Berlin. ___ lernen Deutsch.»",
          options: ["Er", "Ihr", "Sie", "Wir"],
          answer: 2,
          explain: "Господин Гупта и госпожа Клока = «они» → Sie (в начале предложения с большой буквы)."
        }
      ]
    }
  },
  {
    id: "ch8",
    num: "08",
    title: "Определённый/неопределённый артикль и Мн. число",
    deTitle: "der/die/das · ein/eine/ein · Plural",
    subtitle: "Когда говорить der, а когда ein, как ставить правильный артикль в Akkusativ (einen/eine/ein) и как делать множественное число.",
    level: "A1 · ГЛАВА 8",
    sourceNote: "По материалам листов «Artikel (Begleiter)» и стр. 17–19",
    quickWords: ["der Ball", "der Bär", "die Puppe", "der Roller", "das Schiff", "das Buch", "das Bild", "der Würfel", "die Schaufel", "das Fenster", "das Kleid", "die Lampe", "der Bleistift", "der Radiergummi", "das Lineal", "das Herz", "das Glas", "das Ei"],
    theory: {
      intro: "В тетради у тебя две колонки: bestimmte Begleiter (der, die, das — конкретный предмет) и unbestimmte Begleiter (ein, eine, ein — любой/впервые названный). А во множественном числе слова меняются по 5 главным схемам.",
      blocks: [
        {
          title: "1. Определённый (конкретный) vs Неопределённый (один из / какой-то)",
          type: "table",
          headers: ["Род", "Конкретный (Nominativ)", "Любой (Nominativ)", "После «kaufen» (Akkusativ)"],
          rows: [
            ["Мужской", "der Ball / der Bär", "ein Ball / ein Bär", "Ich kaufe EINEN Ball / Apfel."],
            ["Женский", "die Puppe / die Lampe", "eine Puppe / eine Lampe", "Ich kaufe EINE Banane / Birne."],
            ["Средний", "das Schiff / das Buch", "ein Schiff / ein Buch", "Ich kaufe EIN Buch / Brot."]
          ]
        },
        {
          title: "2. Как образуется множественное число (Singular → Plural, стр. 19)",
          type: "table",
          headers: ["Модель", "Ед. число (Singular)", "Мн. число (Plural)", "Пояснение"],
          rows: [
            ["+ -en / -n", "das Herz (сердце)", "die Herzen", "Всегда артикль die во мн.ч.!"],
            ["умлаут + -er", "das Glas (стакан)", "die Gläser", "Гласная a → ä, окончание -er"],
            ["умлаут + -e", "die Wurst (колбаса)", "die Würste", "Гласная u → ü, окончание -e"],
            ["+ -er", "das Ei (яйцо)", "die Eier", "Без умлаута, + -er"],
            ["без изменений", "der Käse (сыр)", "die Käse", "Меняется только артикль на die"],
            ["+ -s", "der Kaffee (кофе)", "die Kaffees", "Часто у коротких/иностр. слов"]
          ]
        },
        {
          title: "Ловушка из тетради: НЕ пиши «einen Buch» или «einen Banana»!",
          type: "tip",
          text: "Окончание -en (einen) бывает ТОЛЬКО у мужского рода (der Ball → einen Ball, der Apfel → einen Apfel).\nДля среднего рода (das Buch, das Brot) остаётся просто «ein Buch / ein Brot», а для женского (die Banane) — «eine Banane»!"
        }
      ]
    },
    reading: {
      title: "Чтение // В магазине и в рюкзаке (слова с листа 8a и стр. 17)",
      sourceTag: "Учебный текст // Покупки и предметы",
      hint: "Нажимай на предметы, чтобы собрать их в Словарь вместе с точным артиклем.",
      lines: [
        { de: "In meiner Tasche sind ein Buch, ein Bleistift, ein Radiergummi und ein Lineal.", ru: "В моей сумке лежат книга, карандаш, ластик и линейка." },
        { de: "Auf dem Tisch stehen eine Lampe, zwei Gläser und ein Teller.", ru: "На столе стоят лампа, два стакана и тарелка." },
        { de: "Ich kaufe heute einen Pfirsich, eine Banane und ein Brot.", ru: "Я покупаю сегодня персик, банан и хлеб." },
        { de: "Pablo kauft ein Buch und vier Eier.", ru: "Пабло покупает книгу и четыре яйца." }
      ],
      tasks: [
        {
          id: "ch8_r1",
          type: "choice",
          question: "Какие два фрукта купил рассказчик?",
          options: ["Яблоко и грушу", "Персик и банан", "Только персик", "Сыр и колбасу"],
          answer: 1,
          explain: "«einen Pfirsich, eine Banane» — персик и банан."
        },
        {
          id: "ch8_r2",
          type: "choice",
          question: "Сколько стаканов стоит на столе?",
          options: ["Один", "Два (zwei Gläser)", "Три", "Четыре"],
          answer: 1,
          explain: "zwei Gläser = два стакана (множественное число от das Glas)."
        },
        {
          id: "ch8_r3",
          type: "choice",
          question: "Почему перед словами «Buch» и «Lineal» стоит артикль «ein»?",
          options: ["Потому что они мужского рода", "Потому что оба слова среднего рода (das Buch, das Lineal)", "Потому что это множественное число"],
          answer: 1,
          explain: "И у мужского (der), и у среднего (das) рода в именительном падеже неопределённый артикль — ein."
        }
      ]
    },
    writing: {
      title: "Писание // Закрепляем сложные слова с листа 8a и стр. 17/19",
      sourceTag: "Бланк Artikel (Begleiter) & Plural",
      worksheetMode: true,
      tasks: [
        {
          id: "ch8_w1",
          prompt: "Впиши ПРАВИЛЬНЫЙ определённый артикль (в тетради тут часто путают): ____ Bär (медведь)",
          template: "____ Bär",
          placeholder: "der / die / das",
          accepted: ["der"],
          caseSensitive: false,
          hint: "Медведь — самец/мужской род (der Bär), а не die Bär!",
          explain: "der Bär (мужской род) → ein Bär."
        },
        {
          id: "ch8_w2",
          prompt: "Впиши определённый артикль для слова «окно» (Fenster):",
          template: "____ Fenster",
          placeholder: "der / die / das",
          accepted: ["das"],
          caseSensitive: false,
          hint: "«Окно» в немецком, как и в русском, среднего рода!",
          explain: "das Fenster → ein Fenster."
        },
        {
          id: "ch8_w3",
          prompt: "Поставь правильный неопределённый артикль после «kaufen»: «Du kaufst ____ Buch.» (das Buch)",
          template: "Du kaufst ____ Buch.",
          placeholder: "ein / eine / einen",
          accepted: ["ein"],
          caseSensitive: false,
          hint: "das Buch среднего рода — в Akkusativ оно НЕ меняется на einen!",
          explain: "Du kaufst ein Buch (средний род остаётся ein)."
        },
        {
          id: "ch8_w4",
          prompt: "Напиши множественное число от «das Glas» (с умлаутом ä и артиклем die):",
          template: "das Glas → ___ ______",
          placeholder: "die ...",
          accepted: ["die Gläser"],
          caseSensitive: true,
          hint: "По схеме a → ä + -er: die Gl + ä + ser.",
          explain: "das Glas → die Gläser."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Род слов с листа 8a и Plural",
      sourceTag: "Проверка сложных артиклей",
      tasks: [
        {
          id: "ch8_g1",
          type: "choice",
          question: "Выбери верный артикль для слова «Buch» (книга):",
          options: ["der Buch", "die Buch", "das Buch"],
          answer: 2,
          explain: "Книга в немецком среднего рода — das Buch!"
        },
        {
          id: "ch8_g2",
          type: "choice",
          question: "Выбери верный вариант для «die Banane» после «kauft»:",
          options: ["Zahira kauft einen Banane.", "Zahira kauft eine Banane.", "Zahira kauft ein Banane."],
          answer: 1,
          explain: "die Banane — женского рода, значит eine Banane."
        },
        {
          id: "ch8_g3",
          type: "choice",
          question: "Как правильно во множественном числе от «die Wurst»?",
          options: ["die Wursten", "die Würste", "die Wursts"],
          answer: 1,
          explain: "u меняется на умлаут ü и добавляется -e: die Würste."
        },
        {
          id: "ch8_g4",
          type: "choice",
          question: "Какой артикль у слова «Puppe» (кукла) и «Tasche» (сумка)?",
          options: ["der", "die", "das"],
          answer: 1,
          explain: "Оба слова заканчиваются на -e и женского рода: die Puppe, die Tasche."
        }
      ]
    }
  },
  {
    id: "ch9",
    num: "09",
    title: "Смена гласной в глаголах (Vokalwechsel) и wissen",
    deTitle: "Ich esse wenig, aber du isst viel!",
    subtitle: "Особые глаголы (wissen, tun) и сильные глаголы, у которых меняется буква у du и er/sie/es (e → i/ie, a → ä).",
    level: "A1 · ГЛАВА 9",
    sourceNote: "По материалам Grammatik aktiv (гл. 3 и 4, стр. 12–14)",
    quickWords: ["wissen", "weiß", "tun", "essen", "isst", "schlafen", "schläft", "fahren", "lesen", "liest", "laufen", "läuft", "wäscht", "nimmt"],
    theory: {
      intro: "У многих важных глаголов в настоящем времени меняется корневая гласная — НО ТОЛЬКО в формах для du (ты) и er / sie / es (он/она/оно). Для ich, wir, ihr, Sie буква остаётся обычной!",
      blocks: [
        {
          title: "1. Смена гласной (только для du и er/sie/es!)",
          type: "table",
          headers: ["Тип смены", "Инфинитив", "ich / wir / ihr", "du", "er / sie / es"],
          rows: [
            ["e → i", "essen (есть)", "esse / essen / esst", "isst", "isst"],
            ["e → i", "geben (давать)", "gebe / geben / gebt", "gibst", "gibt"],
            ["e → i", "nehmen (брать)", "nehme / nehmen / nehmt", "nimmst", "nimmt"],
            ["e → ie", "lesen (читать)", "lese / lesen / lest", "liest", "liest"],
            ["e → ie", "sehen (видеть)", "sehe / sehen / seht", "siehst", "sieht"],
            ["a → ä", "schlafen (спать)", "schlafe / schlafen / schlaft", "schläfst", "schläft"],
            ["a → ä", "fahren (ехать)", "fahre / fahren / fahrt", "fährst", "fährt"],
            ["a → ä", "waschen (мыть)", "wasche / waschen / wascht", "wäschst", "wäscht"],
            ["au → äu", "laufen (бежать)", "laufe / laufen / lauft", "läufst", "läuft"]
          ]
        },
        {
          title: "2. Глагол wissen (знать) — особое спряжение!",
          type: "table",
          headers: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"],
          rows: [
            ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"]
          ]
        },
        {
          title: "Важно не перепутать в формах «ihr» и «du»!",
          type: "tip",
          text: "1) Слово «wascht» (без ä) правильно только для ihr! Для «er» обязательно нужен умлаут: er wäscht.\n2) У «sehen» для du пишется «du siehst» (через ie!), у «fahren» — «du fährst» (через ä!), а «ich lese» — БЕЗ лишнего n в конце."
        }
      ]
    },
    reading: {
      title: "Чтение // Диалог про ужин и чтение (стр. 14)",
      sourceTag: "Диалог Grammatik aktiv // Lesen",
      hint: "Обрати внимание, как меняется глагол essen и lesen в зависимости от того, кто говорит.",
      lines: [
        { de: "Esst ihr abends immer zusammen?", ru: "Вы всегда ужинаете (едите вечером) вместе?" },
        { de: "Ja, wir essen zusammen, aber heute nicht. Dimitri isst mit Kunden.", ru: "Да, мы едим вместе, но сегодня нет. Димитрий ест с клиентами." },
        { de: "Ich esse abends nichts und Roland isst nur eine Kleinigkeit.", ru: "Я вечером ничего не ем, а Роланд ест лишь мелочь." },
        { de: "Was lest ihr gerne? Ich lese gern Romane, aber Petro liest gar nicht.", ru: "Что вы любите читать? Я люблю читать романы, а Петро совсем не читает." }
      ],
      tasks: [
        {
          id: "ch9_r1",
          type: "choice",
          question: "С кем сегодня ужинает Димитрий?",
          options: ["С Роландом", "С друзьями", "С клиентами (mit Kunden)", "Один дома"],
          answer: 2,
          explain: "«Dimitri isst mit Kunden» — Димитрий ест с клиентами."
        },
        {
          id: "ch9_r2",
          type: "choice",
          question: "Почему во фразе «Esst ihr...?» стоит «Esst», а про Димитрия — «isst»?",
          options: [
            "Это опечатка",
            "Для ihr буква e НЕ меняется (esst), а для er/Димитрия e → i (isst)!",
            "Для ihr всегда пишется isst"
          ],
          answer: 1,
          explain: "Смена гласной работает ТОЛЬКО для du и er/sie/es, а у ihr гласная остаётся как в инфинитиве!"
        },
        {
          id: "ch9_r3",
          type: "choice",
          question: "Что любит читать рассказчица?",
          options: ["Газеты", "Каталоги", "Романы (Romane)", "Ничего"],
          answer: 2,
          explain: "«Ich lese gern Romane»."
        }
      ]
    },
    writing: {
      title: "Писание // Отрабатываем формы с листа (стр. 12 и 14)",
      sourceTag: "Бланк Grammatik aktiv (гл. 3–4)",
      worksheetMode: true,
      tasks: [
        {
          id: "ch9_w1",
          prompt: "Впиши форму глагола waschen для «er» (с умлаутом ä!):",
          template: "er ______ (он моет)",
          placeholder: "wäscht",
          accepted: ["wäscht"],
          caseSensitive: false,
          hint: "У глагола waschen в форме er гласная a меняется на ä!",
          explain: "er wäscht (a → ä)."
        },
        {
          id: "ch9_w2",
          prompt: "Впиши форму глагола sehen для «du» (смена e → ie!):",
          template: "du ______ (ты видишь)",
          placeholder: "siehst",
          accepted: ["siehst"],
          caseSensitive: false,
          hint: "В основе seh- буква e превращается в ie: s + ie + h + st.",
          explain: "du siehst (не «sehest»!)."
        },
        {
          id: "ch9_w3",
          prompt: "Напиши начальную форму (Infinitiv) от «er empfiehlt»:",
          template: "er empfiehlt → _________",
          placeholder: "инфинитив",
          accepted: ["empfehlen"],
          caseSensitive: false,
          hint: "Обратная замена: ie превращается обратно в e, а на конце -en (empf + e + hlen).",
          explain: "empfehlen (рекомендовать) → er empfiehlt."
        },
        {
          id: "ch9_w4",
          prompt: "Впиши правильную форму глагола lesen в вопросе к «du»:",
          template: "Was _____ du denn?",
          placeholder: "liest",
          accepted: ["liest"],
          caseSensitive: false,
          hint: "Для du буква e переходит в ie, и поскольку основа уже на -s, добавляем только -t!",
          explain: "Was liest du denn? — «Что же ты читаешь?»."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Тест по гл. 3 и 4",
      sourceTag: "Проверка спряжения",
      tasks: [
        {
          id: "ch9_g1",
          type: "choice",
          question: "Выбери верную фразу с «sein»: «Nein, ich ___ schon ein Jahr in Hamburg.»",
          options: ["habe", "bin", "ist", "sind"],
          answer: 1,
          explain: "С «я в Гамбурге» (местоположение/состояние) нужен глагол sein: ich bin."
        },
        {
          id: "ch9_g2",
          type: "choice",
          question: "Как правильно для «du» от fahren (ехать)?",
          options: ["du fahrst", "du fährst", "du fiehrst"],
          answer: 1,
          explain: "В сильном глаголе fahren a → ä у du и er: du fährst, er fährt."
        },
        {
          id: "ch9_g3",
          type: "choice",
          question: "Как правильно сказать «Я знаю» (wissen)?",
          options: ["ich wisse", "ich weiß", "ich weist"],
          answer: 1,
          explain: "У глагола wissen в единственном числе особые формы: ich weiß, du weißt, er weiß."
        }
      ]
    }
  },
  {
    id: "ch10",
    num: "10",
    title: "Модальные глаголы: können, sollen, möchten",
    deTitle: "Modalverben (Satzklammer)",
    subtitle: "Как сказать «я могу/умею» (können), «должен/следует» (sollen) и «хотел бы» (möchten) — и куда ставить второй глагол.",
    level: "A1 · ГЛАВА 10",
    sourceNote: "По материалам рабочих листов «Modalverben» (können / sollen / möchten)",
    quickWords: ["können", "kann", "kannst", "sollen", "soll", "sollst", "möchte", "schwimmen", "spielen", "tanzen", "malen", "ruhig", "krank", "das Bett", "der Zahnarzt"],
    theory: {
      intro: "Модальные глаголы показывают отношение к действию (умею, должен, хочу). Главное правило: модальный глагол спрягается на 2-м месте, а второй глагол в начальной форме (-en) улетает В САМЫЙ КОНЕЦ предложения!",
      blocks: [
        {
          title: "1. Таблица форм (обрати внимание: ich и er/sie/es ОДИНАКОВЫЕ!)",
          type: "table",
          headers: ["Кто", "können (мочь/уметь)", "sollen (следует)", "möchten (хотел бы)"],
          rows: [
            ["ich", "kann", "soll", "möchte"],
            ["du", "kannst", "sollst", "möchtest"],
            ["er / sie / es", "kann (без -t!)", "soll (без -t!)", "möchte (без -t!)"],
            ["wir", "können", "sollen", "möchten"],
            ["ihr", "könnt", "sollt", "möchtet"],
            ["sie / Sie", "können", "sollen", "möchten"]
          ]
        },
        {
          title: "2. Рамочная конструкция (Satzklammer)",
          type: "table",
          headers: ["1-е место", "2-е место (Модальный)", "Середина (что/где/когда)", "Самый конец (Инфинитив!)"],
          rows: [
            ["Ich", "kann", "gut Deutsch", "sprechen."],
            ["Du", "sollst", "dein Zimmer", "aufräumen."],
            ["Wir", "möchten", "jetzt eine Pause", "machen."]
          ]
        },
        {
          title: "Частая ошибка в тетради: 1-е и 3-е лицо!",
          type: "tip",
          text: "1) Никогда не добавляй -t для er/sie/es у модальных глаголов: «Mein Bruder soll...» (НЕ sollst!), «Mein Hund kann...» (НЕ kannt!), «Herr Braun möchte...» (один человек = möchte, не möchten!).\n2) Также «Meine Schwester und ich» = это «мы» (wir) → «sollen», а не «soll»!"
        }
      ]
    },
    reading: {
      title: "Чтение // Советы доктора и планы на выходные",
      sourceTag: "Предложения с листов Modalverben",
      hint: "Смотри, как модальный глагол стоит на 2-м месте, а действие — в самом конце строки.",
      lines: [
        { de: "Haben Sie Zahnschmerzen? Sie sollen zum Zahnarzt gehen.", ru: "У Вас болят зубы? Вам следует пойти к зубному врачу." },
        { de: "Ich bin krank. Ich soll im Bett bleiben.", ru: "Я болен. Я должен остаться в постели." },
        { de: "Kinder, ihr sollt endlich ruhig sein!", ru: "Дети, вы должны наконец-то вести себя тихо!" },
        { de: "Wir möchten nicht mehr lernen. Wir möchten jetzt eine Pause machen.", ru: "Мы не хотим больше учиться. Мы хотим сейчас сделать перерыв." },
        { de: "In Griechenland kannst du im Sommer gut schwimmen.", ru: "В Греции ты можешь летом хорошо поплавать." }
      ],
      tasks: [
        {
          id: "ch10_r1",
          type: "choice",
          question: "Что должен делать человек, если он болен (Ich bin krank)?",
          options: ["Пойти играть в футбол", "Остаться в постели (im Bett bleiben)", "Играть на гитаре", "Учить математику"],
          answer: 1,
          explain: "«Ich soll im Bett bleiben» — Я должен остаться в постели."
        },
        {
          id: "ch10_r2",
          type: "choice",
          question: "Что говорят детям (Kinder, ihr...)?",
          options: ["Надо быть тихими (ruhig sein)", "Надо пить колу", "Надо идти в кино"],
          answer: 0,
          explain: "«Kinder, ihr sollt endlich ruhig sein!»"
        },
        {
          id: "ch10_r3",
          type: "choice",
          question: "Где в предложении «Sie sollen zum Zahnarzt gehen» стоит слово «gehen»?",
          options: ["Сразу после Sie", "В самом конце предложения", "Перед sollen"],
          answer: 1,
          explain: "В паре с модальным глаголом смысловой глагол (gehen, bleiben, machen) всегда уходит в конец."
        }
      ]
    },
    writing: {
      title: "Писание // Заполни формы können, sollen, möchten",
      sourceTag: "Бланк по листам Modalverben",
      worksheetMode: true,
      tasks: [
        {
          id: "ch10_w1",
          prompt: "Впиши правильную форму глагола sollen для «Patrick» (он, 3-е лицо ед.ч.):",
          template: "Patrick ____ vor dem Essen die Hände waschen.",
          placeholder: "soll / sollst",
          accepted: ["soll"],
          caseSensitive: false,
          hint: "Патрик = er (он). У модальных глаголов в 3-м лице нет окончания -t!",
          explain: "Patrick soll... (форма для ich и er совпадает!)."
        },
        {
          id: "ch10_w2",
          prompt: "Впиши форму sollen для «Meine Schwester und ich» (это = wir, мы):",
          template: "Meine Schwester und ich ______ nicht sehr lange fernsehen.",
          placeholder: "soll / sollen / sollt",
          accepted: ["sollen"],
          caseSensitive: false,
          hint: "«Моя сестра и я» — это уже двое («мы» = wir).",
          explain: "Meine Schwester und ich sollen..."
        },
        {
          id: "ch10_w3",
          prompt: "Впиши форму möchten для «Herr Braun» (один человек = er):",
          template: "Herr Braun ______ ein Ferienhaus kaufen.",
          placeholder: "möchte / möchten",
          accepted: ["möchte"],
          caseSensitive: false,
          hint: "О господине Брауне говорят в 3-м лице («он»): Herr Braun möchte (без -n!).",
          explain: "Herr Braun möchte... (А «Möchten Sie... Herr Braun?» — с -n, потому что там обращение «Sie»!)."
        },
        {
          id: "ch10_w4",
          prompt: "Ответь на вопрос «Kannst du gut Auto fahren?» по образцу (Я могу отлично водить машину):",
          template: "Ich ____ sehr gut Auto ______.",
          placeholder: "напиши два слова через пробел: kann fahren",
          accepted: ["kann fahren"],
          caseSensitive: false,
          hint: "Первое слово — форма können для ich, второе — инфинитив «ехать/водить» (fahren).",
          explain: "Ich kann sehr gut Auto fahren."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Точные формы модальных глаголов",
      sourceTag: "Проверка ошибок из рабочей тетради",
      tasks: [
        {
          id: "ch10_g1",
          type: "choice",
          question: "Выбери верную форму: «Stefan, du ___ nicht so laut Gitarre spielen.»",
          options: ["soll", "sollst", "sollest", "sollen"],
          answer: 1,
          explain: "У sollen для du не нужна буква e: пишется «du sollst» (без e!)."
        },
        {
          id: "ch10_g2",
          type: "choice",
          question: "Выбери верную форму: «Max und Dennis ___ in den Zoo gehen.»",
          options: ["möchtet", "möchte", "möchten"],
          answer: 2,
          explain: "Макс и Деннис = «они» (sie) → «möchten»."
        },
        {
          id: "ch10_g3",
          type: "choice",
          question: "Заполни пропуск: «Kannst du einen Brief ___?» (читать)",
          options: ["liest", "lesen", "lese"],
          answer: 1,
          explain: "В конце с модальным глаголом всегда стоит инфинитив: lesen!"
        }
      ]
    }
  },
  {
    id: "ch11",
    num: "11",
    title: "Вопросительные слова (Wer? Wie? Wo?)",
    deTitle: "Fragen mit Fragewort (Kap. 9)",
    subtitle: "Полный набор вопросов на букву W (Woher? Wohin? Mit wem? Wen?) и жёсткий порядок слов в вопросе.",
    level: "A1 · ГЛАВА 11",
    sourceNote: "По материалам Grammatik aktiv (гл. 9, стр. 26)",
    quickWords: ["wer", "was", "wo", "woher", "wohin", "wann", "wie", "wen", "warum", "mit", "das Handy", "der Beruf"],
    theory: {
      intro: "В вопросах с вопросительным словом порядок всегда железный: Позиция 1 = W-слово, Позиция 2 = Глагол, Позиция 3 = Подлежащее (кто делает действие).",
      blocks: [
        {
          title: "1. Главные вопросительные слова (все начинаются на W, кроме Mit wem / Um...)",
          type: "table",
          headers: ["Вопрос", "Перевод", "Пример со страницы 26"],
          rows: [
            ["Wer?", "Кто?", "Wer ist das? — Das ist mein Mann."],
            ["Was?", "Что?", "Was ist das? — Das ist mein Handy."],
            ["Wo?", "Где? (место)", "Wo ist er? / Wo wohnen Sie? — In Berlin."],
            ["Woher?", "Откуда?", "Woher kommen Sie? — Aus China."],
            ["Wohin?", "Куда?", "Wohin will er gehen?"],
            ["Wie?", "Как?", "Wie heißen Sie? / Wie ist Ihr Name?"],
            ["Wann? / Um wie viel Uhr?", "Когда? / Во сколько?", "Um wie viel Uhr geht er?"],
            ["Wen?", "Кого?", "Wen sucht er?"],
            ["Mit wem?", "С кем?", "Mit wem spricht er?"],
            ["Warum?", "Почему?", "Warum trägt er einen Hut?"]
          ]
        },
        {
          title: "Не путай Wo, Woher и Wohin!",
          type: "tip",
          text: "• Wo = Где? (стоишь на месте → in Berlin)\n• Woher = Откуда? (из какой страны/города → aus der Ukraine)\n• Wohin = Куда? (движение вперёд → nach Hause / ins Kino)"
        }
      ]
    },
    reading: {
      title: "Чтение // Вопросы и ответы с листа (стр. 26)",
      sourceTag: "Упражнение «Was passt zusammen?»",
      hint: "Читай пары вопрос-ответ и добавляй полезные слова в Словарь.",
      lines: [
        { de: "Woher kommen Sie? Aus Hangzhou, das ist in China.", ru: "Откуда Вы? Из Ханчжоу, это в Китае." },
        { de: "Was sind Sie von Beruf? Friseur.", ru: "Кто Вы по профессии? Парикмахер." },
        { de: "Wie ist Ihr Name? Müller, Edith Müller.", ru: "Как Ваша фамилия? Мюллер, Эдит Мюллер." },
        { de: "Was ist das? Das ist mein Handy.", ru: "Что это? Это мой мобильный телефон." }
      ],
      tasks: [
        {
          id: "ch11_r1",
          type: "choice",
          question: "Что означает вопрос «Was sind Sie von Beruf?»?",
          options: ["Откуда Вы родом?", "Кем Вы работаете (профессия)?", "Как Вас зовут?", "Где Вы живёте?"],
          answer: 1,
          explain: "der Beruf — профессия; «von Beruf» — по профессии."
        },
        {
          id: "ch11_r2",
          type: "choice",
          question: "Какой ответ подходит к вопросу «Wer ist das?»?",
          options: ["In Berlin.", "Das ist mein Handy.", "Das ist mein Mann.", "Friseur."],
          answer: 2,
          explain: "Wer = Кто? (про человека) → «Das ist mein Mann» (Это мой муж). А про телефон спросят Was (Что?)."
        },
        {
          id: "ch11_r3",
          type: "choice",
          question: "Какое вопросительное слово спросит о направлении «Куда?»?",
          options: ["Wo", "Woher", "Wohin", "Wen"],
          answer: 2,
          explain: "Wohin = куда? (например: Wohin geht er?)."
        }
      ]
    },
    writing: {
      title: "Писание // Собери правильный вопрос (задание №2, стр. 26)",
      sourceTag: "Бланк Schreiben Sie Fragen",
      worksheetMode: true,
      tasks: [
        {
          id: "ch11_w1",
          prompt: "Собери вопрос из слов: [ Ihr · Vorname · ist · wie · ? ]",
          template: "___ ___ ___ _______?",
          placeholder: "Wie ist ...",
          accepted: ["Wie ist Ihr Vorname?", "Wie ist Ihr Vorname"],
          caseSensitive: true,
          hint: "1) W-слово (Wie с большой W), 2) глагол (ist), 3) остальное (Ihr Vorname).",
          explain: "Wie ist Ihr Vorname? — «Как Ваше имя?»."
        },
        {
          id: "ch11_w2",
          prompt: "Собери вопрос из слов: [ woher · Sie · kommen · ? ]",
          template: "_____ ______ ___?",
          placeholder: "Woher ...",
          accepted: ["Woher kommen Sie?", "Woher kommen Sie"],
          caseSensitive: true,
          hint: "1) Woher, 2) глагол kommen, 3) Sie (с большой S).",
          explain: "Woher kommen Sie? — «Откуда Вы приехали?»."
        },
        {
          id: "ch11_w3",
          prompt: "Собери вопрос из слов: [ von Beruf · was · Sie · sind · ? ]",
          template: "___ ____ ___ ___ _____?",
          placeholder: "Was sind ...",
          accepted: ["Was sind Sie von Beruf?", "Was sind Sie von Beruf"],
          caseSensitive: true,
          hint: "Начинаем с «Was», на 2-м месте глагол «sind», потом «Sie von Beruf?».",
          explain: "Was sind Sie von Beruf?"
        }
      ]
    },
    grammar: {
      title: "Грамматика // Позиции слов в вопросе",
      sourceTag: "Тест по гл. 9",
      tasks: [
        {
          id: "ch11_g1",
          type: "choice",
          question: "На каком месте стоит глагол в вопросе с W-словом?",
          options: ["На 1-м", "На 2-м (сразу после W-слова)", "На 3-м", "В самом конце"],
          answer: 1,
          explain: "Position 1 = Fragewort, Position 2 = Verb, Position 3 = Subjekt."
        },
        {
          id: "ch11_g2",
          type: "choice",
          question: "Выбери верное вопросительное слово: «___ spricht er?» (С кем он говорит?)",
          options: ["Wen", "Mit wem", "Woher", "Wann"],
          answer: 1,
          explain: "Mit wem = с кем? (предлог mit стоит перед вопросом wem)."
        },
        {
          id: "ch11_g3",
          type: "choice",
          question: "Выбери правильный порядок слов:",
          options: ["Sie wo wohnen?", "Wohnen Sie wo?", "Wo wohnen Sie?"],
          answer: 2,
          explain: "Wo (1) + wohnen (2) + Sie (3)? → Wo wohnen Sie?"
        }
      ]
    }
  },
  {
    id: "ch12",
    num: "12",
    title: "Отрицание: nicht или kein / keine / keinen?",
    deTitle: "Negation (nicht & kein-)",
    subtitle: "Подробный разбор отрицания по школьному учебнику (Kap. 11.3): как склоняется kein и когда ставится только nicht.",
    level: "A1 · ГЛАВА 12",
    sourceNote: "По материалам учебника «Der Hauptsatz — 11.3 Negation» (стр. 208–209)",
    quickWords: ["nicht", "kein", "keine", "keinen", "der Opa", "die Oma", "der See", "das Auto", "der Ball", "die Puppen", "krank"],
    theory: {
      intro: "В немецком есть два слова для отрицания: «nicht» и «kein-». Главное правило из квиза на стр. 208: «nicht» НИКОГДА не стоит перед «ein, eine, ein» — вместо «nicht ein» немцы склеивают их в одно слово «kein»!",
      blocks: [
        {
          title: "1. Склонение kein- (работает точно так же, как ein / eine / ein)",
          type: "table",
          headers: ["Падеж", "Мужской (der)", "Женский (die)", "Средний (das)", "Мн. число (Plural)"],
          rows: [
            ["Nominativ (кто/что?)", "kein", "keine", "kein", "keine"],
            ["Akkusativ (кого/что?)", "keinen (+en!)", "keine", "kein", "keine"],
            ["Dativ (кому/чему?)", "keinem", "keiner", "keinem", "keinen"]
          ]
        },
        {
          title: "2. Когда что выбирать? (Простой тест)",
          type: "table",
          headers: ["Что отрицаем?", "Выбор", "Примеры со страниц 208–209"],
          rows: [
            ["Существительное БЕЗ опред. артикля", "kein / keine / keinen", "Ich habe keinen Ball. / Paul hat keine Puppen."],
            ["Глагол / действие", "nicht", "Klara kommt heute nicht. / Lernst du nicht gern?"],
            ["Прилагательное (молодой/большой)", "nicht", "Frau und Herr Müller sind nicht jung."],
            ["Слово с «mein / der / die / das»", "nicht", "Das ist nicht mein Buch! / Das ist nicht die Mutter."]
          ]
        },
        {
          title: "Ловушка со страницы 209 (пункт d и h)!",
          type: "tip",
          text: "Если перед существительным уже стоит «mein / dein / der / die / das» (например: «mein Buch» или «meinen kleinen Bruder»), слово kein ставить НЕЛЬЗЯ — отрицаем через NICHT: «Das hier ist nicht mein Buch!», «Ich nehme meinen Bruder nicht mit»."
        }
      ]
    },
    reading: {
      title: "Чтение // Примеры отрицания со страниц 208–209",
      sourceTag: "Упражнение из учебника // 11.3 Negation",
      hint: "Обрати внимание, перед какими словами стоит kein/keine/keinen, а где — nicht.",
      lines: [
        { de: "Susi hat heute kein Deutschbuch dabei.", ru: "У Сюзи сегодня нет с собой учебника немецкого." },
        { de: "Hat Rainer keinen Bruder? Nein, aber er hat eine Schwester.", ru: "У Райнера нет брата? Нет, но у него есть сестра." },
        { de: "Das ist nicht mein Buch und nicht der Freund von Daniel.", ru: "Это не моя книга и не друг Даниэля." },
        { de: "Verena hat keinen Opa und keine Oma.", ru: "У Верены нет дедушки и нет бабушки." }
      ],
      tasks: [
        {
          id: "ch12_r1",
          type: "choice",
          question: "Почему в первом предложении «kein Deutschbuch», а не «keinen»?",
          options: ["Deutschbuch — женского рода", "das Buch — среднего рода (в Akkusativ остаётся kein)", "Потому что это глагол"],
          answer: 1,
          explain: "das Deutschbuch — среднего рода (das), поэтому kein без окончания."
        },
        {
          id: "ch12_r2",
          type: "choice",
          question: "Почему «Das ist nicht mein Buch» с nicht, а не с kein?",
          options: [
            "Потому что перед Buch уже стоит слово «mein»!",
            "Потому что Buch мужского рода",
            "Потому что так звучит красивее"
          ],
          answer: 0,
          explain: "По правилу: если уже есть mein/dein/der/die/das — ставим nicht!"
        },
        {
          id: "ch12_r3",
          type: "choice",
          question: "Что в отрицании относится к мужскому роду «der Opa» в Akkusativ?",
          options: ["kein Opa", "keine Opa", "keinen Opa"],
          answer: 2,
          explain: "hat (имеет кого?) — Akkusativ муж. рода: keinen Opa (и die Oma → keine Oma)."
        }
      ]
    },
    writing: {
      title: "Писание // Задания №2 и №3 со стр. 209",
      sourceTag: "Бланк «Ergänze kein, keinen, keine oder nicht»",
      worksheetMode: true,
      tasks: [
        {
          id: "ch12_w1",
          prompt: "Впиши отрицание: «Wir brauchen heute _____ Atlas.» (der Atlas — м.р., Akkusativ)",
          template: "Wir brauchen heute ______ Atlas.",
          placeholder: "kein / keinen / nicht",
          accepted: ["keinen"],
          caseSensitive: false,
          hint: "brauchen + муж. род (der Atlas) → форма Akkusativ с окончанием -en.",
          explain: "keinen Atlas."
        },
        {
          id: "ch12_w2",
          prompt: "Впиши отрицание: «Susanne geht _____ gern in die Schule.»",
          template: "Susanne geht _____ gern in die Schule.",
          placeholder: "nicht / kein",
          accepted: ["nicht"],
          caseSensitive: false,
          hint: "Отрицаем действие / слово «охотно» (gern), здесь нет существительного без артикля.",
          explain: "Susanne geht nicht gern in die Schule."
        },
        {
          id: "ch12_w3",
          prompt: "Впиши отрицание к «Das sind _____ Äpfel.» (множественное число!)",
          template: "Das sind _____ Äpfel.",
          placeholder: "kein / keine / nicht",
          accepted: ["keine"],
          caseSensitive: false,
          hint: "Множественное число (яблоки — die Äpfel) отрицается через kein + -e.",
          explain: "Das sind keine Äpfel."
        },
        {
          id: "ch12_w4",
          prompt: "Впиши отрицание к прилагательному: «Frau und Herr Müller sind _____ jung.»",
          template: "Frau und Herr Müller sind _____ jung.",
          placeholder: "nicht / keine",
          accepted: ["nicht"],
          caseSensitive: false,
          hint: "jung («молодые») — это прилагательное, поэтому только nicht!",
          explain: "sind nicht jung."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Мини-квиз из учебника (стр. 208)",
      sourceTag: "Quiz: Negation",
      tasks: [
        {
          id: "ch12_g1",
          type: "choice",
          question: "1. После слова «nicht» НИКОГДА не стоит...",
          options: ["ein, eine, ein", "der, die, das", "точка в конце предложения"],
          answer: 0,
          explain: "Прямо из квиза стр. 208: «nicht + ein» не бывает — вместо этого используют kein, keine, kein!"
        },
        {
          id: "ch12_g2",
          type: "choice",
          question: "2. Что стоит после «kein-»?",
          options: ["Глагол", "der, die, das", "Существительное (Nomen) или Прил. + Сущ."],
          answer: 2,
          explain: "kein- всегда относится к существительному (например: keine schlechte Note)."
        },
        {
          id: "ch12_g3",
          type: "choice",
          question: "Выбери правильный мяч в корзину: «___ Klara kommt heute.» → «Klara kommt heute ___ .»",
          options: ["nicht", "kein", "keinen"],
          answer: 0,
          explain: "Отрицаем действие («не придёт сегодня») → Klara kommt heute nicht."
        }
      ]
    }
  },
  {
    id: "ch13",
    num: "13",
    title: "Чьё это? (mein, dein, sein, ihr) и Еда на кухне",
    deTitle: "Possessivartikel & Essen / Küche",
    subtitle: "Притяжательные слова (мой, твой, его, её) и базовый словарь по еде, напиткам, посуде, вкусам и готовке.",
    level: "A1 · ГЛАВА 13",
    sourceNote: "По материалам «Das Übungsheft Willkommen in Deutschland II»",
    quickWords: ["die Gabel", "das Messer", "die Tasse", "der Teller", "die Schüssel", "die Flasche", "die Milch", "der Apfelsaft", "die Marmelade", "der Zucker", "das Salz", "der Pfeffer", "saftig", "sauer", "scharf", "süß", "kochen", "rühren", "schälen", "schneiden"],
    theory: {
      intro: "Притяжательные артикли (мой, твой, его, её) работают так же просто, как ein / eine: для мужского и среднего рода окончаний нет, а для женского рода (die) и множественного числа всегда добавляется -e!",
      blocks: [
        {
          title: "1. Таблица притяжательных слов (mein, dein, sein, ihr)",
          type: "table",
          headers: ["Артикль слова", "mein (мой)", "dein (твой)", "sein (его)", "ihr (её)"],
          rows: [
            ["der (м.р., Hund)", "mein Hund", "dein Hund", "sein Hund", "ihr Hund"],
            ["das (ср.р., Buch)", "mein Buch", "dein Buch", "sein Buch", "ihr Buch"],
            ["die (ж.р., Katze / Spinne)", "meine Katze", "deine Katze", "seine Spinne", "ihre Katze"],
            ["die (мн. число, Bücher)", "meine Bücher", "deine Bücher", "seine Bücher", "ihre Bücher"]
          ]
        },
        {
          title: "2. Кухня, вкусы и действия (с разворота учебника)",
          type: "table",
          headers: ["Посуда", "Вкусы", "Действия на кухне", "Напитки и продукты"],
          rows: [
            ["die Gabel (вилка)", "saftig (сочный)", "kochen (варить/готовить)", "die Milch (молоко)"],
            ["das Messer (нож)", "sauer (кислый)", "rühren (мешать)", "der Apfelsaft (ябл. сок)"],
            ["der Löffel (ложка)", "scharf (острый)", "schälen (чистить)", "der Zucker (сахар)"],
            ["die Schüssel (миска)", "süß (сладкий)", "schneiden (резать)", "das Salz / der Pfeffer"]
          ]
        },
        {
          title: "Не путай «sein» (его) и «ihr» (её)!",
          type: "tip",
          text: "1) «sein / seine» — принадлежит мужчине/мальчику (его собака = sein Hund, его паук = seine Spinne).\n2) «ihr / ihre» — принадлежит женщине/девочке (её заяц = ihr Hase, её кошка = ihre Katze). Окончание -e ставится по РОДУ самого предмета/животного!"
        }
      ]
    },
    reading: {
      title: "Чтение // На кухне и дома с животными",
      sourceTag: "Диалог и фразы из Willkommen in Deutschland II",
      hint: "Нажимай на любые названия продуктов, посуды и глаголы готовки, чтобы собрать их в Словарь!",
      lines: [
        { de: "Das ist ihr Hase und das ist ihre Katze.", ru: "Это её заяц и это её кошка." },
        { de: "Das ist sein Hund und das ist seine Spinne.", ru: "Это его собака и это его паук." },
        { de: "Ich schäle den Apfel und schneide das Brot mit dem Messer.", ru: "Я чищу яблоко и режу хлеб ножом." },
        { de: "Der Apfelsaft ist süß und saftig, aber der Pfeffer ist scharf.", ru: "Яблочный сок сладкий и сочный, а перец острый." },
        { de: "Möchtest du Tee mit Zucker oder Milch? Ja, bitte!", ru: "Хочешь чай с сахаром или молоком? Да, пожалуйста!" }
      ],
      tasks: [
        {
          id: "ch13_r1",
          type: "choice",
          question: "Чем режут хлеб (mit dem Messer)?",
          options: ["Вилкой", "Ложкой", "Ножом", "Тарелкой"],
          answer: 2,
          explain: "das Messer = нож."
        },
        {
          id: "ch13_r2",
          type: "choice",
          question: "Какой вкус у перца (der Pfeffer)?",
          options: ["süß (сладкий)", "scharf (острый)", "sauer (кислый)"],
          answer: 1,
          explain: "der Pfeffer ist scharf (острый). А saftig = сочный, süß = сладкий."
        },
        {
          id: "ch13_r3",
          type: "choice",
          question: "Чей паук во второй строке (Das ist seine Spinne)?",
          options: ["Её паук", "Его паук", "Мой паук"],
          answer: 1,
          explain: "sein/seine = его (а -e на конце потому что die Spinne женского рода!)."
        }
      ]
    },
    writing: {
      title: "Писание // Притяжательные артикли и слова с листа",
      sourceTag: "Практика по Willkommen in Deutschland II",
      worksheetMode: true,
      tasks: [
        {
          id: "ch13_w1",
          prompt: "Впиши «её» для «die Katze» (кошка — женский род!):",
          template: "Das ist ____ Katze.",
          placeholder: "ihr / ihre / seine",
          accepted: ["ihre"],
          caseSensitive: false,
          hint: "«Её» — основа ihr, плюс окончание -e потому что Katze женского рода.",
          explain: "Das ist ihre Katze."
        },
        {
          id: "ch13_w2",
          prompt: "Впиши «его» для «der Hund» (собака — мужской род!):",
          template: "Das ist ____ Hund.",
          placeholder: "sein / seine / ihr",
          accepted: ["sein"],
          caseSensitive: false,
          hint: "Для мужского рода (der Hund) окончание -e не добавляется.",
          explain: "Das ist sein Hund."
        },
        {
          id: "ch13_w3",
          prompt: "Переведи на немецкий «сладкий» (используй кнопку ü и ß):",
          template: "Der Saft ist ___.",
          placeholder: "süß",
          accepted: ["süß"],
          caseSensitive: false,
          hint: "Буква s + ü + ß.",
          explain: "süß = сладкий."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Род притяжательных слов и лексика",
      sourceTag: "Тест по гл. 13",
      tasks: [
        {
          id: "ch13_g1",
          type: "choice",
          question: "Как сказать «моя тарелка» (der Teller — муж. род!)?",
          options: ["meine Teller", "mein Teller", "meinen Teller"],
          answer: 1,
          explain: "Несмотря на «моя» в русском, der Teller в немецком мужского рода → mein Teller!"
        },
        {
          id: "ch13_g2",
          type: "choice",
          question: "Что означает глагол «schälen»?",
          options: ["Варить", "Чистить от кожуры", "Перемешивать", "Наливать"],
          answer: 1,
          explain: "kochen = варить, rühren = мешать, schälen = чистить, schneiden = резать."
        },
        {
          id: "ch13_g3",
          type: "choice",
          question: "Выбери правильную пару «его кошка»:",
          options: ["sein Katze", "seine Katze", "ihre Katze"],
          answer: 1,
          explain: "Его = sein, а у слова die Katze женский род, значит добавляем -e → seine Katze."
        }
      ]
    }
  },
  {
    id: "ch14",
    num: "14",
    title: "Дательный падеж с предлогом mit (Dativ)",
    deTitle: "Ich fahre mit dem Auto (Kap. 17 · A2)",
    subtitle: "Выходим на уровень A2: как меняются артикли после предлога «mit» (на транспорте и с людьми) и правило -n во мн. числе.",
    level: "A2 · ДАТИВ",
    sourceNote: "По материалам Grammatik aktiv A2 (гл. 17, стр. 44)",
    quickWords: ["mit", "das Auto", "das Fahrrad", "der Zug", "die Straßenbahn", "die U-Bahn", "das Taxi", "der Bus", "die Rollschuhe", "die Freundin", "die Kollegin", "die Gäste"],
    theory: {
      intro: "На странице 44 дан Дательный падеж (Dativ — вопрос «wem?» кому? или после предлога «mit» с кем / на чём). В Dativ мужской (der) и средний (das) род ведут себя одинаково!",
      blocks: [
        {
          title: "1. Главная шпаргалка падежей (со стр. 44)",
          type: "table",
          headers: ["Род", "Nominativ (кто/что)", "Dativ (после mit): опред.", "Dativ (после mit): неопред."],
          rows: [
            ["Мужской (der)", "der Mann / ein Mann", "dem Mann (mit dem Zug)", "einem Mann (mit einem Freund)"],
            ["Средний (das)", "das Kind / ein Kind", "dem Kind (mit dem Auto)", "einem Kind (mit einem Mädchen)"],
            ["Женский (die)", "die Frau / eine Frau", "der Frau (mit der U-Bahn)", "einer Frau (mit einer Freundin)"],
            ["Мн. число (Plural)", "die Leute / —", "den Leuten (+ n к слову!)", "— Leuten (БЕЗ ein! + n!)"]
          ]
        },
        {
          title: "3 золотых правила со страницы 44",
          type: "tip",
          text: "1) В Dativ мужской (der) и средний (das) род одинаковы: оба дают dem / einem / keinem / meinem!\n2) Женский род (die) в Dativ превращается в der / einer (НЕ путай с мужским родом в Nominativ!): «mit der Straßenbahn» (на трамвае).\n3) Во множественном числе в Dativ существительное само получает букву -n в конце (кроме слов на -s, как Autos): «mit den Rollschuhen», «mit Freunden», «mit Gästen» — и без артикля «ein»!"
        }
      ]
    },
    reading: {
      title: "Чтение // На чём ты едешь на работу и с кем в кино?",
      sourceTag: "Упражнения №1 и №2 со стр. 44",
      hint: "Обращай внимание на окончания артиклей dem / der / den и einem / einer после слова mit.",
      lines: [
        { de: "Ich fahre mit dem Auto, mit dem Zug oder mit dem Bus zur Arbeit.", ru: "Я езжу на работу на машине, на поезде или на автобусе." },
        { de: "Anna fährt lieber mit der U-Bahn oder mit der Straßenbahn.", ru: "Анна предпочитает ездить на метро или на трамвае." },
        { de: "Die Kinder fahren mit den Rollschuhen oder mit dem Fahrrad.", ru: "Дети катаются на роликах или на велосипеде." },
        { de: "Heute gehe ich mit einer Freundin und mit einem Kollegen ins Kino.", ru: "Сегодня я иду в кино с подругой и с коллегой." }
      ],
      tasks: [
        {
          id: "ch14_r1",
          type: "choice",
          question: "На каком транспорте предпочитает ездить Анна?",
          options: ["На такси и машине", "На метро и трамвае", "На велосипеде", "На роликах"],
          answer: 1,
          explain: "«mit der U-Bahn oder mit der Straßenbahn» — на метро или на трамвае."
        },
        {
          id: "ch14_r2",
          type: "choice",
          question: "Почему во фразе «mit der Straßenbahn» стоит der, хотя Straßenbahn женского рода?",
          options: [
            "Это слово вдруг стало мужского рода",
            "В Dativ (после mit) артикль женского рода die меняется на der!",
            "Потому что это множественное число"
          ],
          answer: 1,
          explain: "Именно так работает Dativ для женского рода: die → der (и eine → einer)."
        },
        {
          id: "ch14_r3",
          type: "choice",
          question: "Почему у слова «Rollschuhen» появилась буква -n на конце?",
          options: [
            "В Dativ множественного числа к существительному добавляется -n!",
            "Это опечатка",
            "Так пишется в единственном числе"
          ],
          answer: 0,
          explain: "die Rollschuhe → mit den Rollschuhen (Dativ Plural всегда прибавляет -n, кроме слов на -s как Autos)."
        }
      ]
    },
    writing: {
      title: "Писание // Задания №1 и №2 со стр. 44",
      sourceTag: "Бланк Grammatik aktiv A2 (стр. 44)",
      worksheetMode: true,
      tasks: [
        {
          id: "ch14_w1",
          prompt: "Впиши определённый артикль в Dativ: «mit ____ Taxi» (das Taxi)",
          template: "7. mit ____ Taxi",
          placeholder: "dem / der / den",
          accepted: ["dem"],
          caseSensitive: false,
          hint: "Средний род (das) в Dativ даёт dem (так же, как мужской род).",
          explain: "mit dem Taxi."
        },
        {
          id: "ch14_w2",
          prompt: "Впиши определённый артикль в Dativ: «mit ____ U-Bahn» (die U-Bahn)",
          template: "5. mit ____ U-Bahn",
          placeholder: "dem / der / den",
          accepted: ["der"],
          caseSensitive: false,
          hint: "Женский род (die) в Dativ превращается в der!",
          explain: "mit der U-Bahn."
        },
        {
          id: "ch14_w3",
          prompt: "Впиши неопределённый артикль в Dativ: «mit ____ Mädchen» (das Mädchen)",
          template: "4. mit ____ Mädchen",
          placeholder: "einem / einer",
          accepted: ["einem"],
          caseSensitive: false,
          hint: "Слово «девочка» (das Mädchen) в немецком СРЕДНЕГО рода → как и das Auto, даёт einem!",
          explain: "mit einem Mädchen."
        },
        {
          id: "ch14_w4",
          prompt: "Впиши неопределённый артикль в Dativ: «mit ____ Kollegin» (die Kollegin)",
          template: "5. mit ____ Kollegin",
          placeholder: "einem / einer",
          accepted: ["einer"],
          caseSensitive: false,
          hint: "Женский род (die Kollegin) после mit → einer.",
          explain: "mit einer Kollegin."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Ловушки Dativ (стр. 44)",
      sourceTag: "Проверка сложных мест",
      tasks: [
        {
          id: "ch14_g1",
          type: "choice",
          question: "Как правильно сказать «с друзьями / с гостями» (неопред. множественное число, стр. 44)?",
          options: [
            "mit einem Freunden / mit einem Gästen",
            "mit Freunden / mit Gästen (без артикля ein!)",
            "mit einer Freunden"
          ],
          answer: 1,
          explain: "У неопределённого множественного числа в немецком НЕТ артикля (ведь «ein» = один!). Правильно просто: mit Freunden, mit Gästen (+ -n в конце!)."
        },
        {
          id: "ch14_g2",
          type: "choice",
          question: "Какое из этих словосочетаний верно?",
          options: ["Wir fahren mit zwei Auton.", "Wir fahren mit zwei Autos.", "Wir fahren mit dem Straßenbahn."],
          answer: 1,
          explain: "У слов с -s во множественном числе (Autos) буква -n в Dativ НЕ добавляется! И правильно «mit der Straßenbahn»."
        },
        {
          id: "ch14_g3",
          type: "choice",
          question: "Выбери верный вариант: «mit ___ Zug» (der Zug)",
          options: ["mit der Zug", "mit den Zug", "mit dem Zug"],
          answer: 2,
          explain: "der Zug (муж. род) в Dativ → mit dem Zug."
        }
      ]
    }
  },
  {
    id: "ch15",
    num: "15",
    title: "Скороговорки и стихи Elfchen (Тренировка чтения)",
    deTitle: "Zungenbrecher & Elfchen",
    subtitle: "Практикуем беглое чтение, свистящие звуки (s, ß, z, zw) и учимся разбирать 5-строчные стихи Elfchen.",
    level: "A1–A2 · ЧТЕНИЕ",
    sourceNote: "По материалам листа «8. Übung: Zungenbrecher & 11. Elfchen»",
    quickWords: ["der Tiger", "die Bienen", "leise", "fleißig", "die Wiese", "die Meise", "der Fuß", "die Füße", "nass", "wissen", "sauer"],
    theory: {
      intro: "Скороговорки (Zungenbrecher) созданы специально для тренировки сложных для иностранцев звуков: разницы между s [з] и ß/ss [с], сочетаний ei [ай] и ie [и:], а также zw [цв]. А Elfchen — это короткое стихотворение ровно из 11 слов!",
      blocks: [
        {
          title: "1. На что тренируются скороговорки с твоего листа",
          type: "table",
          headers: ["Звук", "Слова с листа", "Как читать чисто"],
          rows: [
            ["ei [ай] vs ie [и:]", "vier [фи́ар] · sieben [зи́бэн] · weiß [вайс] · leise [ла́йзэ]", "ie = долгое И, ei = АЙ!"],
            ["s [з] vs ß/ss [с]", "leise [ла́йзэ] · wissen [ви́сэн] · Fluss [флус] · Fuß [фус]", "Одинокая s между гласными звенит как [з]"],
            ["zw [цв]", "zwei [цвай] · zwitschert [цви́тчерт] · Zweig [цвайк]", "Не «зв», а чёткое «цв»!"]
          ]
        },
        {
          title: "2. Схема стихотворения Elfchen (ровно 11 слов в 5 строках)",
          type: "table",
          headers: ["Строка", "Сколько слов", "Пример с листа (про воду)"],
          rows: [
            ["1 строка", "1 слово (тема/чувство)", "nass (мокро)"],
            ["2 строка", "2 слова (кто/что)", "das Wasser (вода)"],
            ["3 строка", "3 слова (где/что делает)", "fließt im Fluss (течёт в реке)"],
            ["4 строка", "4 слова (о себе)", "mein Fuß ist nass (моя нога мокрая)"],
            ["5 строка", "1 слово (итог)", "Flusswasser (речная вода)"]
          ]
        },
        {
          title: "Попробуй слушать и повторять!",
          type: "tip",
          text: "Во вкладке «Чтение» жми «🔊 Слушать» на каждой скороговорке и старайся прочитать вслух сразу за диктором."
        }
      ]
    },
    reading: {
      title: "Чтение // Скороговорки (Zungenbrecher) с листа",
      sourceTag: "Лист 8. Übung: Zungenbrecher",
      hint: "Нажимай на слова для перевода в словарь и слушай каждую фразу через кнопку «🔊 Слушать».",
      lines: [
        { de: "Vier liebe kleine weiße Tiger liegen leise auf der Wiese.", ru: "Четыре милых маленьких белых тигра тихо лежат на лугу." },
        { de: "Sieben kleine Bienen fliegen leise und fleißig auf viele weiße Wiesenblüten.", ru: "Семь маленьких пчёл тихо и прилежно летят на многие белые луговые цветы." },
        { de: "Das Wasser im großen Fluss fließt sehr langsam zur See.", ru: "Вода в большой реке течёт очень медленно к морю." },
        { de: "Die liebe kleine Meise zwitschert leise auf dem schneeweißen Zweig.", ru: "Милая маленькая синичка тихо щебечет на белоснежной ветке." },
        { de: "Ein Fuß im Fluss macht einen nassen Fuß, zwei Füße im Fluss machen zwei nasse Füße.", ru: "Одна нога в реке делает мокрую ногу, две ноги в реке делают две мокрые ноги." }
      ],
      tasks: [
        {
          id: "ch15_r1",
          type: "choice",
          question: "Что делают семь маленьких пчёл (Sieben kleine Bienen)?",
          options: ["Спят на тиграх", "Тихо и усердно летят на луговые цветы", "Плывут к морю"],
          answer: 1,
          explain: "«fliegen leise und fleißig auf viele weiße Wiesenblüten»."
        },
        {
          id: "ch15_r2",
          type: "choice",
          question: "Как движется вода в большой реке (Das Wasser im großen Fluss)?",
          options: ["Очень быстро", "Очень медленно (sehr langsam)", "Не течёт"],
          answer: 1,
          explain: "«fließt sehr langsam zur See» — течёт очень медленно к морю."
        },
        {
          id: "ch15_r3",
          type: "choice",
          question: "Кто щебечет на белоснежной ветке?",
          options: ["Синица (die Meise)", "Тигр (der Tiger)", "Пчела (die Biene)"],
          answer: 0,
          explain: "«Die liebe kleine Meise zwitschert...» — синица щебечет."
        }
      ]
    },
    writing: {
      title: "Писание // Тренируем s/ß, числа и Elfchen",
      sourceTag: "Практика по скороговоркам",
      worksheetMode: true,
      tasks: [
        {
          id: "ch15_w1",
          prompt: "Впиши число 24 по-немецки (прямо из 9-й скороговорки, помни: сначала единицы + und + десятки!):",
          template: "24 → ________________",
          placeholder: "vierundzwanzig",
          accepted: ["vierundzwanzig"],
          caseSensitive: false,
          hint: "Буквально «четыре-и-двадцать»: vier + und + zwanzig.",
          explain: "vierundzwanzig (24)."
        },
        {
          id: "ch15_w2",
          prompt: "Напиши «нога» (ступня) с буквой ß и артиклем:",
          template: "___ ___",
          placeholder: "der Fuß",
          accepted: ["der Fuß"],
          caseSensitive: true,
          hint: "В скороговорке №10: «Ein Fuß...» (муж. род, долгая u → ß).",
          explain: "der Fuß (мн. число: die Füße)."
        },
        {
          id: "ch15_w3",
          prompt: "Напиши слово «знает / знаю» из скороговорки №4 («Wer weiß, dass...»):",
          template: "Wer ____, dass er nicht alles ____?",
          placeholder: "weiß",
          accepted: ["weiß"],
          caseSensitive: false,
          hint: "В слове используется дифтонг ei и буква ß на конце.",
          explain: "Wer weiß... (от глагола wissen)."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Логика Elfchen и звуков",
      sourceTag: "Тест по гл. 15",
      tasks: [
        {
          id: "ch15_g1",
          type: "choice",
          question: "Сколько всего слов должно быть в стихотворении Elfchen (от немецкого elf = 11)?",
          options: ["8 слов", "11 слов (1+2+3+4+1)", "15 слов"],
          answer: 1,
          explain: "Elfchen = «одиннадцатисловник»: 1 + 2 + 3 + 4 + 1 = ровно 11 слов."
        },
        {
          id: "ch15_g2",
          type: "choice",
          question: "Чем отличаются «die See» и «der See»?",
          options: [
            "Ничем, это одно слово",
            "die See — море, а der See — озеро!",
            "der See — река"
          ],
          answer: 1,
          explain: "Крутой факт немецкого: с артиклем die слово See значит «море» (zur See — к морю), а с артиклем der (как в гл. 12: kein See) — «озеро»!"
        },
        {
          id: "ch15_g3",
          type: "choice",
          question: "Как читается слово «fleißig» (прилежный)?",
          options: ["[фли́сихь]", "[фла́йсихь]", "[фля́йзиг]"],
          answer: 1,
          explain: "ei = [ай], ß = [с], -ig в конце = [ихь] → [фла́йсихь]."
        }
      ]
    }
  },
  {
    id: "ch16",
    num: "16",
    title: "Магазины и где что купить",
    deTitle: "Einkaufsmöglichkeiten",
    subtitle: "Названия 8 типов магазинов в Германии (Apotheke, Drogerie, Bäckerei, Markt...) и что в каждом из них продаётся.",
    level: "A1 · ГЛАВА 16",
    sourceNote: "По материалам листа «Einkaufsmöglichkeiten»",
    quickWords: ["das Einkaufszentrum", "der Supermarkt", "die Apotheke", "das Elektrofachgeschäft", "die Drogerie", "die Bäckerei", "das Bekleidungsgeschäft", "der Markt", "die Salben", "die Handtücher", "die Taschentücher", "die Jacken", "der Mülleimer"],
    theory: {
      intro: "В Германии магазины чётко делятся по товарам. Например, лекарства и мази (Salben) покупают в Apotheke, а мыло, шампуни и платки (Seife, Taschentücher) — в Drogerie (магазины вроде dm или Rossmann).",
      blocks: [
        {
          title: "1. Восемь мест для покупок с твоего листа",
          type: "table",
          headers: ["Магазин", "Что это", "Что там покупают (задание 2)"],
          rows: [
            ["die Bäckerei", "пекарня / булочная", "Brot (хлеб), Brötchen (булочки)"],
            ["die Apotheke", "аптека", "Salben (мази), Tabletten (лекарства)"],
            ["die Drogerie", "дрогерия (химия и уход)", "Seife (мыло), Taschentücher (платки)"],
            ["der Supermarkt", "супермаркет", "Pizza, Wurst, Brot, Salat, Mülleimer"],
            ["der Markt", "рынок (под открытым небом)", "Salat, Obst, Tomate, Gurke, Wurst"],
            ["das Elektrofachgeschäft", "магазин электроники", "Handys (телефоны), компьютерная техника"],
            ["das Bekleidungsgeschäft", "магазин одежды", "Jacken (куртки), Hosen, Kleider"],
            ["das Einkaufszentrum", "торговый центр (ТЦ)", "Handtücher, Kuscheltiere, Mülleimer, всё сразу"]
          ]
        },
        {
          title: "Как сказать «В магазине...» (понадобится в диалоге с партнёром!)",
          type: "tip",
          text: "• Для слов с артиклем die (Apotheke, Drogerie, Bäckerei) → «in der»: Ich kaufe Brot in der Bäckerei.\n• Для слов с der / das (Supermarkt, Markt, Einkaufszentrum) → «im» (или «auf dem Markt»): Ich kaufe Handys im Elektrofachgeschäft."
        }
      ]
    },
    reading: {
      title: "Чтение // Где что купить в городе",
      sourceTag: "Лексика листа Einkaufsmöglichkeiten",
      hint: "Нажимай на названия магазинов и товаров, чтобы сохранить их в Словарь с транскрипцией.",
      lines: [
        { de: "Morgens kaufe ich frisches Brot in der Bäckerei.", ru: "Утром я покупаю свежий хлеб в пекарне." },
        { de: "In der Apotheke gibt es Salben und Tabletten.", ru: "В аптеке есть мази и таблетки." },
        { de: "Seife und Taschentücher kaufe ich in der Drogerie.", ru: "Мыло и носовые платки я покупаю в дрогерии." },
        { de: "Handys gibt es im Elektrofachgeschäft und Jacken im Bekleidungsgeschäft.", ru: "Телефоны есть в магазине электроники, а куртки — в магазине одежды." },
        { de: "Auf dem Markt kaufe ich Salat, Tomaten und Gurken.", ru: "На рынке я покупаю салат, помидоры и огурцы." }
      ],
      tasks: [
        {
          id: "ch16_r1",
          type: "choice",
          question: "Куда пойти за мазью (Salben)?",
          options: ["in die Bäckerei", "in die Apotheke", "ins Bekleidungsgeschäft"],
          answer: 1,
          explain: "Salben (мази) и лекарства продаются в аптеке — die Apotheke."
        },
        {
          id: "ch16_r2",
          type: "choice",
          question: "Где продаются мобильные телефоны (Handys)?",
          options: ["im Elektrofachgeschäft", "in der Drogerie", "auf dem Markt"],
          answer: 0,
          explain: "das Elektrofachgeschäft = специализированный магазин электроники."
        },
        {
          id: "ch16_r3",
          type: "choice",
          question: "Где можно купить свежие куртки (Jacken)?",
          options: ["in der Drogerie", "im Bekleidungsgeschäft", "in der Bäckerei"],
          answer: 1,
          explain: "das Bekleidungsgeschäft (от Kleidung — одежда) = магазин одежды."
        }
      ]
    },
    writing: {
      title: "Писание // Выпиши названия магазинов и товаров",
      sourceTag: "Бланк по листу Einkaufsmöglichkeiten",
      worksheetMode: true,
      tasks: [
        {
          id: "ch16_w1",
          prompt: "Напиши название «пекарня» с артиклем и умлаутом ä:",
          template: "Brot kauft man in ___ ________.",
          placeholder: "die Bäckerei",
          accepted: ["die Bäckerei", "Bäckerei", "der Bäckerei"],
          caseSensitive: true,
          hint: "Слово женского рода die B + ä + ckerei (после in в Dativ — der Bäckerei).",
          explain: "die Bäckerei (in der Bäckerei)."
        },
        {
          id: "ch16_w2",
          prompt: "Напиши слово «аптека» по-немецки (с заглавной буквы):",
          template: "Salben → die ________",
          placeholder: "Apotheke",
          accepted: ["Apotheke", "die Apotheke"],
          caseSensitive: true,
          hint: "Пишется через th: Apo + theke.",
          explain: "die Apotheke."
        },
        {
          id: "ch16_w3",
          prompt: "Напиши слово «рынок» с артиклем:",
          template: "Salat, Obst → ___ _____",
          placeholder: "der Markt",
          accepted: ["der Markt", "Markt"],
          caseSensitive: true,
          hint: "Короткое слово мужского рода der M + arkt.",
          explain: "der Markt."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Артикли магазинов и продуктов",
      sourceTag: "Тест по гл. 16",
      tasks: [
        {
          id: "ch16_g1",
          type: "choice",
          question: "Какой артикль у всех сложных слов на -geschäft (Elektrofachgeschäft, Bekleidungsgeschäft)?",
          options: ["der", "die", "das"],
          answer: 2,
          explain: "В немецком род длинного слова определяется по ПОСЛЕДНЕМУ слову: das Geschäft → значит das Bekleidungsgeschäft и das Elektrofachgeschäft!"
        },
        {
          id: "ch16_g2",
          type: "choice",
          question: "Где лучше всего купить мягкие игрушки (Kuscheltiere) и полотенца (Handtücher) с листа?",
          options: ["in der Apotheke", "im Einkaufszentrum", "in der Bäckerei"],
          answer: 1,
          explain: "das Einkaufszentrum (торговый центр) объединяет разные отделы, включая текстиль и игрушки."
        },
        {
          id: "ch16_g3",
          type: "choice",
          question: "Выбери верный перевод «die Drogerie»:",
          options: ["Аптека (только рецептурные лекарства)", "Магазин бытовой химии, мыла, косметики и гигиены", "Продуктовый рынок"],
          answer: 1,
          explain: "Drogerie (например, dm или Rossmann) — это именно товары для ухода, мыло, кремы и бытовая химия."
        }
      ]
    }
  },
  {
    id: "ch17",
    num: "17",
    title: "Противоположности — Антонимы (Gegensätze)",
    deTitle: "Gegensätze (стр. 13–14)",
    subtitle: "22 важнейшие пары прилагательных-противоположностей: новый–старый, полный–пустой, открыт–закрыт, сладкий–кислый.",
    level: "A1 · ГЛАВА 17",
    sourceNote: "По материалам рабочих листов «Gegensätze» (стр. 13 и 14)",
    quickWords: ["billig", "teuer", "heil", "kaputt", "alt", "jung", "schnell", "langsam", "weiß", "schwarz", "süß", "sauer", "hässlich", "kurz", "lang", "schwer", "leicht", "eckig", "rund", "traurig", "fröhlich", "hart", "weich", "voll", "leer", "heiß", "kalt", "dick", "dünn", "groß", "klein", "hell", "dunkel"],
    theory: {
      intro: "Прилагательные в конце предложения после «ist / sind» НЕ меняют окончания (всегда пишется «groß», «alt», «klein» — без -e!) и всегда пишутся с маленькой буквы.",
      blocks: [
        {
          title: "1. Главные пары со страницы 13",
          type: "table",
          headers: ["Слово", "Антоним", "Перевод пары"],
          rows: [
            ["billig", "teuer", "дешёвый ↔ дорогой"],
            ["heil", "kaputt", "целый ↔ сломанный/разбитый"],
            ["an", "aus", "включено ↔ выключено (о лампе)"],
            ["jung", "alt", "молодой ↔ старый"],
            ["schnell", "langsam", "быстрый ↔ медленный"],
            ["weiß", "schwarz", "белый ↔ чёрный"],
            ["süß", "sauer", "сладкий ↔ кислый"],
            ["schön", "hässlich", "красивый ↔ некрасивый"],
            ["kurz", "lang", "короткий ↔ длинный"],
            ["leicht", "schwer", "лёгкий ↔ тяжёлый"]
          ]
        },
        {
          title: "2. Главные пары со страницы 14",
          type: "table",
          headers: ["Слово", "Антоним", "Перевод пары"],
          rows: [
            ["eckig", "rund", "угловатый/квадратный ↔ круглый"],
            ["auf", "zu", "открыто ↔ закрыто (окно, дверь)"],
            ["neu", "alt", "новый ↔ старый"],
            ["traurig", "fröhlich", "грустный ↔ весёлый"],
            ["hart", "weich", "твёрдый ↔ мягкий"],
            ["voll", "leer", "полный ↔ пустой"],
            ["heiß", "kalt", "горячий ↔ холодный"],
            ["dick", "dünn", "толстый ↔ тонкий/худой"],
            ["klein", "groß", "маленький ↔ большой"],
            ["hell", "dunkel", "светлый ↔ тёмный"]
          ]
        },
        {
          title: "2 частые опечатки из тетради (стр. 14)!",
          type: "tip",
          text: "1) «Весёлый» пишется «fröhlich» с буквой Ö (не «frühlich» — früh это «рано»!).\n2) В предложении «Nein, er ist groß» прилагательное пишется с маленькой буквы g и БЕЗ буквы -e в конце (не «Große»!)."
        }
      ]
    },
    reading: {
      title: "Чтение // Мини-диалоги с антонимами (стр. 13–14)",
      sourceTag: "Диалоги «Gegensätze» // Lesen",
      hint: "Читай пары и проверяй, как каждое прилагательное переводится.",
      lines: [
        { de: "Diese Tasse ist heil und diese Tasse ist kaputt.", ru: "Эта чашка целая, а эта чашка разбитая." },
        { de: "Der Zucker ist süß und die Zitrone ist sauer.", ru: "Сахар сладкий, а лимон кислый." },
        { de: "Ist das Glas voll? Nein, es ist leer.", ru: "Стакан полный? Нет, он пустой." },
        { de: "Ist der Junge traurig? Nein, er ist fröhlich.", ru: "Мальчик грустный? Нет, он весёлый." },
        { de: "Ist es in der Nacht hell? Nein, es ist in der Nacht dunkel.", ru: "Ночью светло? Нет, ночью темно." }
      ],
      tasks: [
        {
          id: "ch17_r1",
          type: "choice",
          question: "Что означает фраза «Diese Tasse ist heil»?",
          options: ["Чашка грязная", "Чашка целая", "Чашка горячая"],
          answer: 1,
          explain: "heil = целый, неразбитый (антоним к kaputt)."
        },
        {
          id: "ch17_r2",
          type: "choice",
          question: "Какое слово противоположно «voll» (полный)?",
          options: ["leicht", "leer", "lang", "laut"],
          answer: 1,
          explain: "voll (полный) ↔ leer (пустой)."
        },
        {
          id: "ch17_r3",
          type: "choice",
          question: "Какое слово противоположно «traurig» (грустный)?",
          options: ["fröhlich", "freundlich", "früh"],
          answer: 0,
          explain: "traurig (грустный) ↔ fröhlich (весёлый)."
        }
      ]
    },
    writing: {
      title: "Писание // Допиши антоним (стр. 13 и 14)",
      sourceTag: "Бланк «Schreiben Sie» (стр. 13–14)",
      worksheetMode: true,
      tasks: [
        {
          id: "ch17_w1",
          prompt: "Допиши антоним к «traurig» (следи за умлаутом ö!):",
          template: "Ist der Junge traurig? Nein, er ist ________.",
          placeholder: "fröhlich",
          accepted: ["fröhlich"],
          caseSensitive: true,
          hint: "fr + ö + hlich, с маленькой буквы!",
          explain: "fröhlich (весёлый)."
        },
        {
          id: "ch17_w2",
          prompt: "Допиши антоним к «klein» (маленький) после «ist» (без -e и с маленькой буквы!):",
          template: "Ist der Kleiderschrank klein? Nein, er ist ____.",
          placeholder: "groß",
          accepted: ["groß"],
          caseSensitive: true,
          hint: "gro + ß, без окончания -e!",
          explain: "er ist groß."
        },
        {
          id: "ch17_w3",
          prompt: "Допиши антоним к «leicht» (лёгкий):",
          template: "Dieses Gewicht ist leicht und dieses Gewicht ist ______.",
          placeholder: "schwer",
          accepted: ["schwer"],
          caseSensitive: false,
          hint: "Начинается на schw...",
          explain: "schwer = тяжёлый."
        },
        {
          id: "ch17_w4",
          prompt: "Допиши антоним к «zu» (закрыта):",
          template: "Ist die Tür zu? Nein, sie ist ___.",
          placeholder: "auf",
          accepted: ["auf"],
          caseSensitive: false,
          hint: "Короткое слово из 3 букв (открыта).",
          explain: "sie ist auf (двери/окна: auf ↔ zu)."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Точные пары антонимов",
      sourceTag: "Тест по стр. 13–14",
      tasks: [
        {
          id: "ch17_g1",
          type: "choice",
          question: "Выбери антоним к «eckig» (квадратный/угловатый):",
          options: ["klein", "rund", "kurz", "hart"],
          answer: 1,
          explain: "eckig (угловатый) ↔ rund (круглый): Ist der Ball eckig? Nein, er ist rund."
        },
        {
          id: "ch17_g2",
          type: "choice",
          question: "Выбери правильный антоним к «heiß» (горячий):",
          options: ["kalt", "dunkel", "kaputt"],
          answer: 0,
          explain: "heiß (горячий) ↔ kalt (холодный)."
        },
        {
          id: "ch17_g3",
          type: "choice",
          question: "Выбери антоним к «hart» (твёрдый, о пере/подушке):",
          options: ["leer", "weich", "dünn"],
          answer: 1,
          explain: "hart (твёрдый) ↔ weich (мягкий): Die Feder ist weich."
        }
      ]
    }
  },
  {
    id: "ch18",
    num: "18",
    title: "Распорядок дня, время суток и предлоги времени",
    deTitle: "Test Lektion 5 · Tagesablauf",
    subtitle: "Время суток (Morgen/Mittag/Abend/Nacht), официальное время (13.20), отделяемые приставки (auf|stehen) и предлоги am / um / von ... bis.",
    level: "A1 · ГЛАВА 18",
    sourceNote: "По материалам «Test Lektion 5» (Schritte plus Neu) и заданию №14 (стр. 8)",
    quickWords: ["der Morgen", "der Mittag", "der Abend", "die Nacht", "aufstehen", "aufräumen", "frühstücken", "schläft", "von", "bis", "die Pause", "der Freitag", "das Kino", "die Küche"],
    theory: {
      intro: "В этой главе собраны 4 главные темы из контрольного теста Lektion 5: 1) время суток, 2) разница между официальным и разговорным временем, 3) предлоги времени и 4) глаголы с отделяемой приставкой.",
      blocks: [
        {
          title: "1. Время суток (Tageszeiten) и предлоги",
          type: "table",
          headers: ["Часы", "Время суток", "С каким предлогом?"],
          rows: [
            ["5–9 Uhr", "der Morgen (утро)", "am Morgen (утром)"],
            ["12–13 Uhr", "der Mittag (полдень)", "am Mittag (в полдень)"],
            ["17–22 Uhr", "der Abend (вечер)", "am Abend (вечером)"],
            ["22–5 Uhr", "die Nacht (ночь)", "in der Nacht! (исключение — НЕ am!)"]
          ]
        },
        {
          title: "2. Предлоги времени и Официальное время (offiziell vs privat)",
          type: "table",
          headers: ["Вопрос / Формат", "Правило", "Пример со страницы теста"],
          rows: [
            ["Точный час (Когда?)", "um", "Um zwölf. / Um acht."],
            ["День недели / часть дня", "am", "Am Freitag. / Am Abend."],
            ["Промежуток «От ... до ...»", "von ... bis ...", "Von zwölf bis eins. (НЕ «um zwölf bis eins»!)"],
            ["13.20 (offiziell)", "Часы + Uhr + минуты", "dreizehn Uhr zwanzig (privat: zwanzig nach eins)"]
          ]
        },
        {
          title: "3. Отделяемые приставки (auf|stehen, auf|räumen)",
          type: "tip",
          text: "• У глаголов auf|stehen (вставать) и auf|räumen (убирать) приставка auf- отрывается и уходит В КОНЕЦ: «Paul steht um halb acht auf», «Er räumt die Küche auf».\n• А вот «frühstücken» (завтракать) — цельное слово, в нём ничего не отделяется: «Er frühstückt»!"
        }
      ]
    },
    reading: {
      title: "Чтение // День Пауля и диалог о пятнице (Test Lektion 5)",
      sourceTag: "Тексты из Test Lektion 5",
      hint: "Следи за отделяемой приставкой на конце строк и за предлогами времени.",
      lines: [
        { de: "Paul steht um halb acht auf. Er frühstückt und räumt die Küche auf.", ru: "Пауль встаёт в 7:30. Он завтракает и убирает кухню." },
        { de: "Er geht zur Arbeit und arbeitet bis halb zwölf.", ru: "Он идёт на работу и работает до 11:30." },
        { de: "Am Mittag isst er zu Hause und dann schläft er ein bisschen.", ru: "В полдень он ест дома, а потом немного спит." },
        { de: "Hallo, Merve! Hast du am Freitag Zeit? — Nein, am Freitag arbeite ich.", ru: "Привет, Мерве! У тебя есть время в пятницу? — Нет, в пятницу я работаю." },
        { de: "Aber am Abend arbeitest du nicht, oder? — Ach nein, da habe ich Zeit!", ru: "Но вечером ты не работаешь, правда? — Ой, нет, тогда у меня есть время!" }
      ],
      tasks: [
        {
          id: "ch18_r1",
          type: "choice",
          question: "Во сколько Пауль встаёт (um halb acht)?",
          options: ["В 8:30", "В 7:30", "В 8:00"],
          answer: 1,
          explain: "halb acht = половина восьмого = 7:30."
        },
        {
          id: "ch18_r2",
          type: "choice",
          question: "Что Пауль делает в полдень (Am Mittag)?",
          options: ["Убирает кухню", "Ест дома и немного спит", "Идёт в кино"],
          answer: 1,
          explain: "«Am Mittag isst er zu Hause und dann schläft er ein bisschen.»"
        },
        {
          id: "ch18_r3",
          type: "choice",
          question: "Когда у Мерве есть время в пятницу?",
          options: ["Утром", "В полдень", "Вечером (am Abend)"],
          answer: 2,
          explain: "На вопрос «Aber am Abend arbeitest du nicht, oder?» она отвечает «Ach nein, da habe ich Zeit»."
        }
      ]
    },
    writing: {
      title: "Писание // Задания из Test Lektion 5 и №14 (стр. 8)",
      sourceTag: "Бланк Test Lektion 5 + Задание 14",
      worksheetMode: true,
      tasks: [
        {
          id: "ch18_w1",
          prompt: "Впиши официальное время для «13.20» (словами, не просто «14 Uhr»!):",
          template: "13.20 (offiziell) → _________ ___ _______",
          placeholder: "dreizehn Uhr zwanzig",
          accepted: ["dreizehn Uhr zwanzig"],
          caseSensitive: true,
          hint: "13 = dreizehn, затем Uhr (с большой U!), затем 20 = zwanzig.",
          explain: "dreizehn Uhr zwanzig (а неофициально: zwanzig nach eins)."
        },
        {
          id: "ch18_w2",
          prompt: "Впиши пару предлогов «от ... до ...» для перерыва с 12 до 13:",
          template: "Wann machst du Pause? — ___ zwölf ___ eins.",
          placeholder: "два слова через пробел: von bis",
          accepted: ["von bis", "Von bis", "Von zwölf bis eins", "von zwölf bis eins"],
          caseSensitive: false,
          hint: "Немецкая связка промежутка времени: von ... bis ... (не um ... bis!).",
          explain: "Von zwölf bis eins."
        },
        {
          id: "ch18_w3",
          prompt: "Отдели приставку у глагола aufräumen («убирать») для «Er»:",
          template: "Er _____ die Küche ___.",
          placeholder: "два слова: räumt auf",
          accepted: ["räumt auf", "räumt die Küche auf", "Er räumt die Küche auf", "Er räumt die Küche auf."],
          caseSensitive: false,
          hint: "Глагол räumt (от räumen для er) на 2-е место, приставка auf в конец!",
          explain: "Er räumt die Küche auf."
        },
        {
          id: "ch18_w4",
          prompt: "Раздели склеенную строку из задания №14 (стр. 8): «wiespätistes»",
          template: "wiespätistes → ___ ____ ___ __?",
          placeholder: "Wie spät ist es?",
          accepted: ["Wie spät ist es?", "Wie spät ist es"],
          caseSensitive: true,
          hint: "4 слова с заглавной W в начале.",
          explain: "Wie spät ist es? (Который час?)."
        }
      ]
    },
    grammar: {
      title: "Грамматика // Предлоги времени и глаголы распорядка дня",
      sourceTag: "Итог по Test Lektion 5",
      tasks: [
        {
          id: "ch18_g1",
          type: "choice",
          question: "Какой предлог нужен со словом «Freitag» (в пятницу)?",
          options: ["um Freitag", "am Freitag", "in Freitag", "von Freitag"],
          answer: 1,
          explain: "Все дни недели и части дня (кроме Nacht) идут с предлогом am: am Freitag, am Morgen, am Abend."
        },
        {
          id: "ch18_g2",
          type: "choice",
          question: "Какое время означает «fünf vor halb neun» (пункт e в тесте)?",
          options: ["09:25", "08:25", "08:35"],
          answer: 1,
          explain: "halb neun = 08:30, а «fünf vor halb neun» = без пяти 8:30, то есть 08:25 (или 20:25)!"
        },
        {
          id: "ch18_g3",
          type: "choice",
          question: "Выбери верное предложение с сильным глаголом:",
          options: [
            "Am Mittag esst er zu Hause und schlaft.",
            "Am Mittag isst er zu Hause und schläft ein bisschen.",
            "Am Mittag isst er auf zu Hause."
          ],
          answer: 1,
          explain: "Для er меняются гласные: essen → isst, schlafen → schläft!"
        }
      ]
    }
  }
];
