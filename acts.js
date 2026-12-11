/* The build by acts. Edit this file to change the plan; index.html only draws it.
   gems: n name, r role, up level priority (0 = do not level), open = support sockets you surely have, s = supports in order [name, short effect], alt = instead of the row above
   drops: lv gem level, at where, q = quest reward (game data) / g = secret or boss (Maxroll guide for 1.0), cut what to make, to where it goes
   skip: what is not worth the detour. Item cards are in gear.js */
window.ACTS = [
{
  id: 'act1', tab: 'Акт 1', lv: '1–15', title: 'Два меча: молния по пачкам, удар из стойки по боссам',
  goal: 'Берём два одноручных меча. Пачки убивает [[Charged Slash]]. Редких и боссов бьём обычным ударом из стойки: он бесплатный и по одной цели примерно вдвое сильнее. <span class="tg c">Расчёт</span>',
  chips: ['Дух: 30', 'Гнёзд в камне: 2'],
  rot: [
    ['Пачка', ['[[Bloodied Blade]], клавишу держать', '[[Charged Slash]]: 5 цепных молний']],
    ['Босс', ['[[War Banner]], как накопилась слава', '[[Bloodied Blade]], клавишу держать', '[[Sword Slash|Обычный удар]]: удар и две волны', 'повторять']]
  ],
  gems: [
    {n: 'Charged Slash', r: 'Пачки', up: 1, open: 2, s: [['Lightning Attunement', '+25% урона молнией'], ['Rapid Attacks I', '+15% скорости атаки']]},
    {n: 'Bloodied Blade', r: 'Вход в стойку, начинает каждую связку', up: 2, open: 2, s: [['Rage I', 'ярость: до +30% урона всем атакам'], ['Rapid Attacks I', '+15% скорости атаки']]},
    {n: 'Rending Dash', r: 'Рывок, с 14 уровня', up: 3, open: 2, s: []},
    {n: 'Sword Slash', r: 'Обычный удар мечом. Камень не нужен: растёт с вашим уровнем', up: 0, open: 2, s: [['Brutality I', '+25% физ. урона'], ['Vampirism', 'раз в 6 с удар на 30% сильнее и лечит']]}
  ],
  spirit: [
    {n: 'War Banner', r: '30 духа, с 10 уровня. Ставим на боссе: 10 с +25% урона и +25% скорости атаки', up: 0, open: 2, s: [['Prolonged Duration I', 'знамя стоит на 30% дольше']]},
    {n: 'Herald of Ash', r: 'Вместо знамени, если не хотите лишнюю кнопку: добитые поджигают соседей', up: 0, open: 2, alt: 1, s: [['Magnified Area I', 'шире взрыв']]}
  ],
  drops: {
    skill: [
      {lv: 1, at: 'Первый квест, Reaching Clearfell', src: 'q', cut: 'Bloodied Blade', hot: 1},
      {lv: 1, at: 'Clearfell: тайник Abandoned Stash', src: 'g', cut: 'Charged Slash', hot: 1},
      {at: 'Ogham Farmlands: круг на поле (Crop Circle)', src: 'g', cut: 'Charged Slash', up: 1},
      {lv: 5, at: 'Ogham Village: Executioner, потом Leitis', src: 'q', cut: 'Rending Dash', note: 'нужен 14 уровень'}
    ],
    support: [
      {at: 'Квест Cracks in the Earth, первая Бездна', src: 'q', cut: 'Rage I', to: 'Bloodied Blade', hot: 1},
      {at: 'The Grelwood: ведьма Areagne', src: 'g', cut: 'Brutality I', to: 'Sword Slash'},
      {at: 'The Grim Tangle: Rotten Druid', src: 'g', cut: 'Rapid Attacks I', to: 'Bloodied Blade'},
      {at: 'Tomb of the Consort: сундук-засада', src: 'g', cut: 'Lightning Attunement', to: 'Charged Slash'},
      {at: 'Квест Sorrow Among Stones: ключи для Lachlann', src: 'q', cut: 'Vampirism', to: 'Sword Slash'},
      {at: 'Hunting Grounds: ритуал Dryadic Ritual', src: 'g', cut: 'Rapid Attacks I', to: 'Charged Slash'},
      {at: 'Manor Ramparts: виселица (The Gallows)', src: 'g', cut: 'Prolonged Duration I', to: 'War Banner'},
      {at: 'Ogham Manor: граф Геонор', src: 'q', cut: 'Charge Profusion I', to: 'Blood Rage', keep: 1}
    ],
    spirit: [
      {lv: 4, at: 'Freythorn: The King in the Mists. Ещё +30 духа', src: 'g', cut: 'War Banner', note: 'нужен 10 уровень'}
    ]
  },
  rnd: 'Умираете — [[Vampirism]] берите раньше, вторым. Случайный камень умения выше уровнем — в Charged Slash.',
  skip: 'The Devourer в Mud Burrow и Brambleghast: с каждого по одному камню, крюк того не стоит.',
  tn: 'Очки 13–18 работают только с двуручным мечом. Дойдёте до Overwhelm — меняйте два меча на двуручный.',
  tree: 18
},
{
  id: 'act2', tab: 'Акт 2', lv: '16–31', title: 'Двуручный меч, с 22 уровня — Циклон',
  goal: 'Взяли Overwhelm (~16 уровень) — меняем два меча на двуручный, а старые вешаем на второй набор: они дают {{Parry}}. Джаманра даёт камень 7 уровня: это [[Cyclone]], дальше играем через {{Blood_Stance}}.',
  chips: ['Дух: 30', 'Гнёзд в камне: 2'],
  rot: [
    ['До 22', ['как в Акте 1, только мечом в две руки']],
    ['Пачка', ['[[Rending Dash]] по раненым: заряд', '[[Bloodied Blade]], держать: Blood Stance', '[[Cyclone]] 6 с']],
    ['Босс', ['[[War Banner]]', '[[Bloodied Blade]] → [[Sword Slash|удар]]: копим ярость', '[[Blood Rage]] или {{Parry}}', '[[Bloodied Blade]], держать', '[[Cyclone]] 6 с']]
  ],
  gems: [
    {n: 'Charged Slash', r: 'Пачки до 22 уровня', up: 1, open: 2, s: [['Lightning Attunement', '+25% урона молнией'], ['Rapid Attacks I', '+15% скорости атаки']]},
    {n: 'Cyclone', r: 'Главный урон, с 22 уровня', up: 1, open: 2, s: [['Bloodthirst', 'ярость: до +30% урона'], ['Burgeon I', 'до +40% урона за 4 с канала'], ['Lightning Attunement', '+25% урона молнией, шок']], note: 'До первого испытания вместо Burgeon I держите [[Vampirism]]: он лечит. Потом лич даёт нода Determination.'},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 2, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Rapid Attacks I', '+15% скорости атаки']]},
    {n: 'Rending Dash', r: 'Заряды за убийства рывком', up: 3, open: 2, s: [['Magnified Area I', 'шире рывок']]},
    {n: 'Blood Rage', r: 'Заряды на боссе, с 22 уровня', up: 3, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд']]},
    {n: 'Sword Slash', r: 'Босс, пока нет заряда. Камень не нужен', up: 0, open: 2, s: [['Rage I', 'копит ярость для Blood Rage'], ['Brutality I', '+25% физ. урона']]}
  ],
  spirit: [
    {n: 'War Banner', r: '30 духа. +25% урона и +25% скорости атаки на 10 с', up: 0, open: 2, s: [['Prolonged Duration I', 'знамя стоит на 30% дольше']]},
    {n: 'Herald of Blood', r: 'Ещё 30 духа: мод на нагруднике или амулете, иначе Акт 3. Убитые взрываются', up: 1, open: 2, s: [['Magnified Area I', 'шире взрывы']]}
  ],
  drops: {
    skill: [
      {lv: 5, at: 'Vastiri Outskirts: Rathbreaker, потом Zarka', src: 'q', cut: 'Charged Slash', up: 1},
      {lv: 6, at: 'Traitor\'s Passage: Bell Chest или The Halani Gates: L\'im', src: 'g', cut: 'Charged Slash', up: 1},
      {lv: 7, at: 'The Halani Gates: Джаманра, потом Zarka', src: 'q', cut: 'Cyclone', note: 'нужен 22 уровень', hot: 1},
      {at: 'Buried Shrines: Guarded Sarcophagus', src: 'g', cut: 'Blood Rage', note: 'если это камень умения 7+'}
    ],
    support: [
      {at: 'Mastodon Badlands: Shrine of Bones', src: 'g', cut: 'Bloodthirst', to: 'Cyclone', hot: 1},
      {at: 'The Bone Pits: Iktab, квест A Theft of Ivory', src: 'q', cut: 'Defensive Stance', to: 'Bloodied Blade'},
      {at: 'Buried Shrines: Azarian, квест The City of Seven Waters', src: 'q', cut: 'Burgeon I', to: 'Cyclone'},
      {at: 'The Titan Grotto: Zalmarath, квест A Crown of Stone', src: 'q', cut: 'Mana Leech', to: 'Cyclone', note: 'если не хватает маны, иначе в запас'},
      {at: 'The Path of Mourning: вазы (Shifting Vases)', src: 'g', cut: 'Magnified Area I', to: 'Blade Conduit', keep: 1}
    ],
    spirit: [
      {lv: 6, at: 'The Lost City: золотой саркофаг (Golden Chest)', src: 'g', cut: 'Herald of Blood', hot: 1},
      {at: 'Trial of the Sekhemas: Rattlecage, первое убийство', src: 'q', cut: 'Herald of Blood', up: 1}
    ]
  },
  rnd: 'Первый случайный камень 7+ — это [[Blood Rage]], остальные в Циклон. Если [[Charged Slash]] уже 7 уровня, The Hooded One за золото вернёт его в неогранённый камень: режьте из него Blood Rage.',
  asc: 'Trial of the Sekhemas: <b>Manifold Master → Determination</b> на основной набор оружия.',
  tree: 38
},
{
  id: 'act3', tab: 'Акт 3', lv: '32–44', title: 'Шоковая земля под Циклон',
  goal: 'Камень 9 уровня с Rootdredge — это [[Blade Conduit]]. Он оставляет шоковую землю: Циклон, проехав по ней, получает +50% урона молнией и сам шокирует. С 41 уровня главный урон по боссу даёт [[Worldcutter]].',
  chips: ['Дух: 60', 'Третье гнездо в Циклоне'],
  rot: [
    ['Пачка', ['[[Blade Conduit]] в пачку', '[[Bloodied Blade]], держать: Blood Stance', '[[Cyclone]] по шоковой земле, 6 с', '[[Rending Dash]] по раненым']],
    ['Босс до 41', ['[[War Banner]]', '[[Blood Rage]] или {{Parry}}', '[[Blade Conduit]]', '[[Bloodied Blade]], держать', '[[Cyclone]] 6 с']],
    ['Босс с 41', ['[[War Banner]]', '[[Blood Rage]] или {{Parry}}', '[[Bloodied Blade]], держать', '[[Echoing Strikes]]: копии за заряды', '[[Worldcutter]] до третьей стадии', '[[Blade Conduit]]', '[[Cyclone]]']],
    ['Нет заряда', ['[[Bloodied Blade]] → [[Sword Slash|удар]], пока не вернётся Blood Rage']]
  ],
  gems: [
    {n: 'Cyclone', r: 'Главный урон', up: 1, open: 3, s: [['Bloodthirst', 'ярость: до +30% урона'], ['Burgeon I', 'до +40% урона за 4 с канала'], ['Lightning Attunement', '+25% урона молнией, шок']]},
    {n: 'Worldcutter', r: 'Урон по боссу, с 41 уровня. Третья стадия бьёт вчетверо сильнее', up: 2, open: 2, s: [['Brutality II', '+30% физ. урона'], ['Burgeon I', 'урон растёт, пока держите']]},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 3, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Cleaving Stance', 'Циклон на 25% шире']]},
    {n: 'Blood Rage', r: 'Заряды на боссе', up: 4, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Rending Dash', r: 'Рывок и заряды', up: 4, open: 2, s: [['Magnified Area I', 'шире рывок']]},
    {n: 'Blade Conduit', r: 'Шоковая земля на 4 с: +50% урона Циклона. С 31 уровня', up: 0, open: 2, s: [['Rapid Attacks I', 'быстрее поставить'], ['Magnified Area I', 'шире земля']]},
    {n: 'Echoing Strikes', r: 'Копии повторяют Worldcutter. Стойку не сбивает. С 31 уровня', up: 0, open: 2, s: [['Perpetual Charge', '25% шанс не потратить заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Sword Slash', r: 'Босс, пока нет заряда. Камень не нужен', up: 0, open: 2, s: [['Rage I', 'копит ярость для Blood Rage'], ['Brutality I', '+25% физ. урона']]}
  ],
  spirit: [
    {n: 'War Banner', r: '30 духа. +25% урона и +25% скорости атаки на 10 с', up: 0, open: 2, s: [['Prolonged Duration I', 'знамя стоит на 30% дольше']]},
    {n: 'Herald of Blood', r: '30 духа. Сильнее кровотечение, убитые взрываются', up: 1, open: 2, s: [['Magnified Area I', 'шире взрывы']]}
  ],
  drops: {
    skill: [
      {lv: 9, at: 'Sandswept Marsh: босс Rootdredge', src: 'g', cut: 'Blade Conduit', hot: 1},
      {lv: 11, at: 'The Molten Vault: Mektul, потом Oswald', src: 'q', cut: 'Worldcutter', note: 'нужен 41 уровень', hot: 1}
    ],
    support: [
      {at: 'Случайный, из зон 33+', cut: 'Cleaving Stance', to: 'Bloodied Blade'},
      {at: 'Случайный, любой уровень', cut: 'Perpetual Charge', to: 'Echoing Strikes'},
      {at: 'Случайный, из зон 16+', cut: 'Brutality II', to: 'Worldcutter'},
      {at: 'Случайный, из зон 33+', cut: 'Cooldown Recovery I', to: 'Blood Rage'}
    ],
    spirit: [
      {lv: 10, at: 'The Azak Bog: Игнагдук. Ещё +30 духа', src: 'g', cut: 'Herald of Blood', up: 1, hot: 1}
    ],
    orb: [
      {at: 'Sandswept Marsh: лагерь Orok Campfire', src: 'g', text: 'Третье гнездо в [[Cyclone]]'}
    ]
  },
  supNone: 'Гарантированных саппортов в акте нет. Режьте случайные в таком порядке:',
  rnd: 'Первый случайный камень 9+ — это [[Echoing Strikes]], остальные в Циклон.',
  asc: 'Trial of Chaos: <b>Formative Years → Pit Fighter</b> (даёт Blood of the Arena).',
  tree: 55
},
{
  id: 'act4', tab: 'Акт 4', lv: '45–53', title: 'Пять камней подряд',
  goal: 'Острова дают четыре камня 12 уровня, Dark Mists — камень 13-го. Порядок островов любой: первый камень всегда в Циклон, дальше по списку.',
  chips: ['Дух: 60', 'Саппорты T4 из зон 45+'],
  rot: [
    ['Пачка', ['[[Rending Dash]] добивает кровоточащего: {{Blood-Soaked}}', '[[Blade Conduit]] в следующую пачку', '[[Cyclone]] 6 с, без Bloodied Blade']],
    ['Босс', ['[[War Banner]]', '[[Blood Rage]] или {{Parry}}', '[[Bloodied Blade]], держать', '[[Echoing Strikes]]: копии за заряды', '[[Worldcutter]] до третьей стадии', '[[Blade Conduit]]', '[[Cyclone]]']],
    ['Нет заряда', ['[[Bloodied Blade]] → [[Sword Slash|удар]], пока не вернётся Blood Rage']]
  ],
  gems: [
    {n: 'Cyclone', r: 'Главный урон', up: 1, open: 3, s: [['Bloodthirst', 'ярость: до +30% урона'], ['Burgeon II', 'до +40% урона за 2 с канала'], ['Lightning Attunement', '+25% урона молнией, шок'], ['Close Combat I', '+20% урона вплотную'], ['Heavy Swing', '+35% физ. урона, меньше маны']], note: 'Ronarray вместо Heavy Swing ставит [[Ancestral Call I]]: раз в 5 с два духа повторяют удар. Повторяют ли они весь спин — проверить. <span class="tg g">Догадка</span>'},
    {n: 'Worldcutter', r: 'Урон по боссу', up: 2, open: 3, s: [['Ancestral Call I', 'два духа повторяют удар'], ['Heavy Swing', '+35% физ. урона'], ['Burgeon II', 'до +40% урона за 2 с канала'], ['Brutality II', '+30% физ. урона']]},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 3, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Cleaving Stance', 'Циклон на 25% шире']]},
    {n: 'Blood Rage', r: 'Заряды на боссе', up: 4, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Rending Dash', r: 'Рывок, заряды, Blood-Soaked', up: 4, open: 2, s: [['Blood Reave', 'убийство даёт Blood-Soaked'], ['Magnified Area I', 'шире рывок']]},
    {n: 'Blade Conduit', r: 'Шоковая земля на 4 с: +50% урона Циклона', up: 0, open: 2, s: [['Rapid Attacks I', 'быстрее поставить'], ['Magnified Area I', 'шире земля']]},
    {n: 'Echoing Strikes', r: 'Копии повторяют Worldcutter. Стойку не сбивает', up: 0, open: 2, s: [['Perpetual Charge', '25% шанс не потратить заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Sword Slash', r: 'Босс, пока нет заряда. Камень не нужен', up: 0, open: 3, s: [['Rage I', 'копит ярость для Blood Rage'], ['Brutality I', '+25% физ. урона'], ['Rapid Attacks I', '+15% скорости атаки']]}
  ],
  spirit: [
    {n: 'War Banner', r: '30 духа. +25% урона и +25% скорости атаки на 10 с', up: 0, open: 2, s: [['Prolonged Duration I', 'знамя стоит на 30% дольше']]},
    {n: 'Herald of Blood', r: '30 духа. Сильнее кровотечение, убитые взрываются', up: 1, open: 2, s: [['Magnified Area I', 'шире взрывы'], ['Pin', 'прибивает врагов, нужен для Combat Frenzy'], ['Stun II', 'на 70% быстрее копит Pin']]},
    {n: 'Combat Frenzy', r: 'Третьим, если на вещах ещё 30 духа. Заряд раз в 7 с за Pin. Нужно 65 ловкости', up: 0, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд']]}
  ],
  drops: {
    skill: [
      {lv: 12, at: 'Isle of Kin: The Blind Beast', src: 'q', cut: 'Cyclone', up: 1, hot: 1},
      {lv: 12, at: 'Shrike Island: Scourge of the Skies', src: 'q', cut: 'Worldcutter', up: 1, hot: 1},
      {lv: 12, at: 'Whakapanu Island', src: 'q', cut: 'Bloodied Blade', up: 1},
      {lv: 12, at: 'Abandoned Prison', src: 'q', cut: 'Blood Rage', up: 1},
      {lv: 13, at: 'Journey\'s End: Omniphobia, квест Dark Mists', src: 'q', cut: 'Cyclone', up: 1, note: 'нужен 52 уровень'}
    ],
    support: [
      {lv: 'T4', at: 'Isle of Kin: редкий зверь в Beast Pen', src: 'g', cut: 'Ancestral Call I', to: 'Worldcutter', hot: 1},
      {lv: 'T4', at: 'Whakapanu Island: краб в Crabshell Cavern', src: 'g', cut: 'Blood Reave', to: 'Rending Dash', hot: 1},
      {at: 'Случайный, из зон 45+', cut: 'Heavy Swing', to: 'Worldcutter'},
      {at: 'Случайный, из зон 45+', cut: 'Burgeon II', to: 'Cyclone'},
      {at: 'Случайный, из зон 33+', cut: 'Close Combat I', to: 'Cyclone', note: 'четвёртое гнездо'}
    ],
    orb: [
      {at: 'Isle of Kin: Fossilised Formation', src: 'g', text: 'Третье гнездо в [[Worldcutter]]'}
    ]
  },
  rnd: 'Случайные камни 12+ — в Циклон, потом в Worldcutter. Камень духа 8+ — [[Combat Frenzy]], если набрали 90 духа. Greater Jeweller\'s Orb открывает четвёртое гнездо: сразу в Циклон.',
  tree: 68
},
{
  id: 'act5', tab: 'Акты 5–6', lv: '54–64', title: 'Последние саппорты перед картами',
  goal: 'Набор умений уже финальный. Растут уровень Циклона и саппорты T5 из зон 55+.',
  chips: ['Дух: 60', 'Саппорты T5 из зон 55+'],
  like: 'act4', patch: {Cyclone: [3, ['Close Combat II', '+30% урона вплотную']]},
  drops: {
    skill: [
      {lv: 14, at: 'Акт 5, Blighted Crypt: Heart of the Blight, квест The Blighted', src: 'q', cut: 'Cyclone', up: 1, note: 'нужен 58 уровень', hot: 1}
    ],
    support: [
      {at: 'Случайный, из зон 55+', cut: 'Close Combat II', to: 'Cyclone'}
    ]
  },
  supNone: 'Гарантированных саппортов в данных Актов 5–6 нет. Из случайных:',
  rnd: 'Случайные камни 14+ — в Циклон (15 уровень камня требует 64), потом в Worldcutter. В Акте 6 наград-камней в данных игры нет.',
  guess: 'Раньше ещё +40 духа и камень духа 14 уровня давала Lythara в интерлюдии. Интерлюдии убрали, новое место не подтверждено. Найдёте — это готовое место под [[Combat Frenzy]].',
  asc: 'Третье испытание: <b>Traditions of Combat → Vaal Artefacts</b>. Умираете — вместо них Karui.',
  tree: 82
},
{
  id: 'maps', tab: 'Карты', lv: '65+', title: 'Финальный набор',
  goal: 'Циклон на пяти саппортах. Дальше растут только уровни камней, дерево и вещи.',
  chips: ['Дух: 60 и больше', 'До 5 гнёзд в камне'],
  like: 'act5', allOpen: 1,
  order: {
    title: 'Что улучшать по порядку',
    list: [
      ['Cyclone', 'Уровень камня и пятое гнездо (Perfect Jeweller\'s Orb).'],
      ['Worldcutter', 'Уровень камня, потом гнёзда.'],
      ['Herald of Blood', 'Камни духа только сюда: сильнее кровотечение и взрывы.'],
      ['Bloodied Blade', 'Уровень даёт больше Guard от Defensive Stance.'],
      ['Blood Rage', 'Последним, вместе с Rending Dash: уровень почти только сокращает перезарядку.']
    ],
    no: 'Не качать: [[War Banner]], [[Blade Conduit]], [[Echoing Strikes]], [[Combat Frenzy]]. Нужный эффект от уровня почти не растёт.'
  },
  asc: 'Четвёртое испытание: <b>Defensive Styles → Bait and Switch</b> (отклонённый удар даёт Frenzy Charge).',
  tree: 117
}
];
