/* EYVAN — board, reservation, menu */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PHONE = '994558801838';
  const OPEN = 9 * 60, CLOSE = 26 * 60; // 09:00 → 02:00 (next day), in "business minutes"
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ------------------------------------------------------------ i18n */
  const T = {
    az: {
      'skip': 'Rezervə keç', 'brand.sub': 'restoranı',
      'nav.rooms': 'Zallar', 'nav.day': 'Bir gün', 'nav.menu': 'Menyu', 'nav.visit': 'Ünvan',
      'cta.book': 'Masa saxla', 'cta.book2': 'Masanı saxla', 'cta.menu': 'Menyuya bax', 'hero.tel': 'Rezerv telefonla:',
      'hero.t1': 'Eyvanda', 'hero.t2': 'fərq var.',
      'hero.lead': 'Binəqədidə, Abay Kunanbayev 7. Səhər yeməyindən gecə saat ikiyədək: sakit zal, oyun zalı, kabinetlər və böyük ekranda canlı futbol.',
      'board.cap': 'Bu gün Eyvanda',
      'room.quiet': 'Sakit zal', 'room.game': 'Oyun zalı', 'room.cabin': 'Kabinetlər', 'room.screen': 'Böyük ekran',
      'room.quiet.what': 'Ailə, söhbət, sakit nahar', 'room.game.what': 'Stolüstü oyunlar', 'room.cabin.what': 'Ayrıca otaq, öz məclisiniz', 'room.screen.what': 'Canlı futbol · beIN Sports',
      'st.open': 'Açıq', 'st.closed': 'Bağlı',
      'status.open': 'İndi açıqdır · gecə 02:00-dək', 'status.closed': 'İndi bağlıdır · 09:00-da açılır',
      'b.title': 'Masanı <em>öncədən</em> saxla.',
      'b.lead': 'Zalı, günü, saatı seç. Lövhə sənin rezervini yazacaq, mesaj isə hazır halda Eyvana gedəcək.',
      't.day': 'Gün', 't.time': 'Saat', 't.room': 'Zal', 't.ppl': 'Qonaq',
      't.night': 'Gecəyarısından sonra: seçdiyin günün gecəsi.',
      's.room': 'Hansı zal?', 's.day': 'Hansı gün?', 's.time': 'Saat neçədə?', 's.ppl': 'Neçə nəfər?', 's.occ': 'Səbəb (istəyə görə)',
      'r.quiet': 'Sakit zal', 'r.game': 'Oyun zalı', 'r.cabin': 'Kabinet', 'r.cabins': 'Kabinetlər', 'r.screen': 'Böyük ekran',
      'z.morning': 'Səhər', 'z.day': 'Gündüz', 'z.eve': 'Axşam', 'z.night': 'Gecə',
      'o.bday': 'Ad günü', 'o.biz': 'Biznes nahar', 'o.match': 'Futbol axşamı', 'o.family': 'Ailə ilə',
      's.pre': 'Süfrəyə əvvəlcədən (istəyə görə)', 's.prehint': 'Menyudan «+» ilə də əlavə edə bilərsən, gələndə hazır olsun.',
      's.name': 'Adınız', 's.nameph': 'Məs.: Leyla', 's.note': 'Qeyd', 's.noteph': 'Məs.: pəncərə kənarı, uşaq stulu',
      'b.send': 'WhatsApp-da göndər', 'b.call': 'və ya zəng et', 'b.preview': 'Mesaj necə görünəcək?',
      'b.fine': 'Göndərməzdən əvvəl mesajı WhatsApp-da görəcəksiniz. Rezerv Eyvan təsdiqlədikdən sonra qüvvəyə minir.',
      'b.errname': 'Adınızı yazın: masa kimin adına saxlanılsın?', 'b.errtime': 'Saatı seçin.', 'sent': 'GÖNDƏRİLDİ',
      'sum': 'Təxmini: <strong>{v} AZN</strong> · menyu qiymətləri, aprel 2025',
      'today': 'Bu gün', 'tomorrow': 'Sabah',
      'days': ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'],
      'daysT': ['BAZAR', 'B.ERTƏSİ', 'Ç.AXŞAMI', 'ÇƏRŞƏNBƏ', 'C.AXŞAMI', 'CÜMƏ', 'ŞƏNBƏ'],
      'months': ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
      'ticketRoom': { quiet: 'SAKİT ZAL', game: 'OYUN ZALI', cabin: 'KABİNET', screen: 'BÖYÜK EKRAN' },
      'ppl': n => `${n} NƏFƏR`, 'pplMsg': n => `${n} nəfər`,
      'msg.hi': 'Salam, Eyvan! Masa saxlamaq istəyirəm:', 'msg.day': 'Gün', 'msg.time': 'Saat', 'msg.room': 'Zal', 'msg.ppl': 'Qonaq',
      'msg.occ': 'Səbəb', 'msg.pre': 'Süfrəyə əvvəlcədən', 'msg.approx': 'təxminən', 'msg.note': 'Qeyd', 'msg.name': 'Ad',
      'msg.night': 'gecəyarısından sonra', 'msg.end': 'Təsdiq edə bilərsiniz? Təşəkkürlər!',
      'z.title': 'Bir ünvan, <em>dörd ab-hava.</em>',
      'zl.quiet': 'Ailə ilə nahar, uzun söhbət, sakit səhər yeməyi. Səs-küydən uzaq masa.',
      'zl.game': 'Stolüstü oyunlar, çay və dostlar. Axşamı masada uzatmaq istəyənlər üçün.',
      'zl.cabin': 'Ayrıca otaq: ad günü, ailə məclisi, biznes görüşü. Öncədən saxlamaq daha yaxşıdır.',
      'zl.screen': 'Canlı futbol böyük ekranda. Oyun axşamları masalar tez dolur, ona görə dostlarını topla və yerini öncədən saxla.',
      'zl.pick': 'Bu zalı seç',
      'd.title': 'Eyvanda <em>bir gün.</em>',
      'd.1t': 'Səhər yeməyi', 'd.1': 'Zəngin səhər yeməyi seti, çay və isti çörək. Günə yavaş başlamaq üçün.',
      'd.2t': 'Biznes nahar', 'd.2': 'İşgüzar görüş üçün sakit masa: nar qovurma, çoban qovurma, toyuq tabaka.',
      'd.3t': 'Axşam süfrəsi', 'd.3': 'Sac qarışıq, kabablar, xəngəl seti. Sevdiklərinlə böyük süfrə.',
      'd.4t': 'Futbol axşamı', 'd.4': 'Böyük ekranda canlı oyun, masada Berri mix və ya Moxito. Komandana dəstək ol, masan hazır olsun.',
      'd.5t': 'Çay dəstgahı', 'd.5': 'On iki növ mürəbbə, paxlava, qovrulmuş şabalıd. Söhbətin ən uzun yeri.',
      'd.6t': 'Sabah görüşərik', 'd.6': 'Qapılar səhər 09:00-da yenidən açılır.',
      'm.title': 'Menyu, <em>qiyməti ilə.</em>', 'm.note': 'Qiymətlər Eyvanın menyusundan (aprel 2025). Məkanda dəyişmiş ola bilər.',
      'm.search': 'Menyuda axtar', 'm.empty': 'Bu adda yemək tapılmadı.', 'm.tobook': 'Rezervə keç',
      'm.add': 'Süfrəyə əlavə et', 'm.tray': n => `Süfrədə ${n} yemək`,
      'tab.kitchen': 'Mətbəx', 'tab.grill': 'Kabab və sac', 'tab.dough': 'Pizza və xəmir', 'tab.sweet': 'Şirin', 'tab.tea': 'Çay və içkilər',
      'v.title': 'Abay Kunanbayev, <em>7.</em>', 'v.addr': 'Binəqədi rayonu, Bakı', 'v.dir': 'Yol tarifi',
      'v.hours': 'İş saatı', 'v.res': 'Rezervasiya', 'v.rooms': 'Zallar', 'v.roomsv': 'Sakit zal · Oyun zalı · Kabinetlər',
      'v.live': 'Canlı yayım', 'v.livev': 'Futbol, böyük ekranda', 'v.now': 'İndi',
      'f.line': 'Bizi seçdiyiniz üçün təşəkkür edirik!', 'f.demo': 'Konsept dizayn · demo versiya', 'f.photos': 'Şəkillər müvəqqətidir (Unsplash)',
      'f.credit': '<a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a> tərəfindən hazırlanıb', 'f.top': 'Yuxarı ↑',
      'mb.call': 'Zəng', 'mb.menu': 'Menyu'
    },
    ru: {
      'skip': 'К бронированию', 'brand.sub': 'ресторан',
      'nav.rooms': 'Залы', 'nav.day': 'Один день', 'nav.menu': 'Меню', 'nav.visit': 'Адрес',
      'cta.book': 'Забронировать', 'cta.book2': 'Забронировать стол', 'cta.menu': 'Смотреть меню', 'hero.tel': 'Бронь по телефону:',
      'hero.t1': 'В Эйване', 'hero.t2': 'всё иначе.',
      'hero.lead': 'Бинагади, ул. Абая Кунанбаева, 7. От завтрака до двух ночи: тихий зал, игровой зал, кабинеты и живой футбол на большом экране.',
      'board.cap': 'Сегодня в Эйване',
      'room.quiet': 'Тихий зал', 'room.game': 'Игровой зал', 'room.cabin': 'Кабинеты', 'room.screen': 'Большой экран',
      'room.quiet.what': 'Семья, беседа, спокойный обед', 'room.game.what': 'Настольные игры', 'room.cabin.what': 'Отдельная комната для вашей компании', 'room.screen.what': 'Живой футбол · beIN Sports',
      'st.open': 'Открыт', 'st.closed': 'Закрыт',
      'status.open': 'Сейчас открыто · до 02:00', 'status.closed': 'Сейчас закрыто · откроемся в 09:00',
      'b.title': 'Забронируйте <em>заранее.</em>',
      'b.lead': 'Выберите зал, день и время. Табло запишет вашу бронь, а готовое сообщение уйдёт в Эйван.',
      't.day': 'День', 't.time': 'Время', 't.room': 'Зал', 't.ppl': 'Гости',
      't.night': 'После полуночи: ночь выбранного дня.',
      's.room': 'Какой зал?', 's.day': 'Какой день?', 's.time': 'Во сколько?', 's.ppl': 'Сколько гостей?', 's.occ': 'Повод (по желанию)',
      'r.quiet': 'Тихий зал', 'r.game': 'Игровой зал', 'r.cabin': 'Кабинет', 'r.cabins': 'Кабинеты', 'r.screen': 'Большой экран',
      'z.morning': 'Утро', 'z.day': 'День', 'z.eve': 'Вечер', 'z.night': 'Ночь',
      'o.bday': 'День рождения', 'o.biz': 'Бизнес-ланч', 'o.match': 'Футбольный вечер', 'o.family': 'С семьёй',
      's.pre': 'Заказ к столу заранее (по желанию)', 's.prehint': 'Можно добавить и из меню кнопкой «+», и всё будет готово к приходу.',
      's.name': 'Ваше имя', 's.nameph': 'Напр.: Лейла', 's.note': 'Комментарий', 's.noteph': 'Напр.: у окна, детский стул',
      'b.send': 'Отправить в WhatsApp', 'b.call': 'или позвонить', 'b.preview': 'Как будет выглядеть сообщение?',
      'b.fine': 'Перед отправкой вы увидите сообщение в WhatsApp. Бронь действует после подтверждения Эйваном.',
      'b.errname': 'Укажите имя: на кого бронировать стол?', 'b.errtime': 'Выберите время.', 'sent': 'ОТПРАВЛЕНО',
      'sum': 'Примерно: <strong>{v} AZN</strong> · цены меню, апрель 2025',
      'today': 'Сегодня', 'tomorrow': 'Завтра',
      'days': ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
      'daysT': ['ВОСКР.', 'ПОНЕД.', 'ВТОРНИК', 'СРЕДА', 'ЧЕТВЕРГ', 'ПЯТНИЦА', 'СУББОТА'],
      'months': ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      'ticketRoom': { quiet: 'ТИХИЙ ЗАЛ', game: 'ИГРОВОЙ ЗАЛ', cabin: 'КАБИНЕТ', screen: 'БОЛЬШОЙ ЭКРАН' },
      'ppl': n => `${n} ${ruG(n)}`.toUpperCase(), 'pplMsg': n => `${n} ${ruG(n)}`,
      'msg.hi': 'Здравствуйте, Эйван! Хочу забронировать стол:', 'msg.day': 'День', 'msg.time': 'Время', 'msg.room': 'Зал', 'msg.ppl': 'Гости',
      'msg.occ': 'Повод', 'msg.pre': 'К столу заранее', 'msg.approx': 'примерно', 'msg.note': 'Комментарий', 'msg.name': 'Имя',
      'msg.night': 'после полуночи', 'msg.end': 'Подтвердите, пожалуйста. Спасибо!',
      'z.title': 'Один адрес, <em>четыре настроения.</em>',
      'zl.quiet': 'Семейный обед, долгая беседа, спокойный завтрак. Стол вдали от шума.',
      'zl.game': 'Настольные игры, чай и друзья. Для тех, кто любит долгие вечера за столом.',
      'zl.cabin': 'Отдельная комната: день рождения, семейный праздник, деловая встреча. Лучше бронировать заранее.',
      'zl.screen': 'Живой футбол на большом экране. В дни матчей столы быстро заканчиваются, так что соберите друзей и бронируйте заранее.',
      'zl.pick': 'Выбрать этот зал',
      'd.title': 'Один день <em>в Эйване.</em>',
      'd.1t': 'Завтрак', 'd.1': 'Богатый сет на завтрак, чай и горячий хлеб. Чтобы начать день не спеша.',
      'd.2t': 'Бизнес-ланч', 'd.2': 'Спокойный стол для деловой встречи: нар-говурма, чобан-говурма, цыплёнок табака.',
      'd.3t': 'Вечернее застолье', 'd.3': 'Садж-ассорти, кебабы, сет хингала. Большой стол для близких.',
      'd.4t': 'Футбольный вечер', 'd.4': 'Живая игра на большом экране, на столе Berri mix или мохито. Болейте за свою команду, стол будет ждать.',
      'd.5t': 'Чайный сет', 'd.5': 'Двенадцать видов варенья, пахлава, жареные каштаны. Самое долгое место для разговора.',
      'd.6t': 'До завтра', 'd.6': 'Двери снова открываются в 09:00.',
      'm.title': 'Меню <em>с ценами.</em>', 'm.note': 'Цены из меню Эйвана (апрель 2025). В ресторане могли измениться.',
      'm.search': 'Поиск по меню', 'm.empty': 'Ничего не найдено.', 'm.tobook': 'К бронированию',
      'm.add': 'Добавить к столу', 'm.tray': n => `К столу: ${n}`,
      'tab.kitchen': 'Кухня', 'tab.grill': 'Кебабы и садж', 'tab.dough': 'Пицца и тесто', 'tab.sweet': 'Сладкое', 'tab.tea': 'Чай и напитки',
      'v.title': 'Абая Кунанбаева, <em>7.</em>', 'v.addr': 'Бинагадинский район, Баку', 'v.dir': 'Маршрут',
      'v.hours': 'Часы работы', 'v.res': 'Бронирование', 'v.rooms': 'Залы', 'v.roomsv': 'Тихий зал · Игровой зал · Кабинеты',
      'v.live': 'Трансляции', 'v.livev': 'Футбол на большом экране', 'v.now': 'Сейчас',
      'f.line': 'Спасибо, что выбрали нас!', 'f.demo': 'Концепт-дизайн · демо-версия', 'f.photos': 'Фото временные (Unsplash)',
      'f.credit': 'Сделано <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>', 'f.top': 'Наверх ↑',
      'mb.call': 'Звонок', 'mb.menu': 'Меню'
    },
    en: {
      'skip': 'Skip to booking', 'brand.sub': 'restaurant',
      'nav.rooms': 'Rooms', 'nav.day': 'A day', 'nav.menu': 'Menu', 'nav.visit': 'Visit',
      'cta.book': 'Book a table', 'cta.book2': 'Book your table', 'cta.menu': 'See the menu', 'hero.tel': 'Book by phone:',
      'hero.t1': 'At Eyvan,', 'hero.t2': 'it’s different.',
      'hero.lead': 'Binagadi, 7 Abay Kunanbayev St. From breakfast until 2 am: a quiet hall, a game room, private rooms and live football on the big screen.',
      'board.cap': 'Today at Eyvan',
      'room.quiet': 'Quiet hall', 'room.game': 'Game room', 'room.cabin': 'Private rooms', 'room.screen': 'Big screen',
      'room.quiet.what': 'Family, conversation, a calm lunch', 'room.game.what': 'Board games', 'room.cabin.what': 'A room of your own for your party', 'room.screen.what': 'Live football · beIN Sports',
      'st.open': 'Open', 'st.closed': 'Closed',
      'status.open': 'Open now · until 2:00 am', 'status.closed': 'Closed now · opens at 9:00 am',
      'b.title': 'Book <em>ahead.</em>',
      'b.lead': 'Pick a room, a day and a time. The board spells out your booking, and a ready-made message goes to Eyvan.',
      't.day': 'Day', 't.time': 'Time', 't.room': 'Room', 't.ppl': 'Guests',
      't.night': 'After midnight: the night of the day you picked.',
      's.room': 'Which room?', 's.day': 'Which day?', 's.time': 'What time?', 's.ppl': 'How many guests?', 's.occ': 'Occasion (optional)',
      'r.quiet': 'Quiet hall', 'r.game': 'Game room', 'r.cabin': 'Private room', 'r.cabins': 'Private rooms', 'r.screen': 'Big screen',
      'z.morning': 'Morning', 'z.day': 'Daytime', 'z.eve': 'Evening', 'z.night': 'Night',
      'o.bday': 'Birthday', 'o.biz': 'Business lunch', 'o.match': 'Match night', 'o.family': 'Family',
      's.pre': 'Pre-order for the table (optional)', 's.prehint': 'You can also add dishes from the menu with “+”, so they’re ready when you arrive.',
      's.name': 'Your name', 's.nameph': 'e.g. Leyla', 's.note': 'Note', 's.noteph': 'e.g. by the window, high chair',
      'b.send': 'Send on WhatsApp', 'b.call': 'or call', 'b.preview': 'What will the message look like?',
      'b.fine': 'You’ll see the message in WhatsApp before sending. The booking stands once Eyvan confirms it.',
      'b.errname': 'Add your name: who is the table for?', 'b.errtime': 'Pick a time.', 'sent': 'SENT',
      'sum': 'Approx. <strong>{v} AZN</strong> · menu prices, April 2025',
      'today': 'Today', 'tomorrow': 'Tomorrow',
      'days': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'daysT': ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
      'months': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      'ticketRoom': { quiet: 'QUIET HALL', game: 'GAME ROOM', cabin: 'PRIVATE ROOM', screen: 'BIG SCREEN' },
      'ppl': n => `${n} ${n === 1 ? 'GUEST' : 'GUESTS'}`, 'pplMsg': n => `${n} ${n === 1 ? 'guest' : 'guests'}`,
      'msg.hi': 'Hello Eyvan! I’d like to book a table:', 'msg.day': 'Day', 'msg.time': 'Time', 'msg.room': 'Room', 'msg.ppl': 'Guests',
      'msg.occ': 'Occasion', 'msg.pre': 'Pre-order', 'msg.approx': 'approx.', 'msg.note': 'Note', 'msg.name': 'Name',
      'msg.night': 'after midnight', 'msg.end': 'Could you confirm? Thank you!',
      'z.title': 'One address, <em>four moods.</em>',
      'zl.quiet': 'Family lunch, long talks, a slow breakfast. A table away from the noise.',
      'zl.game': 'Board games, tea and friends. For evenings that stretch on at the table.',
      'zl.cabin': 'A separate room: birthdays, family gatherings, business meetings. Best booked ahead.',
      'zl.screen': 'Live football on the big screen. Tables go fast on match nights, so gather your friends and book ahead.',
      'zl.pick': 'Choose this room',
      'd.title': 'A day <em>at Eyvan.</em>',
      'd.1t': 'Breakfast', 'd.1': 'A generous breakfast set, tea and warm bread. A slow start to the day.',
      'd.2t': 'Business lunch', 'd.2': 'A quiet table for a meeting: pomegranate qovurma, shepherd’s qovurma, chicken tabaka.',
      'd.3t': 'Evening feast', 'd.3': 'Saj platter, kebabs, a khingal set. A big table for the people you love.',
      'd.4t': 'Match night', 'd.4': 'The game live on the big screen, a Berri mix or a mojito on the table. Cheer for your team; your table will be ready.',
      'd.5t': 'Tea service', 'd.5': 'Twelve kinds of jam, pakhlava, roasted chestnuts. Where the longest talks happen.',
      'd.6t': 'See you tomorrow', 'd.6': 'Doors open again at 9:00 am.',
      'm.title': 'The menu, <em>with prices.</em>', 'm.note': 'Prices from Eyvan’s menu (April 2025). They may have changed in the restaurant.',
      'm.search': 'Search the menu', 'm.empty': 'Nothing found.', 'm.tobook': 'Go to booking',
      'm.add': 'Add to the table', 'm.tray': n => `${n} on your table`,
      'tab.kitchen': 'Kitchen', 'tab.grill': 'Kebab & saj', 'tab.dough': 'Pizza & dough', 'tab.sweet': 'Sweet', 'tab.tea': 'Tea & drinks',
      'v.title': '7 Abay Kunanbayev <em>St.</em>', 'v.addr': 'Binagadi district, Baku', 'v.dir': 'Directions',
      'v.hours': 'Hours', 'v.res': 'Reservations', 'v.rooms': 'Rooms', 'v.roomsv': 'Quiet hall · Game room · Private rooms',
      'v.live': 'Live', 'v.livev': 'Football on the big screen', 'v.now': 'Now',
      'f.line': 'Thank you for choosing us!', 'f.demo': 'Concept design · demo version', 'f.photos': 'Photos are placeholders (Unsplash)',
      'f.credit': 'Made by <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>', 'f.top': 'Top ↑',
      'mb.call': 'Call', 'mb.menu': 'Menu'
    }
  };
  function ruG(n) { const a = n % 10, b = n % 100; if (a === 1 && b !== 11) return 'гость'; if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'гостя'; return 'гостей'; }

  /* ------------------------------------------------------------ menu (Eyvan menu photos, April 2025) */
  // [az, ru, en, price]
  const MENU = [
    { tab: 'kitchen', k: ['Şorbalar', 'Супы', 'Soups'], items: [
      ['Mərci', 'Чечевичный', 'Lentil', 5], ['Tomat', 'Томатный', 'Tomato', 5], ['Göbələk', 'Грибной', 'Mushroom', 5],
      ['Borş', 'Борщ', 'Borscht', 6], ['Toyuq', 'Куриный', 'Chicken', 5], ['Düşbərə', 'Дюшбара', 'Dushbara', 6]] },
    { tab: 'kitchen', k: ['Salatlar', 'Салаты', 'Salads'], items: [
      ['Sezar toyuq', 'Цезарь с курицей', 'Chicken Caesar', 11], ['Sezar krevetka', 'Цезарь с креветкой', 'Shrimp Caesar', 15],
      ['Badımcan salatı', 'Салат из баклажанов', 'Aubergine salad', 8], ['Pomidor salatı', 'Салат из помидоров', 'Tomato salad', 9],
      ['Toyuq salatı', 'Куриный салат', 'Chicken salad', 10], ['Qızıl balıq salatı (hisə verilmiş)', 'Салат с копчёным лососем', 'Smoked salmon salad', 19],
      ['Ət salatı', 'Мясной салат', 'Meat salad', 16], ['Yunan salatı', 'Греческий салат', 'Greek salad', 10]] },
    { tab: 'kitchen', k: ['Soyuq və isti qəlyanaltılar', 'Закуски', 'Starters'], items: [
      ['Toyuq nuggets', 'Куриные наггетсы', 'Chicken nuggets', 10], ['Mozarella çubuq', 'Сырные палочки', 'Mozzarella sticks', 10],
      ['Krevetka panko', 'Креветки панко', 'Panko shrimp', 19], ['Gürzə', 'Гюрза', 'Gurza', 7], ['Qutab ət', 'Кутаб с мясом', 'Meat qutab', 2],
      ['Qutab göy', 'Кутаб с зеленью', 'Herb qutab', 1.5], ['Qutab pendir', 'Кутаб с сыром', 'Cheese qutab', 1.5], ['Corat qutabı', 'Джорат-кутаб', 'Jorat qutab', 3],
      ['Düşbərə qızardılmış', 'Дюшбара жареная', 'Fried dushbara', 6], ['Peraşki ət', 'Пирожок с мясом', 'Meat pirozhki', 2], ['Peraşki kartof', 'Пирожок с картофелем', 'Potato pirozhki', 1.5]] },
    { tab: 'kitchen', k: ['İsti yeməklər', 'Горячие блюда', 'Mains'], items: [
      ['Toyuq tabaka', 'Цыплёнок табака', 'Chicken tabaka', 17], ['Hisli can əti', 'Копчёная мякоть', 'Smoked tenderloin', 16], ['Tuşonka', 'Тушёнка', 'Braised meat', 13],
      ['Can əti nar qovurma', 'Мякоть нар-говурма', 'Tenderloin with pomegranate', 18], ['Ət stroganoff', 'Бефстроганов', 'Beef stroganoff', 17],
      ['Toyuq stroganoff', 'Строганов из курицы', 'Chicken stroganoff', 15], ['Ət langet', 'Лангет', 'Beef langet', 14], ['Quzu qovurma', 'Говурма из баранины', 'Lamb qovurma', 16],
      ['Nar qovurma (quzu əti ilə)', 'Нар-говурма (баранина)', 'Pomegranate qovurma (lamb)', 18], ['Turşulu can əti', 'Мякоть с алычой', 'Tenderloin with sour plum', 18],
      ['Çoban qovurma (mal əti)', 'Чобан-говурма (говядина)', 'Shepherd’s qovurma (beef)', 18], ['Leonardo toyuq', 'Курица «Леонардо»', 'Chicken Leonardo', 15],
      ['Göbələkli çolpa', 'Цыплёнок с грибами', 'Spring chicken with mushrooms', 17], ['Cız-bız', 'Джыз-быз', 'Jiz-biz', 12], ['Fileminyon', 'Филе-миньон', 'Filet mignon', 22],
      ['Qızıl balıq', 'Лосось', 'Salmon', 24]] },
    { tab: 'grill', k: ['Saclar', 'Саджи', 'Saj'], items: [
      ['Sac qarışıq', 'Садж ассорти', 'Mixed saj', 27], ['Sac ət quzu', 'Садж из баранины', 'Lamb saj', 25], ['Sac çolpa', 'Садж из цыплёнка', 'Spring chicken saj', 20]] },
    { tab: 'grill', k: ['Kabablar', 'Кебабы', 'Kebabs'], items: [
      ['Lülə', 'Люля', 'Lula', 8], ['Tikə', 'Тикя', 'Tika', 9], ['Toyuq', 'Курица', 'Chicken', 8], ['Setkada çolpa', 'Цыплёнок на решётке', 'Grilled spring chicken', 20],
      ['Antrikot', 'Антрекот', 'Entrecôte', 10], ['Lülə dürüm', 'Люля дюрюм', 'Lula dürüm', 9], ['Ət basdırma', 'Басдырма', 'Basdirma', 11], ['Ciyər', 'Печень', 'Liver', 8]] },
    { tab: 'grill', k: ['Qarnirlər', 'Гарниры', 'Sides'], items: [
      ['Düyü', 'Рис', 'Rice', 4], ['Fri', 'Картофель фри', 'Fries', 4], ['Tərəvəz grill', 'Овощи гриль', 'Grilled vegetables', 4],
      ['Ev sayağı kartof', 'Картофель по-домашнему', 'Home-style potatoes', 6], ['Greçka', 'Гречка', 'Buckwheat', 4], ['Alma dilim (kartof)', 'Картофельные дольки', 'Potato wedges', 4]] },
    { tab: 'dough', k: ['Pizzalar', 'Пицца', 'Pizza'], items: [
      ['Pizza Marqarita', 'Маргарита', 'Margherita', 10], ['Pizza Polo', 'Поло', 'Pollo', 15], ['Pizza ətli', 'Мясная', 'Meat', 16], ['Pizza Salami', 'Салями', 'Salami', 16],
      ['Pizza qarışıq', 'Ассорти', 'Mixed', 17], ['Pizza Sezar', 'Цезарь', 'Caesar', 15], ['Pizza BBQ', 'BBQ', 'BBQ', 15]] },
    { tab: 'dough', k: ['Lahmacun və pidelər', 'Лахмаджун и пиде', 'Lahmacun & pide'], items: [
      ['Lahmacun sadə', 'Лахмаджун', 'Lahmacun', 4], ['Lahmacun pendirli', 'Лахмаджун с сыром', 'Cheese lahmacun', 4.5], ['Pide qiyməli', 'Пиде с фаршем', 'Minced meat pide', 9],
      ['Pide qarışıq', 'Пиде ассорти', 'Mixed pide', 10], ['Pide suçuklu', 'Пиде с суджуком', 'Sucuk pide', 10], ['Pide pendirli', 'Пиде с сыром', 'Cheese pide', 8]] },
    { tab: 'dough', k: ['Pastalar', 'Паста', 'Pasta'], items: [
      ['Spagetti Bolonez', 'Спагетти болоньезе', 'Spaghetti bolognese', 10], ['Fettuccine Alfredo', 'Феттучине Альфредо', 'Fettuccine Alfredo', 16],
      ['Spagetti Bavoza', 'Спагетти «Бавоза»', 'Spaghetti Bavoza', 10], ['Penne Arrabbiata', 'Пенне арраббьята', 'Penne arrabbiata', 8]] },
    { tab: 'dough', k: ['Sendviçlər', 'Сэндвичи', 'Sandwiches'], items: [
      ['Club sendviç', 'Клаб-сэндвич', 'Club sandwich', 13], ['Toyuq burger', 'Бургер с курицей', 'Chicken burger', 14], ['Ət burger', 'Бургер с говядиной', 'Beef burger', 15],
      ['Ət dürüm', 'Дюрюм с мясом', 'Meat dürüm', 14], ['Toyuq dürüm', 'Дюрюм с курицей', 'Chicken dürüm', 8], ['Şaurma', 'Шаурма', 'Shawarma', 10]] },
    { tab: 'sweet', k: ['Desertlər', 'Десерты', 'Desserts'], items: [
      ['Napoleon', 'Наполеон', 'Napoleon', 8], ['Cheesecake', 'Чизкейк', 'Cheesecake', 9], ['Ballı tort', 'Медовик', 'Honey cake', 9], ['Red Velvet', 'Красный бархат', 'Red velvet', 8],
      ['Tiramisu', 'Тирамису', 'Tiramisu', 10], ['Brownie', 'Брауни', 'Brownie', 11], ['Paxlava', 'Пахлава', 'Pakhlava', 4], ['Türk paxlavası', 'Турецкая пахлава', 'Turkish baklava', 10],
      ['Südlü soyuq paxlava', 'Холодная пахлава с молоком', 'Cold milk baklava', 10], ['Dondurma', 'Мороженое', 'Ice cream', 10], ['Meyvə assorti', 'Фруктовое ассорти', 'Fruit platter', 20]] },
    { tab: 'sweet', k: ['Mürəbbələr', 'Варенье', 'Jams'], items: [
      ['Gilas', 'Черешня', 'Sweet cherry', 7], ['Cənnət alması', 'Райские яблочки', 'Paradise apple', 7], ['Zoğal', 'Кизил', 'Cornel', 7], ['Əncir', 'Инжир', 'Fig', 7],
      ['Çiyələk', 'Клубника', 'Strawberry', 7], ['Qızılgül', 'Роза', 'Rose', 7], ['Qarpız', 'Арбуз', 'Watermelon', 7], ['Armud', 'Груша', 'Pear', 7], ['Ananas', 'Ананас', 'Pineapple', 7],
      ['Albalı', 'Вишня', 'Sour cherry', 7], ['Feyxoa', 'Фейхоа', 'Feijoa', 7], ['Qoz ləpəsi', 'Грецкий орех', 'Walnut', 7], ['Bounty', 'Баунти', 'Bounty', 9], ['Plombir', 'Пломбир', 'Plombir', 9]] },
    { tab: 'tea', k: ['Çay', 'Чай', 'Tea'], items: [
      ['Azərbaycan çayı', 'Азербайджанский чай', 'Azerbaijani tea', 8], ['Yaşıl çay', 'Зелёный чай', 'Green tea', 9], ['Yaşıl jasmin', 'Зелёный с жасмином', 'Jasmine green tea', 9],
      ['Meyvəli çay', 'Фруктовый чай', 'Fruit tea', 9], ['Çay dəstgahı', 'Чайный сет (дястгях)', 'Tea service (dastgah)', 50]] },
    { tab: 'tea', k: ['Kofe', 'Кофе', 'Coffee'], items: [
      ['Espresso', 'Эспрессо', 'Espresso', 4], ['Double espresso', 'Двойной эспрессо', 'Double espresso', 6], ['Americano', 'Американо', 'Americano', 6],
      ['Latte', 'Латте', 'Latte', 7], ['Cappuccino', 'Капучино', 'Cappuccino', 7], ['Raf', 'Раф', 'Raf', 7]] },
    { tab: 'tea', k: ['Kokteyllər', 'Коктейли', 'Cocktails'], items: [
      ['Berri mix', 'Берри микс', 'Berry mix', 10], ['Moxito', 'Мохито', 'Mojito', 8], ['Energy moxito', 'Энерджи мохито', 'Energy mojito', 10], ['Purry Boy', 'Purry Boy', 'Purry Boy', 13]] },
    { tab: 'tea', k: ['Quru meyvələr', 'Сухофрукты и орехи', 'Dried fruit & nuts'], items: [
      ['Şabalıd qovrulmuş', 'Жареные каштаны', 'Roasted chestnuts', 10], ['Fındıq', 'Фундук', 'Hazelnuts', 10], ['Assorti', 'Ассорти', 'Assorted', 16],
      ['Badam qovrulmuş', 'Жареный миндаль', 'Roasted almonds', 10], ['Quru meyvə çeşidləri', 'Сухофрукты', 'Dried fruit selection', 16], ['Əncir qurusu', 'Сушёный инжир', 'Dried figs', 15],
      ['Ağ kişmiş', 'Белый изюм', 'Golden raisins', 8], ['Qara kişmiş', 'Тёмный изюм', 'Dark raisins', 8]] }
  ];
  const TABS = ['kitchen', 'grill', 'dough', 'sweet', 'tea'];
  const ITEMS = {}; // id -> {names, price}
  MENU.forEach((c, ci) => c.items.forEach((it, ii) => { const id = `${ci}-${ii}`; ITEMS[id] = { n: it.slice(0, 3), p: it[3] }; }));
  const findId = az => Object.keys(ITEMS).find(id => ITEMS[id].n[0] === az);
  const QUICK = ['Çay dəstgahı', 'Sac qarışıq', 'Qutab ət', 'Meyvə assorti', 'Nar qovurma (quzu əti ilə)'].map(findId);
  const LI = { az: 0, ru: 1, en: 2 };

  /* ------------------------------------------------------------ state */
  let lang = localStorage.getItem('eyvan-lang');
  if (!T[lang]) lang = 'az';
  const st = { room: 'quiet', day: 0, slot: null, ppl: 2, occ: new Set(), tray: new Map() };
  const t = k => T[lang][k] ?? T.az[k] ?? k;
  const up = s => s.toLocaleUpperCase(lang === 'az' ? 'az' : lang);
  const money = v => (Math.round(v * 100) / 100).toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }).replace(/ /g, ' ');

  /* ------------------------------------------------------------ Baku time */
  function baku(d = new Date()) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' }).formatToParts(d).map(x => [x.type, x.value]));
    const h = +p.hour % 24, m = +p.minute;
    return { y: +p.year, mo: +p.month, d: +p.day, h, m, mins: h * 60 + m };
  }
  // business clock: 00:00–01:59 counts as the previous day's night
  function business() {
    const b = baku(); let mins = b.mins, base = new Date(Date.UTC(b.y, b.mo - 1, b.d));
    if (b.h < 2) { mins += 1440; base = new Date(base.getTime() - 864e5); }
    return { mins, base, open: mins >= OPEN && mins < CLOSE, hhmm: `${String(b.h).padStart(2, '0')}:${String(b.m).padStart(2, '0')}` };
  }

  /* ------------------------------------------------------------ split-flap engine */
  const POOL = { az: 'ABCÇDEƏFGĞHXIİJKQLMNOÖPRSŞTUÜVYZ0123456789', ru: 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЫЭЮЯ0123456789', en: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' };
  function flap(el, text, len) {
    text = up(String(text));
    len = len || +el.dataset.len || text.length;
    el.dataset.len = len;
    const chars = [...text.padEnd(len, ' ')].slice(0, len);
    el.setAttribute('aria-label', text.trim());
    while (el.children.length < len) { const c = document.createElement('span'); c.className = 'c is-blank'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<b> </b>'; el.appendChild(c); }
    while (el.children.length > len) el.lastChild.remove();
    [...el.children].forEach((cell, i) => {
      const target = chars[i];
      clearTimeout(cell._t);
      const cur = cell.firstChild.textContent;
      if (cur === target) return;
      if (reduce || !el.isConnected || el._instant) { setCell(cell, target, false); return; }
      const steps = target === ' ' ? 1 : 2 + ((i * 7 + text.length) % 4);
      let n = 0;
      const pool = POOL[lang];
      const tick = () => {
        n++;
        const ch = n >= steps ? target : pool[(Math.random() * pool.length) | 0];
        setCell(cell, ch, true);
        if (n < steps) cell._t = setTimeout(tick, 62);
      };
      cell._t = setTimeout(tick, i * 34);
    });
  }
  function setCell(cell, ch, anim) {
    const prev = cell.firstChild.textContent;
    cell.firstChild.textContent = ch;
    cell.classList.toggle('is-blank', ch === ' ');
    cell.querySelectorAll('.c__leaf').forEach(l => l.remove());
    if (anim && prev !== ' ') {
      const leaf = document.createElement('span'); leaf.className = 'c__leaf'; leaf.innerHTML = `<b>${prev === '<' ? '&lt;' : prev}</b>`;
      cell.appendChild(leaf); leaf.addEventListener('animationend', () => leaf.remove(), { once: true });
    }
  }

  /* ------------------------------------------------------------ board + status */
  function renderStatus() {
    const b = business();
    flap($('.js-clock'), b.hhmm, 5);
    const s = b.open ? t('status.open') : t('status.closed');
    $('.js-status').textContent = s; $('.js-status2').textContent = s;
    $('.js-dot').classList.toggle('is-closed', !b.open);
  }
  function renderBoardNames() { $$('[data-flap]').forEach(el => flap(el, t(el.dataset.flap), 13)); }

  /* ------------------------------------------------------------ reservation */
  const SLOTS = Array.from({ length: 33 }, (_, i) => OPEN + i * 30); // 09:00 … 01:00
  const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const dayDate = i => new Date(business().base.getTime() + i * 864e5);

  function renderDays() {
    const box = $('.js-days'); box.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const d = dayDate(i), wd = d.getUTCDay();
      const top = i === 0 ? t('today') : i === 1 ? t('tomorrow') : t('days')[wd];
      const b = document.createElement('button'); b.type = 'button'; b.className = 'day-b'; b.dataset.day = i;
      b.setAttribute('aria-pressed', String(st.day === i));
      b.innerHTML = `${top}<small>${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}${i < 2 ? ' · ' + t('days')[wd] : ''}</small>`;
      box.appendChild(b);
    }
  }
  function slotAvailable(m) { return st.day > 0 || m >= business().mins + 30; }
  function renderSlots() {
    const box = $('.js-slots');
    if (!box.children.length) SLOTS.forEach(m => { const b = document.createElement('button'); b.type = 'button'; b.className = 'slot'; b.dataset.m = m; b.textContent = hhmm(m); box.appendChild(b); });
    const now = business().mins;
    [...box.children].forEach(b => {
      const m = +b.dataset.m, ok = slotAvailable(m);
      b.disabled = !ok; b.setAttribute('aria-pressed', String(st.slot === m));
      b.classList.toggle('is-now', st.day === 0 && now >= m && now < m + 30);
    });
  }
  function defaultSlot() {
    if (st.slot && slotAvailable(st.slot)) return;
    const pref = 20 * 60;
    if (slotAvailable(pref)) { st.slot = pref; return; }
    const first = SLOTS.find(slotAvailable);
    if (first) { st.slot = first; return; }
    st.day = 1; st.slot = pref;
  }
  function slotDate(m) { // actual calendar date for messages
    const d = dayDate(st.day); return m >= 1440 ? new Date(d.getTime() + 864e5) : d;
  }
  function renderTicket() {
    const d = dayDate(st.day);
    flap($('.js-t-day'), `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')} ${t('daysT')[d.getUTCDay()]}`, 15);
    flap($('.js-t-time'), st.slot ? hhmm(st.slot) : '--:--', 5);
    flap($('.js-t-room'), t('ticketRoom')[st.room], 13);
    flap($('.js-t-ppl'), t('ppl')(st.ppl), 11);
    $('.js-night').hidden = !(st.slot >= 1440);
    $('.js-mini').textContent = `${t('days')[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')} · ${st.slot ? hhmm(st.slot) : '--:--'} · ${t('r.' + st.room)} · ${t('pplMsg')(st.ppl)}`;
  }
  function centerSlot(smooth) {
    const strip = $('.strip'), c = $('.slot[aria-pressed="true"]') || $('.slot:not(:disabled)');
    if (!strip || !c) return;
    const to = c.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2;
    strip.scrollTo({ left: Math.max(0, to), behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }
  function renderTray() {
    const ul = $('.js-tray'); ul.innerHTML = ''; let sum = 0, count = 0;
    st.tray.forEach((q, id) => {
      const it = ITEMS[id]; sum += it.p * q; count += q;
      const li = document.createElement('li');
      li.innerHTML = `<span>${it.n[LI[lang]]}</span><span class="qty"><button type="button" data-dec="${id}" aria-label="−1">−</button><output>${q}</output><button type="button" data-inc="${id}" aria-label="+1">+</button></span><span class="pr">${money(it.p * q)} ₼</span>`;
      ul.appendChild(li);
    });
    const s = $('.js-sum'); s.hidden = !count; s.innerHTML = t('sum').replace('{v}', money(sum));
    const bar = $('.js-traybar'); bar.hidden = !count; $('.js-traytext').textContent = `${t('m.tray')(count)} · ${money(sum)} AZN`;
    $$('.it .add').forEach(b => b.classList.toggle('is-in', st.tray.has(b.dataset.id)));
    renderPreview();
    return sum;
  }
  function renderQuick() {
    $('.js-quick').innerHTML = QUICK.map(id => `<button type="button" class="chip" data-inc="${id}">+ ${ITEMS[id].n[LI[lang]]} <b>${money(ITEMS[id].p)} ₼</b></button>`).join('');
  }
  function buildMessage() {
    const lines = [t('msg.hi')];
    const fmt = d => `${t('days')[d.getUTCDay()]}, ${d.getUTCDate()} ${t('months')[d.getUTCMonth()]}`;
    const cal = slotDate(st.slot || 0);
    lines.push(`• ${t('msg.day')}: ${fmt(dayDate(st.day))}`);
    lines.push(`• ${t('msg.time')}: ${st.slot ? hhmm(st.slot) : '—'}${st.slot >= 1440 ? ` (${t('msg.night')}, ${cal.getUTCDate()} ${t('months')[cal.getUTCMonth()]})` : ''}`);
    lines.push(`• ${t('msg.room')}: ${t('r.' + st.room)}`);
    lines.push(`• ${t('msg.ppl')}: ${t('pplMsg')(st.ppl)}`);
    if (st.occ.size) lines.push(`• ${t('msg.occ')}: ${[...st.occ].map(o => t('o.' + o)).join(', ')}`);
    if (st.tray.size) {
      let sum = 0; const parts = [];
      st.tray.forEach((q, id) => { parts.push(`${ITEMS[id].n[LI[lang]]} ×${q}`); sum += ITEMS[id].p * q; });
      lines.push(`• ${t('msg.pre')}: ${parts.join(', ')} (${t('msg.approx')} ${money(sum)} AZN)`);
    }
    const note = $('.js-note').value.trim(); if (note) lines.push(`• ${t('msg.note')}: ${note}`);
    const name = $('.js-name').value.trim(); lines.push(`• ${t('msg.name')}: ${name || '—'}`);
    lines.push('', t('msg.end'));
    return lines.join('\n');
  }
  function renderPreview() { $('.js-preview').textContent = buildMessage(); }
  function renderBooking() { $$('.js-rooms .pick').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.room === st.room))); renderSlots(); renderTicket(); renderPreview(); }

  /* ------------------------------------------------------------ menu */
  let tab = 'kitchen';
  function renderTabs() {
    $('.js-tabs').innerHTML = TABS.map(k => `<button type="button" class="tab" role="tab" data-tab="${k}" aria-selected="${k === tab}">${t('tab.' + k)}</button>`).join('');
  }
  function renderMenu() {
    const q = $('.js-q').value.trim().toLocaleLowerCase();
    const li = LI[lang]; let shown = 0;
    $('.js-menu').innerHTML = MENU.map((c, ci) => {
      if (!q && c.tab !== tab) return '';
      const rows = c.items.map((it, ii) => {
        const id = `${ci}-${ii}`;
        if (q && !it.slice(0, 3).some(n => n.toLocaleLowerCase().includes(q))) return '';
        shown++;
        const sub = lang !== 'az' ? `<small>${it[0]}</small>` : '';
        return `<li class="it"><span class="n">${it[li]}${sub}</span><span class="lead-dots"></span><span class="p">${money(it[3])} ₼</span><button type="button" class="add${st.tray.has(id) ? ' is-in' : ''}" data-id="${id}" data-inc="${id}" aria-label="${t('m.add')}: ${it[li]}">+</button></li>`;
      }).join('');
      return rows ? `<section class="cat"><h3>${c.k[li]}</h3><ul>${rows}</ul></section>` : '';
    }).join('');
    $('.js-empty').hidden = shown > 0;
  }

  /* ------------------------------------------------------------ language */
  function applyLang(l, first) {
    lang = l; localStorage.setItem('eyvan-lang', l); html.lang = l;
    $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-html]').forEach(el => { el.innerHTML = t(el.dataset.html); });
    $$('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', t(el.dataset.ph)); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = { az: 'Eyvan Restoranı — Eyvanda fərq var · Binəqədi', ru: 'Ресторан Эйван — Бинагади, Баку', en: 'Eyvan Restaurant — Binagadi, Baku' }[l];
    renderBoardNames(); renderStatus(); renderDays(); renderQuick(); renderTabs(); renderMenu(); renderTray(); renderBooking();
    if (!first) $$('.c__leaf').length;
  }

  /* ------------------------------------------------------------ events */
  document.addEventListener('click', e => {
    const el = e.target.closest('button, a'); if (!el) return;
    if (el.dataset.lang && el.closest('.lang')) return applyLang(el.dataset.lang);
    if (el.closest('.js-rooms') && el.dataset.room) { st.room = el.dataset.room; return renderBooking(); }
    if (el.closest('.js-rows') || el.classList.contains('js-pickroom')) {
      const r = el.closest('[data-room]')?.dataset.room || el.dataset.room; if (r) { st.room = r; renderBooking(); goTo('#bron'); }
      return;
    }
    if (el.classList.contains('day-b')) { st.day = +el.dataset.day; if (!slotAvailable(st.slot)) st.slot = null; defaultSlot(); renderDays(); renderBooking(); return centerSlot(true); }
    if (el.classList.contains('slot')) { st.slot = +el.dataset.m; return renderBooking(); }
    if (el.classList.contains('js-minus')) { st.ppl = Math.max(1, st.ppl - 1); $('.js-ppl').textContent = st.ppl; return renderBooking(); }
    if (el.classList.contains('js-plus')) { st.ppl = Math.min(40, st.ppl + 1); $('.js-ppl').textContent = st.ppl; return renderBooking(); }
    if (el.dataset.occ) { st.occ.has(el.dataset.occ) ? st.occ.delete(el.dataset.occ) : st.occ.add(el.dataset.occ); el.setAttribute('aria-pressed', String(st.occ.has(el.dataset.occ))); return renderPreview(); }
    if (el.dataset.inc) {
      const id = el.dataset.inc;
      if (el.classList.contains('add') && st.tray.has(id)) st.tray.delete(id); else st.tray.set(id, (st.tray.get(id) || 0) + 1);
      renderTray(); if (el.classList.contains('add') && !reduce && window.gsap) gsap.fromTo(el, { scale: .7 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
      return;
    }
    if (el.dataset.dec) { const id = el.dataset.dec, q = (st.tray.get(id) || 0) - 1; q > 0 ? st.tray.set(id, q) : st.tray.delete(id); return renderTray(); }
    if (el.dataset.tab) { tab = el.dataset.tab; $('.js-q').value = ''; renderTabs(); return renderMenu(); }
    const href = el.getAttribute('href');
    if (href && href.startsWith('#') && href.length > 1) { e.preventDefault(); goTo(href); }
  });
  $('.js-q').addEventListener('input', renderMenu);
  ['.js-name', '.js-note'].forEach(s => $(s).addEventListener('input', () => { $('.js-err').hidden = true; renderPreview(); }));
  $('.js-book').addEventListener('submit', e => {
    e.preventDefault();
    const err = $('.js-err');
    if (!st.slot) { err.textContent = t('b.errtime'); err.hidden = false; return; }
    if (!$('.js-name').value.trim()) { err.textContent = t('b.errname'); err.hidden = false; $('.js-name').focus(); return; }
    err.hidden = true;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(buildMessage())}`;
    const tk = $('.ticket'); tk.classList.add('is-sent');
    const row = $('.js-sentrow'); row.hidden = false; flap($('.js-t-sent'), t('sent'), 10);
    $$('.ticket .flaps').forEach((f, i) => setTimeout(() => f.classList.add('is-gold'), i * 90));
    clearTimeout(tk._t); tk._t = setTimeout(() => { tk.classList.remove('is-sent'); row.hidden = true; $$('.ticket .flaps:not(.js-t-sent)').forEach(f => f.classList.remove('is-gold')); }, 4200);
    if (matchMedia('(max-width: 1100px)').matches) tk.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    const w = window.open(url, '_blank', 'noopener'); if (!w && !window.__test) location.href = url;
  });

  /* ------------------------------------------------------------ scroll + motion */
  let lenis = null;
  function goTo(sel) {
    const target = $(sel); if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.3 }); else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  const top = $('.top');
  const onScroll = () => top.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  new IntersectionObserver(es => es.forEach(e => document.documentElement.classList.toggle('in-bron', e.isIntersecting)), { threshold: .12 }).observe($('#bron'));

  function motion() {
    const hasG = window.gsap && window.ScrollTrigger;
    if (!hasG || reduce) { html.classList.add('no-anim'); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ lerp: .11, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000)); gsap.ticker.lagSmoothing(0);
    }
    // hero: title settles, photo drifts
    gsap.from('.hero__title > *', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero__lead, .hero__actions', { y: 24, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .35 });
    gsap.from('.board', { y: 40, opacity: 0, rotateX: 8, transformPerspective: 1200, duration: 1.4, ease: 'expo.out', delay: .2 });
    gsap.to('.hero__photo', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    // section headings
    $$('.h2').forEach(h => gsap.from(h, { y: 36, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    // rooms: images open like doors (clip from the hinge)
    $$('.zal__img').forEach((img, i) => gsap.fromTo(img, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: img, start: 'top 85%' } }));
    // ticket flips in when reservation enters
    ScrollTrigger.create({ trigger: '#bron', start: 'top 70%', once: true, onEnter: () => { $$('.ticket .flaps').forEach(f => { f.textContent = ''; }); renderTicket(); } });
    // a day: horizontal track on desktop, clock flips with each stop
    const mm = gsap.matchMedia();
    const clock = $('.js-dayclock'); const stops = $$('.stop');
    let shown = '';
    const setClock = i => { const v = stops[i].dataset.time; if (v !== shown) { shown = v; flap(clock, v, 5); } };
    setClock(0);
    mm.add('(min-width: 761px)', () => {
      const track = $('.js-track');
      const dist = () => track.scrollWidth - innerWidth + 40;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: {
        trigger: '.day__pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true,
        onUpdate: s => setClock(Math.min(stops.length - 1, Math.round(s.progress * (stops.length - 1))))
      } });
      return () => tw.kill();
    });
    mm.add('(max-width: 760px)', () => {
      const sts = stops.map((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: self => self.isActive && setClock(i) }));
      return () => sts.forEach(s => s.kill());
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ------------------------------------------------------------ boot */
  defaultSlot();
  applyLang(lang, true);
  requestAnimationFrame(() => centerSlot(false));
  setInterval(() => { renderStatus(); renderSlots(); }, 30000);
  function landOnHash() {
    const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    const y = el.getBoundingClientRect().top + scrollY - 72;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
  }
  const boot = () => { motion(); setTimeout(landOnHash, 80); };
  if (document.readyState === 'complete') boot(); else addEventListener('load', boot, { once: true });
})();
