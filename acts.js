/* The build by acts. Edit this file to change the plan; index.html only draws it.
   gems: n name, r role, up level priority (0 = do not level), open = support sockets you surely have, s = supports in order [name, short effect]
   drops: lv gem level, at where, q = quest reward (game data) / g = secret or boss (Maxroll guide for 1.0), cut what to make, to where it goes
   gear: [icon / base, level, hint, mods instead of the default list] */
window.ACTS = [
{
  id: 'act1', tab: 'Акт 1', lv: '1–15', title: 'Молния вместо крови',
  goal: 'Урон наносит [[Charged Slash]]. Циклона ещё нет, поэтому Blood Stance и Frenzy Charge не нужны. Лишние саппорты откладываем на Циклон.',
  chips: ['Дух: 30', 'Гнёзд в камне: 2'],
  rot: [
    ['Пачка', ['[[Bloodied Blade]], клавишу держать', '[[Charged Slash]]: 5 цепных молний']],
    ['Одна цель', ['[[Charged Slash]] без стойки: так он шокирует']]
  ],
  gems: [
    {n: 'Charged Slash', r: 'Главный урон', up: 1, open: 2, s: [['Rage I', 'ярость: до +30% урона'], ['Lightning Attunement', '+25% урона молнией'], ['Rapid Attacks I', '+15% скорости атаки']]},
    {n: 'Rending Dash', r: 'Рывок, с 14 уровня', up: 2, open: 2, s: [['Magnified Area I', 'шире рывок']]},
    {n: 'Bloodied Blade', r: 'Вход в стойку. Хватает 1 уровня', up: 0, open: 2, s: [['Rapid Attacks I', 'быстрее встать в стойку']]}
  ],
  spirit: [
    {n: 'Herald of Ash', r: '30 духа, с 10 уровня. Сильный добивающий удар поджигает соседей', open: 2, s: [['Magnified Area I', 'шире взрыв']]}
  ],
  drops: {
    skill: [
      {lv: 1, at: 'Первый квест, Reaching Clearfell', src: 'q', cut: 'Charged Slash'},
      {lv: 1, at: 'Clearfell: тайник Abandoned Stash', src: 'g', cut: 'Bloodied Blade'},
      {at: 'The Grelwood: босс Brambleghast', src: 'g', cut: 'Charged Slash', up: 1},
      {at: 'Ogham Farmlands: круг на поле (Crop Circle)', src: 'g', cut: 'Charged Slash', up: 1},
      {lv: 5, at: 'Ogham Village: Executioner, потом Leitis', src: 'q', cut: 'Rending Dash', note: 'нужен 14 уровень'}
    ],
    support: [
      {at: 'The Mud Burrow: босс The Devourer', src: 'q', cut: 'Rage I', to: 'Charged Slash'},
      {at: 'Квест Cracks in the Earth, первая Бездна', src: 'q', cut: 'Lightning Attunement', to: 'Charged Slash'},
      {at: 'The Grelwood: ведьма Areagne', src: 'g', cut: 'Rapid Attacks I', to: 'Bloodied Blade'},
      {at: 'The Grim Tangle: Rotten Druid', src: 'g', cut: 'Magnified Area I', to: 'Herald of Ash'},
      {at: 'Tomb of the Consort: сундук-засада', src: 'g', cut: 'Magnified Area I', to: 'Rending Dash'},
      {at: 'Квест Sorrow Among Stones: ключи для Lachlann', src: 'q', cut: 'Vampirism', to: 'Cyclone', keep: 1},
      {at: 'Hunting Grounds: ритуал Dryadic Ritual', src: 'g', cut: 'Brutality I', to: 'Cyclone', keep: 1},
      {at: 'Manor Ramparts: виселица (The Gallows)', src: 'g', cut: 'Charge Profusion I', to: 'Blood Rage', keep: 1},
      {at: 'Ogham Manor: граф Геонор', src: 'q', cut: 'Pin', to: 'Herald of Blood', keep: 1}
    ],
    spirit: [
      {lv: 4, at: 'Freythorn: The King in the Mists. Ещё +30 духа', src: 'g', cut: 'Herald of Ash', note: 'нужен 10 уровень'}
    ]
  },
  rnd: 'Выпал случайный камень умения выше уровнем — вставляйте его в Charged Slash. Случайный саппорт сдвигает очередь на строку вперёд.',
  gear: {
    weapon: ['Vampiric Longsword', 9, 'Двуручный. Два одноручных меча тоже годятся: берите, где больше урона.', ['Повышенный и добавленный физ. урон', 'Скорость атаки']], helm: ['Guarded Helm', 11], body: ['Rogue Armour', 11], gloves: ['Ringmail Gauntlets', 6], boots: ['Mail Sabatons', 6],
    belt: ['Rawhide Belt', 1], amulet: ['Amber Amulet', 1], ring1: ['Iron Ring', 1], ring2: ['Iron Ring', 1], life: ['Life Flask 1'], mana: ['Mana Flask 1'], charm: ['Ruby Charm', 0, 'Чарм на выбор дают за квест Ominous Altars. Берите против той стихии, что больнее бьёт.']
  },
  tree: 18
},
{
  id: 'act2', tab: 'Акт 2', lv: '16–31', title: 'На 22 уровне переходим на Циклон',
  goal: 'Джаманра даёт камень 7 уровня: это [[Cyclone]]. С этого момента нужен двуручный меч и {{Blood_Stance}}. До него играем как в Акте 1.',
  chips: ['Дух: 30', 'Гнёзд в камне: 2'],
  rot: [
    ['Пачка', ['[[Rending Dash]] по раненым: заряд', '[[Bloodied Blade]], держать: Blood Stance', '[[Cyclone]] 6 с']],
    ['Босс', ['[[Cyclone]] ~3 с: копим ярость', '[[Blood Rage]]: заряд', '[[Bloodied Blade]], держать', '[[Cyclone]] 6 с']]
  ],
  gems: [
    {n: 'Charged Slash', r: 'Главный урон до 22 уровня', up: 1, open: 2, s: [['Rage I', 'ярость: до +30% урона'], ['Lightning Attunement', '+25% урона молнией']]},
    {n: 'Cyclone', r: 'Главный урон, с 22 уровня', up: 1, open: 2, s: [['Vampirism', 'раз в 6 с +30% урона и лич'], ['Bloodthirst', 'ярость: до +30% урона'], ['Brutality II', '+30% физ. урона']], note: 'Пока нет Bloodthirst, во втором гнезде стоит [[Brutality I]].'},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 2, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Rapid Attacks I', 'быстрее встать в стойку']]},
    {n: 'Rending Dash', r: 'Заряды за убийства рывком', up: 3, open: 2, s: [['Magnified Area I', 'шире рывок']]},
    {n: 'Blood Rage', r: 'Заряды на боссе, с 22 уровня', up: 3, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд']]}
  ],
  spirit: [
    {n: 'Herald of Blood', r: '30 духа. Ставим вместе с Циклоном вместо Herald of Ash', up: 1, open: 2, s: [['Pin', 'взрывы прибивают врагов к месту'], ['Stun I', 'на 50% быстрее копит Pin']]}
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
      {at: 'Buried Shrines: Azarian, квест The City of Seven Waters', src: 'q', cut: 'Stun I', to: 'Herald of Blood'},
      {at: 'The Titan Grotto: Zalmarath, квест A Crown of Stone', src: 'q', cut: 'Brutality II', to: 'Cyclone', note: 'третье гнездо, в Акте 3'},
      {at: 'The Path of Mourning: вазы (Shifting Vases)', src: 'g', cut: 'Mana Leech', to: 'Cyclone', note: 'если не хватает маны, иначе в запас'}
    ],
    spirit: [
      {lv: 6, at: 'The Lost City: золотой саркофаг (Golden Chest)', src: 'g', cut: 'Herald of Blood', hot: 1},
      {at: 'Trial of the Sekhemas: Rattlecage, первое убийство', src: 'q', cut: 'Herald of Blood', up: 1}
    ]
  },
  rnd: 'Первый случайный камень 7+ — это [[Blood Rage]], остальные в Циклон. Если [[Charged Slash]] уже 7 уровня, The Hooded One за золото вернёт его в неогранённый камень: режьте из него Blood Rage.',
  gear: {
    weapon: ['Rippled Longsword', 16, 'Двуручный. 10–15% шанс обновить кровотечение. Vampiric Longsword с личем тоже хорош.'], helm: ['Cowled Helm', 26], body: ['Cloaked Mail', 26], gloves: ['Layered Gauntlets', 16], boots: ['Braced Sabatons', 16],
    belt: ['Plate Belt', 25], amulet: ['Amber Amulet', 1], ring1: ['Iron Ring', 1], ring2: ['Topaz Ring', 16, 'Кольцо на сопротивление выбираете сами в Buried Shrines (Elemental Offering).'], life: ['Life Flask 1'], mana: ['Mana Flask 1'], charm: ['Ruby Charm']
  },
  asc: 'Trial of the Sekhemas: <b>Formative Years → Blood of the Arena</b>.',
  tree: 38
},
{
  id: 'act3', tab: 'Акт 3', lv: '32–44', title: 'Заряды идут сами, в конце — Worldcutter',
  goal: 'Игнагдук доводит дух до 60: рядом с [[Herald of Blood]] встаёт [[Combat Frenzy]], и заряды капают за запиненных врагов. Камень 11 уровня от Oswald — это [[Worldcutter]].',
  chips: ['Дух: 60', 'Третье гнездо в Циклоне'],
  rot: [
    ['Пачка', ['[[Bloodied Blade]], держать: Blood Stance', '[[Cyclone]] 6 с', '[[Rending Dash]] по раненым']],
    ['Босс', ['[[Bloodhound\'s Mark]] и [[Blade Conduit]]', '[[Cyclone]] ~3 с, потом [[Blood Rage]]', '[[Bloodied Blade]], держать', '[[Worldcutter]]: кровавая земля', '[[Cyclone]] по ней, 8 с']]
  ],
  gems: [
    {n: 'Cyclone', r: 'Главный урон', up: 1, open: 3, s: [['Vampirism', 'раз в 6 с +30% урона и лич'], ['Bloodthirst', 'ярость: до +30% урона'], ['Brutality II', '+30% физ. урона']], note: 'Взяли Determination — меняйте Vampirism на [[Burgeon I]]: лич теперь даёт сама нода.'},
    {n: 'Worldcutter', r: 'Босс и кровавая земля, с 41 уровня', up: 2, open: 2, s: [['Brutality II', '+30% физ. урона'], ['Stun I', 'быстрее оглушить босса']]},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 3, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Cleaving Stance', 'Циклон на 25% шире']]},
    {n: 'Blood Rage', r: 'Заряды на боссе', up: 4, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Rending Dash', r: 'Рывок и заряды', up: 4, open: 2, s: [['Magnified Area I', 'шире рывок']]},
    {n: 'Blade Conduit', r: 'Шок на боссе: +20% урона', up: 0, open: 2, s: []},
    {n: 'Bloodhound\'s Mark', r: 'Метка на босса: быстрее оглушение', up: 0, open: 2, s: []}
  ],
  spirit: [
    {n: 'Herald of Blood', r: '30 духа. Сильнее кровотечение и Pin', up: 1, open: 2, s: [['Pin', 'взрывы прибивают врагов к месту'], ['Stun I', 'на 50% быстрее копит Pin']]},
    {n: 'Combat Frenzy', r: '30 духа. Заряд раз в 7 с за Pin. Нужно 65 ловкости', up: 0, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд']]}
  ],
  drops: {
    skill: [
      {lv: 9, at: 'Sandswept Marsh: босс Rootdredge', src: 'g', cut: 'Cyclone', up: 1},
      {lv: 11, at: 'The Molten Vault: Mektul, потом Oswald', src: 'q', cut: 'Worldcutter', note: 'нужен 41 уровень', hot: 1}
    ],
    support: [
      {at: 'Случайные, из зон 33+', cut: 'Cleaving Stance', to: 'Bloodied Blade'},
      {at: 'Случайные, из зон 33+', cut: 'Cooldown Recovery I', to: 'Blood Rage'},
      {at: 'После Determination, любой уровень', cut: 'Burgeon I', to: 'Cyclone'}
    ],
    spirit: [
      {lv: 10, at: 'The Azak Bog: Игнагдук. Ещё +30 духа', src: 'g', cut: 'Combat Frenzy', note: 'нужен 36 уровень', hot: 1}
    ],
    orb: [
      {at: 'Sandswept Marsh: лагерь Orok Campfire', src: 'g', text: 'Третье гнездо в [[Cyclone]]'}
    ]
  },
  supNone: 'Гарантированных саппортов в акте нет. Режьте случайные в таком порядке:',
  rnd: 'Два случайных камня 9+ — это [[Blade Conduit]] и [[Bloodhound\'s Mark]] (31 уровень, метке нужно 57 ловкости). Остальные в Циклон.',
  gear: {
    weapon: ['Saw Blade', 37, '+20–25% площади умениям из стойки. С 33 уровня есть Flourished Longsword: двуручный с Parry, стойка без заряда.'], helm: ['Shielded Helm', 33], body: ['Scale Mail', 37], gloves: ['Doubled Gauntlets', 33], boots: ['Stacked Sabatons', 33],
    belt: ['Mail Belt', 40], amulet: ['Jade Amulet', 1, 'Нужна ловкость: 65 для Combat Frenzy, 57 для метки.'], ring1: ['Iron Ring', 1], ring2: ['Prismatic Ring', 35], life: ['Life Flask 2'], mana: ['Mana Flask 2'], charm: ['Staunching Charm', 0, 'Чарм на выбор дают за Игнагдук.']
  },
  asc: 'Trial of Chaos: <b>Manifold Master → Determination</b> на основной набор оружия.',
  tree: 55
},
{
  id: 'act4', tab: 'Акт 4', lv: '45–53', title: 'Пять камней подряд',
  goal: 'Острова дают четыре камня 12 уровня, Dark Mists — камень 13-го. Порядок островов любой: первый камень всегда в Циклон, дальше по списку.',
  chips: ['Дух: 60', 'Саппорты T4 из зон 45+'],
  rot: [
    ['Пачка', ['[[Rending Dash]] убивает кровоточащего: {{Blood-Soaked}}', '[[Cyclone]] 6 с, без Bloodied Blade']],
    ['Босс', ['[[Bloodhound\'s Mark]] и [[Blade Conduit]]', '[[Cyclone]] ~3 с, потом [[Blood Rage]]', '[[Bloodied Blade]], держать', '[[Worldcutter]]: кровавая земля', '[[Cyclone]] по ней, 8 с']]
  ],
  gems: [
    {n: 'Cyclone', r: 'Главный урон', up: 1, open: 3, s: [['Bloodthirst', 'ярость: до +30% урона'], ['Heavy Swing', '+35% физ. урона, меньше маны'], ['Brutality II', '+30% физ. урона'], ['Burgeon II', 'до +40% урона за 2 с канала'], ['Close Combat I', '+20% урона вплотную']]},
    {n: 'Worldcutter', r: 'Босс и кровавая земля', up: 2, open: 3, s: [['Brutality II', '+30% физ. урона'], ['Heavy Swing', '+35% физ. урона'], ['Stun II', 'быстрее оглушить босса']]},
    {n: 'Bloodied Blade', r: 'Вход в Blood Stance', up: 3, open: 2, s: [['Defensive Stance', 'Guard при входе в стойку'], ['Cleaving Stance', 'Циклон на 25% шире']]},
    {n: 'Blood Rage', r: 'Заряды на боссе', up: 4, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд'], ['Cooldown Recovery I', 'чаще нажимать']]},
    {n: 'Rending Dash', r: 'Рывок, заряды, Blood-Soaked', up: 4, open: 2, s: [['Blood Reave', 'убийство даёт Blood-Soaked'], ['Magnified Area I', 'шире рывок']]},
    {n: 'Blade Conduit', r: 'Шок на боссе: +20% урона', up: 0, open: 2, s: []},
    {n: 'Bloodhound\'s Mark', r: 'Метка на босса: быстрее оглушение', up: 0, open: 2, s: []}
  ],
  spirit: [
    {n: 'Herald of Blood', r: '30 духа. Сильнее кровотечение и Pin', up: 1, open: 2, s: [['Pin', 'взрывы прибивают врагов к месту'], ['Stun II', 'на 70% быстрее копит Pin'], ['Breaking Pin', 'ломает броню запиненных']]},
    {n: 'Combat Frenzy', r: '30 духа. Заряд раз в 7 с за Pin', up: 0, open: 2, s: [['Charge Profusion I', '30% шанс на лишний заряд']]}
  ],
  drops: {
    skill: [
      {lv: 12, at: 'Isle of Kin: The Blind Beast', src: 'q', cut: 'Cyclone', up: 1, hot: 1},
      {lv: 12, at: 'Shrike Island: Scourge of the Skies', src: 'q', cut: 'Worldcutter', up: 1},
      {lv: 12, at: 'Whakapanu Island', src: 'q', cut: 'Bloodied Blade', up: 1},
      {lv: 12, at: 'Abandoned Prison', src: 'q', cut: 'Blood Rage', up: 1},
      {lv: 13, at: 'Journey\'s End: Omniphobia, квест Dark Mists', src: 'q', cut: 'Cyclone', up: 1, note: 'нужен 52 уровень', hot: 1}
    ],
    support: [
      {lv: 'T4', at: 'Isle of Kin: редкий зверь в Beast Pen', src: 'g', cut: 'Heavy Swing', to: 'Cyclone', hot: 1},
      {lv: 'T4', at: 'Whakapanu Island: краб в Crabshell Cavern', src: 'g', cut: 'Blood Reave', to: 'Rending Dash'},
      {at: 'Случайные, из зон 45+', cut: 'Burgeon II', to: 'Cyclone'},
      {at: 'Случайные, из зон 45+', cut: 'Stun II', to: 'Herald of Blood'},
      {at: 'Случайные, из зон 45+', cut: 'Heavy Swing', to: 'Worldcutter'}
    ],
    orb: [
      {at: 'Isle of Kin: Fossilised Formation', src: 'g', text: 'Третье гнездо в [[Worldcutter]]'}
    ]
  },
  rnd: 'Случайные камни 12+ — в Циклон, потом в Worldcutter. Greater Jeweller\'s Orb открывает четвёртое гнездо: сразу в Циклон.',
  gear: {
    weapon: ['Claymore', 51, 'Добивает боссов с малым здоровьем (Culling Strike). Saw Blade с лучшим уроном не меняйте.'], helm: ['Closed Helm', 45], body: ['Knight Armour', 45], gloves: ['Plate Gauntlets', 45], boots: ['Covered Sabatons', 45],
    belt: ['Heavy Belt', 50], amulet: ['Jade Amulet', 1], ring1: ['Iron Ring', 1], ring2: ['Prismatic Ring', 35], life: ['Life Flask 2'], mana: ['Mana Flask 2'], charm: ['Staunching Charm']
  },
  tree: 68
},
{
  id: 'act5', tab: 'Акты 5–6', lv: '54–64', title: 'Последние саппорты перед картами',
  goal: 'Набор умений уже финальный. Растут уровень Циклона и саппорты T5 из зон 55+.',
  chips: ['Дух: 60', 'Саппорты T5 из зон 55+'],
  rot: [
    ['Пачка', ['[[Rending Dash]] убивает кровоточащего: {{Blood-Soaked}}', '[[Cyclone]] 6 с, без Bloodied Blade']],
    ['Босс', ['[[Bloodhound\'s Mark]] и [[Blade Conduit]]', '[[Cyclone]] ~3 с, потом [[Blood Rage]]', '[[Bloodied Blade]], держать', '[[Worldcutter]]: кровавая земля', '[[Cyclone]] по ней, 8 с']]
  ],
  like: 'act4', patch: {Cyclone: {s4: ['Close Combat II', '+30% урона вплотную']}},
  drops: {
    skill: [
      {lv: 14, at: 'Акт 5, Blighted Crypt: Heart of the Blight, квест The Blighted', src: 'q', cut: 'Cyclone', up: 1, note: 'нужен 58 уровень', hot: 1}
    ],
    support: [
      {at: 'Случайные, из зон 55+', cut: 'Close Combat II', to: 'Cyclone'}
    ]
  },
  supNone: 'Гарантированных саппортов в данных Актов 5–6 нет. Из случайных:',
  rnd: 'Случайные камни 14+ — в Циклон (15 уровень камня требует 64), потом в Worldcutter. В Акте 6 наград-камней в данных игры нет.',
  guess: 'Раньше ещё +40 духа и камень духа 14 уровня давала Lythara в интерлюдии. Интерлюдии убрали, новое место не подтверждено. Найдёте — поднимайте [[Herald of Blood]] и добавляйте третьим [[Herald of Ash]].',
  gear: {
    weapon: ['Montante', 56, '+15–20% площади атак.'], helm: ['Decorated Helm', 54], body: ['Gladiator Armour', 58], gloves: ['Burnished Gauntlets', 54], boots: ['Flexile Sabatons', 54],
    belt: ['Heavy Belt', 50], amulet: ['Jade Amulet', 1], ring1: ['Iron Ring', 1], ring2: ['Prismatic Ring', 35], life: ['Life Flask 2'], mana: ['Mana Flask 2'], charm: ['Staunching Charm']
  },
  asc: 'Третье испытание: <b>Traditions of Combat → Vaal Artefacts</b>. Умираете — вместо них Karui.',
  tree: 80
},
{
  id: 'maps', tab: 'Карты', lv: '65+', title: 'Финальный набор',
  goal: 'Циклон на пяти саппортах. Дальше растут только уровни камней, дерево и вещи.',
  chips: ['Дух: 60 и больше', 'До 5 гнёзд в камне'],
  rot: [
    ['Пачка', ['[[Rending Dash]] убивает кровоточащего: {{Blood-Soaked}}', '[[Cyclone]] 6 с, без Bloodied Blade']],
    ['Босс', ['[[Bloodhound\'s Mark]] и [[Blade Conduit]]', '[[Cyclone]] ~3 с, потом [[Blood Rage]]', '[[Bloodied Blade]], держать', '[[Worldcutter]]: кровавая земля', '[[Cyclone]] по ней, 8 с']]
  ],
  like: 'act5', allOpen: 1,
  order: {
    title: 'Что улучшать по порядку',
    list: [
      ['Cyclone', 'Уровень камня и пятое гнездо (Perfect Jeweller\'s Orb).'],
      ['Worldcutter', 'Уровень камня, потом гнёзда.'],
      ['Herald of Blood', 'Камни духа только сюда: сильнее кровотечение.'],
      ['Bloodied Blade', 'Уровень даёт больше Guard от Defensive Stance.'],
      ['Blood Rage', 'Последним, вместе с Rending Dash: уровень почти только сокращает перезарядку.']
    ],
    no: 'Не качать: [[Combat Frenzy]], [[Blade Conduit]], [[Bloodhound\'s Mark]]. Эффект почти не растёт, а ловкости просят до 157.'
  },
  gear: {
    weapon: ['Greatsword', 73, 'Самый крупный удар: лучшее кровотечение и лич. С 79 уровня почти такой же урон у Balanced Longsword, но с Parry.'], helm: ['Gallant Helm', 61], body: ['Overclad Armour', 73], gloves: ['Ornate Gauntlets', 61], boots: ['Bold Sabatons', 61],
    belt: ['Heavy Belt', 50], amulet: ['Gold Amulet', 1], ring1: ['Iron Ring', 1], ring2: ['Amethyst Ring', 20], life: ['Life Flask 2'], mana: ['Mana Flask 2', 0, 'С Karui в восхождении: Ultimate, 20% качества, мод на количество восстановления. Guard равен этому количеству.'], charm: ['Staunching Charm']
  },
  asc: 'Четвёртое испытание: <b>Defensive Styles → Deflect + Frenzy Charge</b>.',
  tree: 115
}
];

/* what to look for on each slot: campaign / maps */
window.MODS = {
  weapon: ['Меч', ['Повышенный и добавленный физ. урон', 'Больше накопления оглушения (ускоряет Pin)', 'Гнёзда: Mind Rune'], ['Максимум физ. урона', 'Больше накопления оглушения', 'Гнёзда: Mind Rune']],
  helm: ['Шлем', ['Здоровье', 'Сопротивления', 'Сила, Ловкость'], ['Здоровье', 'Сопротивления до 75%', '% брони и уклонения']],
  body: ['Нательник', ['Здоровье', 'Сопротивления', 'Сила, Ловкость'], ['Здоровье', '% брони и уклонения', 'Сопротивления, порог оглушения']],
  gloves: ['Перчатки', ['Добавленный физ. урон к атакам', 'Здоровье, сопротивления'], ['Добавленный физ. урон к атакам', 'Здоровье, сопротивления']],
  boots: ['Ботинки', ['Скорость передвижения, это главное', 'Здоровье, сопротивления'], ['30% скорости передвижения', 'Здоровье, сопротивления']],
  belt: ['Пояс', ['Здоровье', 'Сопротивления, Сила'], ['Здоровье', 'Сопротивления, порог оглушения']],
  amulet: ['Амулет', ['Здоровье', 'Сила, Ловкость', 'Мана'], ['+ к уровню умений ближнего боя', 'Здоровье, атрибуты']],
  ring1: ['Кольцо', ['Добавленный физ. урон к атакам', 'Мана, сопротивления'], ['Добавленный физ. урон к атакам', 'Сопротивления, мана']],
  ring2: ['Кольцо', ['Добавленный физ. урон к атакам', 'Недостающие сопротивления'], ['Добавленный физ. урон к атакам', 'Сопротивления, мана']],
  life: ['Флакон здоровья', ['Меняйте у торговца на более высокий уровень'], ['Количество восстановления', 'Мгновенное восстановление при малом здоровье']],
  mana: ['Флакон маны', ['Меняйте у торговца на более высокий уровень'], ['Количество восстановления']],
  charm: ['Чарм', ['От той стихии, что вас убивает'], ['От той стихии, что вас убивает']]
};
