const levels = {
  easy: { label: "Начальный · 7–8 класс" },
  medium: { label: "Средний · 9–10 класс" },
  advanced: { label: "Продвинутый" }
};

const places = [
  {
    id: 1, title: "Лавочка-шпаргалка", video: "videos/01-bench.mp4", x: 14, y: 40,
    quote: "«Математика — царица наук, а арифметика — царица математики». — Карл Фридрих Гаусс.",
    comment: "Формулы помогают записать большую мысль всего несколькими знаками. Давай проверим, как это работает!",
    tasks: {
      easy: { question: "На лавочке-шпаргалке записана разность квадратов: x² − 9 = (x − 3)(x + ?). Какое число закрыто стикером?", hint: "Используй формулу a² − b² = (a − b)(a + b). Число 9 — это 3².", solution: "x² − 9 = x² − 3² = (x − 3)(x + 3). Под стикером число 3.", answer: 3, tolerance: 0 },
      medium: { question: "От лавочки до корпуса НГУ вектор перемещения равен {24; 18} м. Студент проходит половину пути. Чему равна сумма координат точки остановки x + y?", hint: "Раздели обе координаты вектора пополам, затем сложи их.", solution: "Половина вектора: {24 : 2; 18 : 2} = {12; 9}. Тогда x + y = 12 + 9 = 21.", answer: 21, tolerance: 0 },
      advanced: { question: "Лавочка имеет форму прямоугольника. Периметр равен 7,6 м, одна сторона на 1,2 м длиннее другой. Найди большую сторону.", hint: "Если короткая сторона x, то длинная x + 1,2. Периметр равен удвоенной сумме сторон.", solution: "Пусть короткая сторона x. Тогда 2(x + x + 1,2) = 7,6; 2x + 1,2 = 3,8; 2x = 2,6; x = 1,3. Большая сторона: 1,3 + 1,2 = 2,5 м.", answer: 2.5, tolerance: 0 }
    },
  },
  {
    id: 2, title: "Мозаика НГУ", video: "videos/02-mosaic.mp4", x: 14, y: 65,
    quote: "«Законы природы написаны на языке математики». — Галилео Галилей.",
    comment: "Витраж-мозаика НГУ рассказывает историю науки. А мы посмотрим, как считать узоры из геометрических фигур.",
    tasks: {
      easy: { question: "Три дуги составляют полный круг. Их градусные меры относятся как 3 : 4 : 5. Найди градусную меру каждой дуги.", hint: "В полном круге 360°. Сначала сложи части отношения: 3 + 4 + 5.", solution: "3 + 4 + 5 = 12 частей. 360° : 12 = 30° — одна часть. Дуги: 3·30° = 90°, 4·30° = 120°, 5·30° = 150°.", answerText: ["90", "120", "150"] },
      medium: { question: "Представь фрагмент мозаики из одного центрального и шести окружающих шестиугольников. Их раскрашивают в три цвета так, чтобы соседние фигуры были разного цвета. Сколько раскрасок получится, если перестановки цветов считаются разными?", hint: "Выбери цвет центра. Для шести фигур по кругу остаются два цвета, которые должны чередоваться.", solution: "Для центра есть 3 цвета. Для кольца из шести фигур подходят два чередования двух оставшихся цветов. Итого 3 × 2 = 6 раскрасок.", answer: 6, tolerance: 0 },
      advanced: { question: "Тот же учебный фрагмент мозаики раскрашен в три цвета так, что соседние шестиугольники различаются. Сколько узоров останется, если варианты, отличающиеся только названиями цветов, считать одинаковыми?", hint: "Сначала найди варианты раскраски с названиями цветов, затем объедини узоры, которые переходят друг в друга простой заменой названий.", solution: "Центральный шестиугольник задаёт один цвет, а вокруг него два оставшихся цвета чередуются. Всего 3 × 2 = 6 раскрасок с названиями цветов. Любую из них можно получить из любой другой перестановкой названий трёх цветов, поэтому остаётся 1 узор.", answer: 1, tolerance: 0 }
    }
  },
  {
    id: 3, title: "Новосибирский государственный университет", shortTitle: "НГУ", video: "videos/03-nsu.mp4", x: 40, y: 21,
    quote: "«Математические открытия, большие или малые, никогда не возникают сами собой». — Анри Пуанкаре.",
    comment: "Кампус НГУ соединяет учебные здания и пешеходные маршруты. Посмотрим, как математика помогает сравнивать высоты и расстояния.",
    tasks: {
      easy: { question: "В условии для корпуса задан предел высоты 23 м, а высота одного этажа — 3,5 м. Сколько полных этажей можно построить, не превышая предел?", hint: "Сравни высоту здания при шести и семи этажах с пределом 23 м.", solution: "6 × 3,5 = 21 м, это меньше 23 м. 7 × 3,5 = 24,5 м, это больше 23 м. Значит, можно построить 6 полных этажей.", answer: 6, tolerance: 0 },
      medium: { question: "Маршрут между корпусами: 100 м на север, затем 150 м на восток и ещё 100 м на север. На сколько процентов ломаный путь длиннее прямого отрезка между началом и концом?", hint: "Ломаный путь равен 350 м. Прямой путь — гипотенуза с катетами 200 м и 150 м. Сравни разницу со длиной прямого пути.", solution: "Ломаный путь: 100 + 150 + 100 = 350 м. Прямой путь: √(200² + 150²) = 250 м. Разница 100 м; 100 : 250 × 100% = 40%.", answer: 40, tolerance: 0 },
      advanced: { question: "Среди математиков каждый седьмой — философ, а среди философов каждый девятый — математик. Кого больше: философов или математиков?", hint: "Число людей, которые одновременно математики и философы, можно выразить двумя способами.", solution: "Пусть математиков M, философов F. Тогда M/7 = F/9, откуда F = 9M/7. Так как 9/7 больше 1, философов больше.", answerAlternatives: [["философов", "больше"], ["философов больше"]] }
    }
  },
  {
    id: 4, title: "Институт математики имени Соболева", shortTitle: "Институт Соболева", video: "videos/04-sobolev.mp4", x: 40, y: 59,
    quote: "«Математика, рассматриваемая правильно, обладает не только истиной, но и высшей красотой». — Бертран Рассел.",
    comment: "В Институте математики изучают абстрактные структуры и функции. Здесь мы попробуем применить графы и алгебру.",
    tasks: {
      easy: { question: "В институте пять кабинетов A, B, C, D, E и коридоры A–B, A–C, B–C, B–D, C–E, D–E. Можно ли пройти по каждому коридору ровно один раз и вернуться в начальную точку?", hint: "Для такого маршрута степень каждой вершины графа должна быть чётной.", solution: "Степени кабинетов: A — 2, B — 3, C — 3, D — 2, E — 2. У B и C степени нечётные, поэтому эйлерова цикла нет. Вернуться в начало, пройдя каждый коридор ровно один раз, нельзя.", answerAlternatives: [["нельзя"], ["нет"], ["невозможно"]] },
      medium: { question: "Дана функция y = x² − 6x + 10. Найди x, если y = 1.", hint: "Подставь y = 1 и перенеси 1 в левую часть. Получившийся квадратный трёхчлен можно представить как полный квадрат.", solution: "x² − 6x + 10 = 1; x² − 6x + 9 = 0; (x − 3)² = 0, значит x = 3.", answer: 3, tolerance: 0 },
      advanced: { question: "В кружке 7 учеников, и каждый знаком хотя бы с тремя другими. Обязательно ли найдётся ученик, знакомый не менее чем с четырьмя?", hint: "Сумма степеней вершин графа знакомств всегда чётная.", solution: "Если бы у каждого было ровно по три знакомства, сумма степеней была бы 7 × 3 = 21 — нечётной. Так не бывает, потому что каждое знакомство учитывается у двух учеников. Значит, у кого-то знакомств не менее четырёх.", answerAlternatives: [["да"]] }
    }
  },
  {
    id: 5, title: "Мышь, вяжущая ДНК", video: "videos/05-dna-mouse.mp4", x: 63, y: 30,
    quote: "«Математика сравнивает самые разнообразные явления и обнаруживает тайные аналогии, которые их объединяют». — Жозеф Фурье.",
    comment: "ДНК имеет форму двойной спирали. Её можно описывать с помощью геометрии и теоремы Пифагора.",
    tasks: {
      easy: { question: "Мышь вяжет нить со скоростью 1,3 нм в секунду. Сколько секунд нужно, чтобы связать 260 нм?", hint: "Раздели длину нити на скорость: время = путь : скорость.", solution: "260 : 1,3 = 200 секунд.", answer: 200, tolerance: 0 },
      medium: { question: "За виток спирали мышь проходит 6 нм по окружности и поднимается на 8 нм. Виток занимает 10 секунд. С какой скоростью движется кончик нити вдоль самой нити?", hint: "Считай путь за виток гипотенузой прямоугольного треугольника с катетами 6 и 8.", solution: "Длина нити за виток: √(6² + 8²) = √100 = 10 нм. Скорость: 10 : 10 = 1 нм/с.", answer: 1, tolerance: 0 },
      advanced: { question: "Мышь вяжет со скоростью 1,3 нм/с, но после каждых 20 секунд работы отдыхает 5 секунд. Сколько времени понадобится на 260 нм, если после окончания работы отдыхать не нужно?", hint: "За 20 секунд мышь вяжет 26 нм. Посчитай число рабочих отрезков и перерывы между ними.", solution: "260 : 1,3 = 200 секунд чистой работы, то есть 10 отрезков по 20 секунд. Между ними 9 перерывов по 5 секунд. Всего 200 + 45 = 245 секунд.", answer: 245, tolerance: 0 }
    }
  },
  {
    id: 6, title: "ФыМыШатам", video: "videos/06-fymyshatam.mp4", x: 64, y: 61,
    quote: "«Вдохновение нужно в геометрии не меньше, чем в поэзии». — приписывается Александру Пушкину.",
    comment: "Фымышонок держит книгу и подзорную трубу: сначала наблюдаем, затем проверяем гипотезу и делаем вывод.",
    tasks: {
      easy: { question: "В книге 320 страниц, в среднем по 1800 символов на странице. Фымышонок прочитал 65% книги. Сколько символов он прочитал?", hint: "Сначала найди число символов во всей книге. Затем вычисли 65%: половину и ещё 15%.", solution: "Всего 320 × 1800 = 576 000 символов. 65% = 50% + 15%: 288 000 + 86 400 = 374 400 символов.", answer: 374400, tolerance: 0 },
      medium: { question: "Периметр треугольника Рело равен P = πa. Найди периметр при a = 8 см, используя π = 3,14.", hint: "Вычисли 3,14 × 8.", solution: "P = 3,14 × 8 = 25,12 см.", answer: 25.12, tolerance: 0.01 },
      advanced: { question: "Фымышонок предполагает, что если направить трубу вверх, на 30° к горизонту, расстояние до геометрического горизонта увеличится на 15%. Высота глаз остаётся 1,7 м. На сколько процентов изменится расстояние до горизонта только из-за поворота трубы?", hint: "Поворот трубы не меняет ни высоту наблюдателя, ни радиус Земли.", solution: "Геометрическое расстояние до горизонта определяется высотой наблюдателя и радиусом Земли. Если наблюдатель остаётся на той же высоте, поворот трубы сам по себе это расстояние не меняет: изменение 0%. Гипотеза о 15% неверна.", answer: 0, tolerance: 0 }
    }
  },
  {
    id: 7, title: "Башни «Гуси»", video: "videos/07-geese.mp4", x: 86, y: 24,
    quote: "«Измеряйте измеримое и делайте измеримым то, что пока таковым не является». — приписывается Галилео Галилею.",
    comment: "Башни наклонены, но их устойчивость рассчитана инженерами. Геометрия помогает оценить смещение верхней части здания.",
    tasks: {
      easy: { question: "На двух башнях можно включить по одному из трёх цветов: синего, зелёного или красного. Одинаковый цвет на обеих башнях запрещён. Сколько сочетаний возможно?", hint: "Для первой башни есть три варианта. Для второй — два цвета, отличных от первого.", solution: "3 × 2 = 6 сочетаний.", answer: 6, tolerance: 0 },
      medium: { question: "На фотографии высота башни — 960 пикселей, а вершина смещена относительно основания на 192 пикселя. Найди тангенс угла наклона башни к вертикали.", hint: "Тангенс равен отношению горизонтального смещения к высоте.", solution: "tg α = 192 : 960 = 0,2.", answer: 0.2, tolerance: 0.001 },
      advanced: { question: "Башня высотой 56 м наклонена так, что tg α = 0,2. На сколько метров вершина смещена по горизонтали относительно основания?", hint: "Горизонтальное смещение равно высоте, умноженной на тангенс угла.", solution: "s = 56 × 0,2 = 11,2 м.", answer: 11.2, tolerance: 0.01 }
    }
  },
  {
    id: 8, title: "Лента Мёбиуса", video: "videos/08-mobius.mp4", x: 87, y: 66,
    quote: "«Математика — это искусство давать одному и тому же разное имя». — приписывается Анри Пуанкаре.",
    comment: "Лента Мёбиуса удивительна: у неё одна сторона и один край. Здесь можно не только считать, но и провести настоящий эксперимент.",
    tasks: {
      easy: { question: "Муравей ползёт по одной стороне ленты Мёбиуса. Может ли он попасть на то, что кажется обратной стороной, не пересекая край?", hint: "У ленты Мёбиуса всего одна сторона.", solution: "Да. У ленты одна сторона: если ползти дальше, муравей окажется на области, которая сначала казалась обратной стороной, не пересекая край.", answerIncludes: ["да"], options: [{text: "Да, у ленты одна сторона", value: "да"}, {text: "Нет", value: "нет"}, {text: "Две стороны", value: "две стороны"}] },
      medium: { question: "Сколько замкнутых кривых образует край ленты Мёбиуса?", hint: "Проследи край непрерывно по всей ленте: он соединяется сам с собой только после полного обхода.", solution: "У ленты Мёбиуса один край, который образует одну замкнутую кривую.", answer: "1", tolerance: 0, options: [{text: "1 замкнутая кривая", value: "1"}, {text: "Две стороны", value: "две стороны"}, {text: "4 кривые", value: "4"}] },
      advanced: { question: "Почему конвейерную ленту иногда делают в форме ленты Мёбиуса?", hint: "Подумай, как одна поверхность меняет распределение износа по всей ширине ленты.", solution: "У ленты Мёбиуса одна непрерывная поверхность, поэтому износ распределяется равномернее и лента служит дольше.", answerIncludes: ["равномернее"], options: [{text: "Износ распределяется равномернее, поэтому лента служит дольше", value: "равномернее"}, {text: "Две стороны", value: "две стороны"}, {text: "Она увеличивает скорость конвейера", value: "скорость"}] }
    }
  }
];

const $ = id => document.getElementById(id);
const startScreen = $("startScreen"), mapScreen = $("mapScreen"), mapPoints = $("mapPoints");
const infoModal = $("infoModal"), levelModal = $("levelModal"), placeOverlay = $("placeOverlay");
const placeVideo = $("placeVideo"), videoPlaceholder = $("videoPlaceholder");
let activePlace = null;
let currentLevel = localStorage.getItem("mn-level") || "easy";
if (!levels[currentLevel]) currentLevel = "easy";
const progressMigrationLevel = currentLevel;
let legacyProgressMigrated = false;
function progressStorageKey(level){ return `mn-completed-${level}`; }
function runMetricsKey(level){ return `mn-run-metrics-v2-${level}`; }
const anonymousReportsKey = "mn-anonymous-run-reports-v1";
let runMetricsCache = null;
let analyticsOptIn = false;
let analyticsChoiceMade = false;
let playerName = "";
let playerGreetingShown = false;
function freshRunMetrics(level){
  return {
    sessionId: (crypto.randomUUID ? crypto.randomUUID() : `run-${Date.now()}-${Math.random().toString(36).slice(2,10)}`),
    levelKey: level,
    startedAt: Date.now(),
    attempts: 0,
    correct: 0,
    hints: 0,
    solutions: 0,
    taskTimes: [],
    tasks: {},
    completed: false
  };
}
function taskMetricsFor(metrics, place){
  if(!metrics.tasks || typeof metrics.tasks !== "object") metrics.tasks = {};
  const key = String(place.id);
  if(!metrics.tasks[key]) metrics.tasks[key] = {
    placeId: place.id,
    title: place.title,
    attempts: 0,
    correctAttempts: 0,
    hints: 0,
    solutions: 0,
    solveSeconds: null,
    completed: false
  };
  return metrics.tasks[key];
}
function loadCompletedPlaces(level){
  const saved = localStorage.getItem(progressStorageKey(level));
  if(saved !== null){
    try { const parsed = JSON.parse(saved); return new Set(Array.isArray(parsed) ? parsed : []); }
    catch { return new Set(); }
  }
  // Keep the old unscoped progress on the currently selected level only.
  if(level === progressMigrationLevel && !legacyProgressMigrated){
    legacyProgressMigrated = true;
    try {
      const parsed = JSON.parse(localStorage.getItem("mn-completed") || "[]");
      const legacy = new Set(Array.isArray(parsed) ? parsed : []);
      if(legacy.size) localStorage.setItem(progressStorageKey(level), JSON.stringify([...legacy]));
      return legacy;
    } catch { return new Set(); }
  }
  return new Set();
}
let completedPlaces = loadCompletedPlaces(currentLevel);
function getRunMetrics(level=currentLevel){
  if(runMetricsCache && runMetricsCache.levelKey===level && !runMetricsCache.completed) return runMetricsCache;
  let metrics = null;
  if(analyticsOptIn){
    try { metrics = JSON.parse(localStorage.getItem(runMetricsKey(level)) || "null"); } catch { metrics = null; }
  }
  if(!metrics || metrics.completed || !metrics.startedAt || metrics.levelKey!==level) metrics=freshRunMetrics(level);
  if(!Array.isArray(metrics.taskTimes)) metrics.taskTimes=[];
  if(!metrics.tasks || typeof metrics.tasks!=="object") metrics.tasks={};
  runMetricsCache=metrics;
  saveRunMetrics(metrics,level);
  return metrics;
}
function makeAnonymousReport(metrics){
  return {
    schema: "mn-anonymous-run-v1",
    sessionId: metrics.sessionId,
    levelKey: metrics.levelKey,
    level: levels[metrics.levelKey]?.label || metrics.levelKey,
    completed: Boolean(metrics.completed),
    tasks: places.map(place=>{
      const task=metrics.tasks?.[String(place.id)] || {};
      return {
        placeId: place.id,
        title: place.title,
        attempts: Number(task.attempts)||0,
        correctAttempts: Number(task.correctAttempts)||0,
        hints: Number(task.hints)||0,
        solutions: Number(task.solutions)||0,
        solveSeconds: Number.isFinite(task.solveSeconds) ? task.solveSeconds : null,
        completed: Boolean(task.completed)
      };
    })
  };
}
function saveAnonymousReport(metrics){
  if(!analyticsOptIn) return;
  const report=makeAnonymousReport(metrics);
  let reports=[];
  try { const parsed=JSON.parse(localStorage.getItem(anonymousReportsKey)||"[]"); if(Array.isArray(parsed)) reports=parsed; } catch {}
  const index=reports.findIndex(item=>item?.sessionId===report.sessionId);
  if(index>=0) reports[index]=report; else reports.push(report);
  localStorage.setItem(anonymousReportsKey,JSON.stringify(reports));
}
function saveRunMetrics(metrics, level=currentLevel){
  runMetricsCache=metrics;
  if(analyticsOptIn){
    localStorage.setItem(runMetricsKey(level), JSON.stringify(metrics));
    saveAnonymousReport(metrics);
  }
}
let currentTaskCorrect = false;
let currentTaskStartedAt = null;
let creditsTimer = null;
let typeTimer = null, typeAudio = null, mouseSoundOn = true;
const mouseSprite = $("mouseSprite"), mouseLine = $("mouseLine");
function setMouseMood(mood="talk"){
  if(mouseSprite) mouseSprite.src = `images/mouse-${mood}.png`;
}
function playPixelTick(){
  if(!mouseSoundOn) return;
  try{
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if(!AudioCtx) return;
    if(!typeAudio) typeAudio = new AudioCtx();
    if(typeAudio.state === "suspended") typeAudio.resume();
    const osc = typeAudio.createOscillator(), gain = typeAudio.createGain();
    osc.type = "square"; osc.frequency.value = 1280 + Math.random()*420;
    gain.gain.setValueAtTime(0.012,typeAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001,typeAudio.currentTime+0.018);
    osc.connect(gain); gain.connect(typeAudio.destination);
    osc.start(); osc.stop(typeAudio.currentTime+0.019);
  }catch(e){}
}
function typeMouseMessage(message,mood="talk"){
  if(typeTimer) clearInterval(typeTimer);
  setMouseMood(mood);
  mouseLine.textContent="";
  let i=0;
  typeTimer=setInterval(()=>{
    if(i>=message.length){clearInterval(typeTimer);typeTimer=null;return;}
    mouseLine.textContent+=message[i++];
    mouseLine.scrollTop=mouseLine.scrollHeight;
    if(i%3===0 && message[i-1]!==" ") playPixelTick();
  },22);
}

function showInfo(title, text){ $("infoTitle").textContent=title; $("infoText").textContent=text; infoModal.classList.remove("hidden"); }
function openLevelChooser(){ levelModal.classList.remove("hidden"); }
function selectLevel(level){
  const enteringFromStart=!startScreen.classList.contains("hidden");
  currentLevel=level; completedPlaces=loadCompletedPlaces(level); localStorage.setItem("mn-level",level);
  $("currentLevelLabel").textContent=levels[level].label; levelModal.classList.add("hidden");
  if(enteringFromStart && !analyticsChoiceMade){
    $("analyticsConsentModal").classList.remove("hidden");
  }else if(enteringFromStart){
    runMetricsCache=null; showMap();
  }else{
    runMetricsCache=null; renderMap();
  }
}
function travelerTitle(level=currentLevel){
  if(level==="easy") return "юному путешественнику";
  if(level==="medium") return "путешественнику-знатоку";
  return "мастеру математического маршрута";
}
function nameInDative(value){
  const clean=value.trim().replace(/\s+/g," ").slice(0,32);
  if(!clean)return "";
  const words=clean.split(" ");
  const name=words[0], lower=name.toLocaleLowerCase("ru");
  const exceptions={"лев":"льву","павел":"павлу"};
  let declined=exceptions[lower]||"";
  if(declined&&name[0]===name[0].toLocaleUpperCase("ru")) declined=declined[0].toLocaleUpperCase("ru")+declined.slice(1);
  if(!declined){
    if(lower.endsWith("ия")) declined=name.slice(0,-1)+"и";
    else if(lower.endsWith("а")||lower.endsWith("я")) declined=name.slice(0,-1)+"е";
    else if(lower.endsWith("й")||lower.endsWith("ь")) declined=name.slice(0,-1)+"ю";
    else declined=name+"у";
  }
  return [declined,...words.slice(1)].join(" ");
}
function updateCertificateRecipient(){
  $("certificatePlayerName").textContent=nameInDative(playerName)||travelerTitle();
}
function showPlayerGreeting(){
  if(playerGreetingShown)return;
  playerGreetingShown=true;
  $("playerNameInput").value="";
  $("playerGreetingLine").textContent=`Как тебя зовут, ${travelerTitle()}? Имя можно не указывать.`;
  $("playerGreetingModal").classList.remove("hidden");
  setMouseMood("talk");
}
function finishPlayerGreeting(skip=false){
  playerName=skip?"":$("playerNameInput").value.trim().replace(/\s+/g," ").slice(0,32);
  $("playerGreetingModal").classList.add("hidden");
  typeMouseMessage(playerName?`Приятно познакомиться, ${playerName}! Отправляемся в путь.`:"Хорошо, отправляемся без имени!","happy");
}
function startMapWithAnalytics(allow){
  analyticsOptIn=Boolean(allow);
  analyticsChoiceMade=true;
  runMetricsCache=null;
  $("analyticsConsentModal").classList.add("hidden");
  showMap();
}
function showMap(){
  startScreen.classList.add("hidden"); mapScreen.classList.remove("hidden");
  $("currentLevelLabel").textContent=levels[currentLevel].label; renderMap();
  if(analyticsOptIn) getRunMetrics();
  showPlayerGreeting();
}
function showHome(){
  closePlace(); mapScreen.classList.add("hidden"); startScreen.classList.remove("hidden");
  analyticsOptIn=false; analyticsChoiceMade=false; runMetricsCache=null; playerName=""; playerGreetingShown=false;
}
function renderMap(){
  mapPoints.innerHTML="";
  places.forEach(place=>{
    const button=document.createElement("button");
    const isUnlocked = place.id === 1 || completedPlaces.has(place.id - 1);
    button.type="button"; button.className="map-point"+(completedPlaces.has(place.id)?" completed":"")+(!isUnlocked?" locked":"");
    button.disabled = !isUnlocked;
    button.style.left=place.x+"%"; button.style.top=place.y+"%";
    button.setAttribute("aria-label",isUnlocked?`${place.id}. ${place.title}. Открыть видео и задание.`:`${place.id}. ${place.title}. Остановку откроет правильный ответ на предыдущую задачу.`);
    const pin=document.createElement("span"); pin.className="pin-number"; pin.textContent=place.id;
    const label=document.createElement("span"); label.className="pin-label"; label.textContent=place.shortTitle||place.title;
    button.append(pin,label);
    if(!isUnlocked){const lock=document.createElement("span");lock.className="pin-lock";lock.textContent="🔒";lock.setAttribute("aria-hidden","true");button.append(lock);}
    button.addEventListener("click",()=>openPlace(place)); mapPoints.appendChild(button);
  });
  $("progressCount").textContent=`${completedPlaces.size} / ${places.length}`;
}
function openPlace(place){
  getRunMetrics();
  activePlace=place; currentTaskCorrect=false;
  $("placeNumber").textContent=`ОСТАНОВКА ${place.id} ИЗ ${places.length}`;
  $("placeTitle").textContent=place.title;
  $("videoStep").classList.remove("hidden"); $("taskStep").classList.add("hidden");
  placeVideo.pause(); placeVideo.removeAttribute("src"); placeVideo.load();
  videoPlaceholder.classList.add("hidden"); placeVideo.src=place.video; placeVideo.load();
  placeVideo.onerror=()=>videoPlaceholder.classList.remove("hidden");
  placeOverlay.classList.remove("hidden");
  typeMouseMessage(`${place.quote} Сначала посмотрим видео, а потом разберём задачу.`,"talk");
}
function closePlace(){ placeVideo.pause(); placeOverlay.classList.add("hidden"); activePlace=null; if(typeTimer){clearInterval(typeTimer);typeTimer=null;} }
function startTask(){
  if(!activePlace)return;
  currentTaskStartedAt=Date.now();
  taskMetricsFor(getRunMetrics(),activePlace);
  placeVideo.pause(); $("videoStep").classList.add("hidden"); $("taskStep").classList.remove("hidden");
  const task=activePlace.tasks[currentLevel];
  $("taskLevelName").textContent=levels[currentLevel].label;
  $("taskCounter").textContent=`ЗАДАНИЕ ${activePlace.id} / 8`;
  $("taskQuestion").textContent=task.question;
  $("hintText").textContent=task.hint; $("solutionText").textContent=task.solution;
  $("hintBox").classList.add("hidden"); $("solutionBox").classList.add("hidden");
  $("feedbackBox").className="feedback hidden"; $("answerInput").value="";
  const answerChoices=$("answerChoices"), answerRow=$("answerRow");
  answerChoices.innerHTML="";
  if(task.options){
    answerRow.classList.add("hidden");
    answerChoices.classList.remove("hidden");
    task.options.forEach(option=>{
      const choice=document.createElement("button");
      choice.type="button"; choice.className="answer-choice"; choice.textContent=option.text;
      choice.dataset.value=option.value;
      choice.addEventListener("click",()=>{$("answerInput").value=choice.dataset.value;checkCurrentAnswer();});
      answerChoices.appendChild(choice);
    });
  }else{
    answerChoices.classList.add("hidden");
    answerRow.classList.remove("hidden");
  }
  $("finishPlaceButton").classList.add("hidden"); currentTaskCorrect=false;
  setupCanvas();
  const mouseText = `${activePlace.comment} А теперь попробуй решить задачу!`;
  typeMouseMessage(mouseText,"talk");
}
function normalizeText(value){
  return value.toLowerCase().replaceAll("ё","е")
    .replace(/[«»“”\"'`]/g," ")
    .replace(/[.,;:!?()[\]{}]/g," ")
    .replace(/[—–-]/g," ")
    .replace(/\s+/g," ").trim();
}
function checkAnswer(task,value){
  if(task.answer!==undefined){
    const cleaned=value.toLowerCase().replace(/\s/g,"").replace(/,/g,".")
      .replace(/[мсмнквтчдж°]/g,"").replace(/·10\^?/g,"e").replace(/×10\^?/g,"e");
    const match=cleaned.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/);
    const num=match?Number(match[0]):NaN;
    return Number.isFinite(num)&&Math.abs(num-task.answer)<=task.tolerance;
  }
  const clean=normalizeText(value);
  // Гибкая проверка смысловых признаков для открытых словесных ответов.
  // В каждой группе достаточно одного совпавшего корня/словосочетания,
  // но признаки из всех групп должны присутствовать одновременно.
  if(task.semanticGroups){
    const words = clean.split(" ").filter(Boolean);
    const phraseMatches = phrase => normalizeText(phrase).split(" ").filter(Boolean)
      .every(stem => words.some(word => word.startsWith(stem)));
    return task.semanticGroups.every(group => group.some(phraseMatches));
  }
  // Совместимость с остальными заданиями, где заданы точные варианты.
  if(task.answerAlternatives){
    return task.answerAlternatives.some(alternative=>
      alternative.every(phrase=>clean.includes(normalizeText(phrase)))
    );
  }
  if(task.answerText){return task.answerText.every(token=>clean.includes(normalizeText(token)));}
  if(task.answerIncludes){return task.answerIncludes.some(token=>clean.includes(normalizeText(token)));}
  return false;
}
function checkCurrentAnswer(){
  if(!activePlace)return;
  currentTaskCorrect=false; $("finishPlaceButton").classList.add("hidden");
  const task=activePlace.tasks[currentLevel], value=$("answerInput").value.trim();
  const box=$("feedbackBox"); box.classList.remove("hidden","good","try");
  if(!value){box.classList.add("try");box.textContent="Введи ответ в поле — и я его проверю."; typeMouseMessage("Впиши ответ в поле, и я проверю его!","talk"); return;}
  const metrics=getRunMetrics();
  metrics.attempts++;
  const answerIsCorrect=checkAnswer(task,value);
  const taskMetrics=taskMetricsFor(metrics,activePlace);
  taskMetrics.attempts++;
  if(answerIsCorrect) metrics.correct++;
  if(answerIsCorrect) taskMetrics.correctAttempts++;
  saveRunMetrics(metrics);
  if(answerIsCorrect){
    box.classList.add("good");box.textContent="✓ Верно! Ты ответил правильно. Теперь можно засчитать остановку."; typeMouseMessage("Правильно! Отличная работа. Ещё одна математическая загадка разгадана!","happy");
    currentTaskCorrect=true; $("finishPlaceButton").classList.remove("hidden");
  }else{
    box.classList.add("try");box.textContent="Пока не совпало. Попробуй ещё раз или попроси меня показать решение."; typeMouseMessage("Почти! Проверь вычисления. Если нужно, я дам подсказку.","think");
  }
}
function showSolution(){
  $("solutionBox").classList.remove("hidden");
  if(activePlace){
    const metrics=getRunMetrics(),taskMetrics=taskMetricsFor(metrics,activePlace);
    metrics.solutions=(metrics.solutions||0)+1;
    taskMetrics.solutions=(taskMetrics.solutions||0)+1;
    saveRunMetrics(metrics);
  }
  const isMultipleChoice=Boolean(activePlace?.tasks[currentLevel]?.options);
  typeMouseMessage(isMultipleChoice?"Вот решение. Теперь выбери правильный вариант ответа, чтобы засчитать остановку!":"Вот полное решение. Внимательно посмотри на ход рассуждений, а затем впиши итоговый ответ в поле — только так мы сможем засчитать остановку!","think");
  const box=$("feedbackBox");box.className="feedback try";box.textContent=isMultipleChoice?"Решение показано. Выбери правильный вариант, чтобы пройти остановку.":"Решение показано, но для прохождения всё равно нужно самостоятельно вписать правильный итоговый ответ.";
  $("finishPlaceButton").classList.add("hidden");
}
function finishPlace(){
  if(!activePlace||!currentTaskCorrect)return;
  const metrics=getRunMetrics();
  const taskMetrics=taskMetricsFor(metrics,activePlace);
  if(currentTaskStartedAt){
    const seconds=Math.round((Date.now()-currentTaskStartedAt)/1000);
    metrics.taskTimes.push(seconds);
    taskMetrics.solveSeconds=seconds;
  }
  taskMetrics.completed=true;
  saveRunMetrics(metrics);
  currentTaskStartedAt=null;
  completedPlaces.add(activePlace.id);localStorage.setItem(progressStorageKey(currentLevel),JSON.stringify([...completedPlaces]));renderMap();
  const allDone=completedPlaces.size===places.length;
  closePlace();
  if(allDone) showCertificate(); else showToast("Остановка пройдена! Возвращайся на карту за следующей звёздочкой.");
}
let toastTimer;
function showToast(message){const toast=$("toast");toast.textContent=message;toast.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.add("hidden"),3200);}
function showCertificate(){
  const overlay=$("completionOverlay"), chest=$("voxelChest"), certificate=$("certificateCard"), credits=$("creditsCard");
  if(creditsTimer) clearTimeout(creditsTimer);
  const metrics=getRunMetrics();
  metrics.completed=true;
  saveRunMetrics(metrics);
  $("certificateLevel").textContent=levels[currentLevel].label;
  updateCertificateRecipient();
  const elapsedMinutes=Math.max(1,Math.round((Date.now()-metrics.startedAt)/60000));
  const accuracy=metrics.attempts?Math.round(metrics.correct/metrics.attempts*100):0;
  const averageTaskSeconds=metrics.taskTimes.length?Math.round(metrics.taskTimes.reduce((sum,value)=>sum+value,0)/metrics.taskTimes.length):0;
  $("certificateStats").textContent=`Весь маршрут: ${elapsedMinutes} мин · задача в среднем: ${averageTaskSeconds} сек · правильных попыток: ${accuracy}% · подсказок: ${metrics.hints}`;
  credits.classList.add("hidden"); certificate.classList.add("hidden"); chest.classList.remove("open","hidden");
  overlay.classList.remove("hidden");
  window.setTimeout(()=>chest.classList.add("open"),450);
  window.setTimeout(()=>certificate.classList.remove("hidden"),1050);
  creditsTimer=null;
}
function showCredits(){
  $("certificateCard").classList.add("hidden"); $("voxelChest").classList.add("hidden"); $("creditsCard").classList.remove("hidden");
  $("completionOverlay").querySelector(".completion-kicker").classList.add("hidden");
}
function hideCompletion(){
  if(creditsTimer) clearTimeout(creditsTimer);
  $("completionOverlay").classList.add("hidden"); $("voxelChest").classList.remove("hidden","open");
  $("certificateCard").classList.add("hidden"); $("creditsCard").classList.add("hidden");
  $("completionOverlay").querySelector(".completion-kicker").classList.remove("hidden");
}

// Простая интерактивная доска: мышь, палец, отмена и очистка.
const canvas=$("workCanvas"), ctx=canvas.getContext("2d");let drawing=false,lastPoint=null,undoStack=[];
function saveCanvasState(){try{undoStack.push(canvas.toDataURL());if(undoStack.length>20)undoStack.shift();}catch(e){}}
function resizeCanvas(preserve=true){
  if(!canvas.clientWidth)return;
  let snapshot=null;if(preserve&&canvas.width&&canvas.height){try{snapshot=canvas.toDataURL();}catch(e){}}
  const ratio=window.devicePixelRatio||1,w=canvas.clientWidth,h=canvas.clientHeight;
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#202033";
  if(snapshot){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,w,h);img.src=snapshot;}
}
function setupCanvas(){undoStack=[];resizeCanvas(false);}
function pointerPosition(event){const rect=canvas.getBoundingClientRect();return{x:event.clientX-rect.left,y:event.clientY-rect.top};}
canvas.addEventListener("pointerdown",event=>{event.preventDefault();drawing=true;canvas.setPointerCapture(event.pointerId);saveCanvasState();lastPoint=pointerPosition(event);ctx.beginPath();ctx.moveTo(lastPoint.x,lastPoint.y);ctx.lineWidth=Number($("penSize").value);});
canvas.addEventListener("pointermove",event=>{if(!drawing)return;event.preventDefault();const p=pointerPosition(event);ctx.lineTo(p.x,p.y);ctx.stroke();lastPoint=p;});
function stopDrawing(){drawing=false;lastPoint=null;}
canvas.addEventListener("pointerup",stopDrawing);canvas.addEventListener("pointercancel",stopDrawing);canvas.addEventListener("lostpointercapture",stopDrawing);
$("boardPanel").addEventListener("toggle",()=>{if($("boardPanel").open)requestAnimationFrame(()=>resizeCanvas(true));});
function restoreCanvas(data){const img=new Image();img.onload=()=>{ctx.clearRect(0,0,canvas.clientWidth,canvas.clientHeight);ctx.drawImage(img,0,0,canvas.clientWidth,canvas.clientHeight);};img.src=data;}
$("undoButton").addEventListener("click",()=>{const last=undoStack.pop();if(last)restoreCanvas(last);});
$("clearButton").addEventListener("click",()=>{saveCanvasState();ctx.clearRect(0,0,canvas.clientWidth,canvas.clientHeight);});
window.addEventListener("resize",()=>{if(!$("taskStep").classList.contains("hidden"))resizeCanvas(true);});

$("startButton").addEventListener("click",openLevelChooser);
$("aboutButton").addEventListener("click",()=>showInfo("О проекте","«Математический Новосибирск» — виртуальная экскурсия-квест по математическим достопримечательностям Новосибирского Академгородка. Во время путешествия ты сможешь посмотреть авторские видео, познакомиться с объектами и решить математические задачи трёх уровней сложности."));
$("rulesButton").addEventListener("click",()=>{
  $("infoTitle").textContent="Правила игры";
  $("infoText").innerHTML='<ol class="rules-list"><li>Выбери уровень сложности: начальный, средний или продвинутый.</li><li>Начни с остановки 1. После правильного ответа откроется следующая точка маршрута.</li><li>На каждой остановке посмотри видео и реши задание. Для записей можно открыть черновик.</li><li>При необходимости попроси мышку дать подсказку или показать решение.</li><li>Пройди все восемь остановок и получи сертификат!</li></ol>';
  infoModal.classList.remove("hidden");
});
$("closeInfoModal").addEventListener("click",()=>infoModal.classList.add("hidden"));infoModal.addEventListener("click",e=>{if(e.target===infoModal)infoModal.classList.add("hidden");});
$("closeLevelModal").addEventListener("click",()=>levelModal.classList.add("hidden"));
levelModal.querySelectorAll("[data-level]").forEach(button=>{
  button.type="button";
  button.addEventListener("click",event=>{
    event.preventDefault(); event.stopPropagation();
    const chosen=button.dataset.level;
    if(chosen && levels[chosen]) selectLevel(chosen);
  });
});
$("mouseSoundButton").addEventListener("click",()=>{
  mouseSoundOn=!mouseSoundOn;
  $("mouseSoundButton").textContent=mouseSoundOn?"♪ Звук: вкл.":"♪ Звук: выкл.";
  $("mouseSoundButton").setAttribute("aria-pressed",String(mouseSoundOn));
});
$("acceptAnalyticsButton").addEventListener("click",()=>startMapWithAnalytics(true));
$("declineAnalyticsButton").addEventListener("click",()=>startMapWithAnalytics(false));
$("savePlayerNameButton").addEventListener("click",()=>finishPlayerGreeting(false));
$("skipPlayerNameButton").addEventListener("click",()=>finishPlayerGreeting(true));
$("playerNameInput").addEventListener("keydown",event=>{if(event.key==="Enter")finishPlayerGreeting(false);});
$("settingsButton").addEventListener("click",openLevelChooser);
$("homeButton").addEventListener("click",showHome);
$("closePlace").addEventListener("click",closePlace);placeOverlay.addEventListener("click",e=>{if(e.target===placeOverlay)closePlace();});
$("toTaskButton").addEventListener("click",startTask);$("backToVideoButton").addEventListener("click",()=>{placeVideo.pause();$("taskStep").classList.add("hidden");$("videoStep").classList.remove("hidden");});
$("hintButton").addEventListener("click",()=>{
  $("hintBox").classList.toggle("hidden");
  if(!$("hintBox").classList.contains("hidden")){
    const metrics=getRunMetrics();metrics.hints++;
    const taskMetrics=activePlace?taskMetricsFor(metrics,activePlace):null;
    if(taskMetrics) taskMetrics.hints++;
    saveRunMetrics(metrics);
    typeMouseMessage($("hintText").textContent,"think");
  }
});$("solutionButton").addEventListener("click",showSolution);$("checkButton").addEventListener("click",checkCurrentAnswer);$("answerInput").addEventListener("input",()=>{currentTaskCorrect=false;$("finishPlaceButton").classList.add("hidden");});$("answerInput").addEventListener("keydown",e=>{if(e.key==="Enter")checkCurrentAnswer();});$("finishPlaceButton").addEventListener("click",finishPlace);
$("showCreditsButton").addEventListener("click",showCredits);
$("returnToMapButton").addEventListener("click",()=>{hideCompletion();mapScreen.classList.remove("hidden");renderMap();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){infoModal.classList.add("hidden");levelModal.classList.add("hidden");if(!placeOverlay.classList.contains("hidden"))closePlace();}});

renderMap();
