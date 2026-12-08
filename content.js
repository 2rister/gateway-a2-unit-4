// Each row contains the prompt, accepted answers, feedback, and optional choices.
const sections = [
  {name:'Vocabulary', title:'Words for the journey', groups:[
    {title:'Countries & nationalities', instruction:'Выбери слово, которое подходит по смыслу и форме.', rows:[
      ['Lena’s from Warsaw. She’s ___.','Polish','После She’s здесь нужно прилагательное национальности.','Poland|Polish|Poles'],
      ['Marco is Italian. He lives in ___.','Italy','После lives in здесь нужно название страны.','Italian|Italy|India'],
      ['Our guide comes from Greece. He’s ___.','Greek','Greece — страна, Greek — национальность.','Greece|German|Greek'],
      ['The city of Cairo is in ___.','Egypt','Cairo — столица Египта.','Egypt|Egyptian|Ecuador'],
      ['Clara comes from Switzerland. She’s ___.','Swiss','Switzerland → Swiss.','Swedish|Switzerland|Swiss'],
      ['My cousins live in Wales. They’re ___.','Welsh','Wales → Welsh.','Welsh|Wales|Scottish'],
      ['Mei is Chinese. She’s from ___.','China','Chinese — национальность, China — страна.','Chinese|China|Chile']
    ]},
    {title:'At the travel agency', instruction:'Впиши подходящее слово или выражение из списка.', bank:'flight · go sightseeing · luggage · package holiday · passport · souvenir', rows:[
      ['I keep this little wooden boat on my desk to remember the island. It’s a ___.','souvenir','Предмет на память о поездке — souvenir.'],
      ['All our bags and suitcases are here. This is our ___.','luggage','Luggage — багаж. Это неисчисляемое слово.'],
      ['The hotel, plane tickets and meals were all in one price. We chose a ___.','package holiday','Package holiday включает несколько услуг за одну цену.'],
      ['Show your ___ at the border. The officer needs to see your photo and nationality.','passport','Паспорт удостоверяет личность и гражданство.'],
      ['Let’s ___ this afternoon. I want to see the old square and the castle.','go sightseeing','Осматривать достопримечательности — go sightseeing.'],
      ['Our ___ from Rome leaves at six. We need to be at the airport early.','flight','Поездка на самолёте — flight.']
    ]},
    {title:'How did they travel?', instruction:'Восстанови слово по подсказке. Впиши его целиком.', rows:[
      ['A city train that runs below the streets.　u _ d _ r g r _ _ n d','underground','Британское название метро — the underground.'],
      ['A large vehicle that carries heavy goods by road.　l _ r r _','lorry','Грузовик в британском английском — lorry.'],
      ['You pay the driver to take you to an address.　t _ x _','taxi','Пассажир называет адрес водителю такси.'],
      ['This aircraft can stop in the air above one place.　h _ l _ c _ p t _ r','helicopter','Вертолёт — helicopter.'],
      ['A bus for long journeys between towns.　c _ _ c h','coach','Междугородний автобус — coach.'],
      ['It runs on rails along city streets.　t r _ m','tram','Трамвай движется по рельсам.'],
      ['A small motorbike.　m _ p _ d','moped','Мопед по-английски — moped.']
    ]}
  ]},
  {name:'Grammar', title:'A trip into the past',groups:[
    {title:'At the station',instruction:'Прочитай разговор и выбери форму be в прошедшем времени.',rows:[
      ['Mia: Where ___ you yesterday morning?','were','С you употребляется were.','was|were'],
      ['Leo: I ___ at the station with my parents.','was','I was — я был.','were|was'],
      ['Mia: ___ the ticket office open?','Was','The ticket office — единственное число.','Was|Were'],
      ['Leo: No, it ___. We used a machine outside.','wasn’t','Краткий отрицательный ответ на Was it…? — No, it wasn’t.','weren’t|wasn’t'],
      ['Mia: ___ your parents worried about the time?','Were','Your parents — множественное число.','Were|Was'],
      ['Leo: No, they ___. We had plenty of time.','weren’t','Краткий ответ с they — No, they weren’t.','wasn’t|weren’t'],
      ['Mia: How ___ the journey?','was','The journey — одна поездка.','was|were'],
      ['Leo: Great! The seats ___ really comfortable.','were','The seats — множественное число.','was|were']
    ]},
    {title:'Fix the mistake',instruction:'Замени только выделенную часть. Остальные слова уже на своих местах.',rows:[
      ['[There were] a café by the old bridge.','There was','A café — один объект, поэтому there was.'],
      ['[Was there] any buses after nine?','Were there','С buses нужен вопрос Were there …?'],
      ['There [wasn’t] any boats on the lake.','weren’t|were not','Boats — множественное число. Отрицание: weren’t.'],
      ['[Were] a hotel near the airport?','Was there','Вопрос о наличии одного объекта начинается с Was there …?'],
      ['No, there [weren’t] a lift in our hotel.','wasn’t|was not','A lift требует формы wasn’t.'],
      ['[There was] three tickets in the envelope.','There were','Three tickets — множественное число.']
    ]},
    {title:'Could you …?',instruction:'Впиши could или couldn’t.',rows:[
      ['The gate was locked, so we ___ get into the garden.','couldn’t|could not','Закрытые ворота помешали войти.'],
      ['Our room was on the top floor. We ___ see the whole city from our window.','could','Вид из окна давал такую возможность.'],
      ['“___ you ride a bike when you were six?” “Yes, I could.”','Could','Вопрос о прошлом умении начинается с Could.'],
      ['I forgot my glasses. I ___ read the small words on the map.','couldn’t|could not','Без очков прочитать мелкий текст не удалось.']
    ]},
    {title:'Yesterday’s journey',instruction:'Впиши пропущенные слова в Past simple. Используй подсказки в скобках.',rows:[
      ['Yesterday Jo ___ (study) a map before breakfast.','studied','Согласная + y: study → studied.'],
      ['She ___ (stop) at a village shop on the way.','stopped','В stop конечная p удваивается перед -ed.'],
      ['She ___ (not buy) a map there. She already had one.','didn’t buy|did not buy','После didn’t нужен глагол buy в начальной форме.'],
      ['Ben: ___ (you / take) any photos of the village?','Did you take','Вопрос: Did + you + начальная форма take.'],
      ['Jo: Yes, I ___. I took three.','did','Краткий ответ на Did you …? — Yes, I did.'],
      ['Jo: Then we ___ (go) up a hill.','went','У go особая форма прошедшего времени: went.'],
      ['We ___ (decide) to eat our lunch at the top.','decided','Если глагол оканчивается на e, прибавляем -d.']
    ]}
  ]},
  {name:'Use of English',title:'The island bus',groups:[
    {title:'A new route',instruction:'Сначала прочитай рассказ целиком. Затем выбери слово для каждого пропуска.',passage:[
      'Last summer, my family (1) ___ a small island. There (2) ___ only one bus on the island, and everyone knew its driver, Rosa. On Monday we (3) ___ to the harbour to catch her bus.',
      '“(4) ___ you buy your tickets yesterday?” Rosa asked. We showed them to her. The bus climbed a hill. From the top, we (5) ___ see the sea on both sides. There (6) ___ any cars on the road that morning. At the last stop we got (7) ___ the bus and walked to the beach. I bought a little wooden fish as a (8) ___ of our day.'
    ],rows:[
      ['(1) Last summer, my family ___ a small island.','visited','Last summer задаёт завершённое прошлое.','visits|visited|visiting'],
      ['(2) There ___ only one bus.','was','One bus — единственное число в прошлом.','were|is|was'],
      ['(3) On Monday we ___ to the harbour.','went','Рассказ о прошлом: go → went.','went|go|going'],
      ['(4) “___ you buy your tickets yesterday?”','Did','Для вопроса в Past simple перед you buy ставим Did.','Were|Did|Had'],
      ['(5) From the top, we ___ see the sea.','could','Could + see выражает возможность в прошлом.','were|did|could'],
      ['(6) There ___ any cars on the road.','weren’t','Any cars требует отрицания и множественного числа.','wasn’t|weren’t|didn’t'],
      ['(7) At the last stop we got ___ the bus.','off','Выйти из автобуса — get off the bus.','off|down|out'],
      ['(8) I bought a wooden fish as a ___.','souvenir','Покупка на память — souvenir.','journey|flight|souvenir']
    ]}
  ]},
  {name:'Reading',title:'The map in the red box',groups:[
    {title:'A postcard from Bea',instruction:'Прочитай рассказ Би. Затем выбери событие для каждого места в хронологии.',passage:[
      'Last Saturday, Dad and I took a coach to Mill Bay. On the way, he told me about a red box in the old station. “When I was twelve, I put a map in it,” he said. “Let’s see if it’s still there!”',
      'When we arrived, we had breakfast at a café. Then we walked to the old station. The front door was locked, but a woman was painting a wall outside. Her name was Nell. Dad showed her an old photo. She recognised the station in the picture and opened a side door for us.',
      'Inside, we found the red box under a bench. There was a postcard in it, but no map. The postcard showed a blue boat. On the back were the words “Ask at the boat shop”. We walked down to the harbour. At the shop, a man took a map out of a drawer. Dad knew it at once because his name was in the corner.',
      'Dad wanted to keep it. Then he had a better idea. He took a photo of the map and gave it back. “Now another family can find it,” he said. That evening, I printed the photo for him.'
    ],rows:[
      ['First','Dad told Bea about the box.','Разговор о коробке состоялся ещё в автобусе.'],
      ['Second','They ate at a café.','После приезда они позавтракали.'],
      ['Third','Nell opened a door.','Увидев старую фотографию, Нелл впустила их.'],
      ['Fourth','They found a postcard.','Открытка лежала в красной коробке.'],
      ['Fifth','A man showed them the map.','Карту достали из ящика в магазине у гавани.'],
      ['Sixth','Bea printed a photo.','Би распечатала фотографию вечером.']
    ],choices:['They found a postcard.','Bea printed a photo.','Nell opened a door.','A man showed them the map.','Dad told Bea about the box.','They ate at a café.']},
    {title:'Find the details',instruction:'Закончи предложения. В каждом пропуске одно слово из рассказа.',rows:[
      ['Bea and Dad travelled to Mill Bay by ___.','coach','Первое предложение: they took a coach.'],
      ['Dad was ___ when he put the map in the box.','twelve|12','Папа говорит: “When I was twelve …”'],
      ['Nell was painting a ___ outside the station.','wall','Нелл красила стену снаружи.'],
      ['The red box was under a ___.','bench','Они нашли коробку под скамейкой.'],
      ['The boat on the postcard was ___.','blue','На открытке была синяя лодка.'],
      ['The man kept the map in a ___.','drawer','В магазине карту достали из ящика.']
    ]},
    {title:'Read between the lines',instruction:'Выбери ответ, который подтверждается рассказом.',rows:[
      ['Why did Nell help them?','She recognised the place in Dad’s photo.','Нелл узнала станцию на фотографии.','She was Bea’s teacher.|She recognised the place in Dad’s photo.|She wanted to sell them a map.'],
      ['How did Dad know it was his map?','He saw his name on it.','В углу карты папа увидел своё имя.','He saw his name on it.|It showed a red box.|Nell told him it was his.'],
      ['Why did Dad give the map back?','He wanted someone else to find it.','Он хотел оставить находку для другой семьи.','He didn’t have a camera.|He wanted someone else to find it.|He didn’t like the map.']
    ]}
  ]}
];
