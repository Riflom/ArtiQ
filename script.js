// Базы данных упражнений (РАСШИРЕННЫЕ)
const db = {
    tongue_twisters: [
        "Шесть мышат в шалаше шуршат.",
        "Карл у Клары украл кораллы, а Клара у Карла украла кларнет.",
        "На дворе трава, на траве дрова.",
        "В недрах тундры выдры в гетрах тырят вёдра.",
        "Бомбардир бомбардировал Бранденбург.",
        "Жужжит жужелица, жужжит, да не кружится.",
        "Сшит колпак не по-колпаковски, надо колпак переколпаковать.",
        "Корабли лавировали, лавировали, да не вылавировали.",
        "Цапля чахла, цапля сохла, цапля сдохла.",
        "Протокол про протокол протоколировали.",
        "Тридцать три корабля лавировали, лавировали, да не вылавировали.",
        "Все бобры для своих бобрят добры.",
        "Белые бараны били в барабаны.",
        "Бык тупогуб, тупогубенький бычок.",
        "Волховал волхв в хлеву с волхвами.",
        "Говорил командир про полковника, а полковник про командира.",
        "Два дровосека, два дровокола, два дроворуба говорили про Ларьку, про Варьку, про Ларину жену.",
        "Ехал Грека через реку, видит Грека — в реке рак.",
        "Забыл Панкрат Кондрата, Кондрат Панкрата.",
        "Идёт с козой косой козёл.",
        "Клара крала кораллы у Карла.",
        "Любовь — лодка в море света.",
        "Мамаша Ромаше дала сыворотку из-под простокваши.",
        "На меду медовик, а мне не до медовика.",
        "Около кола колокола, около ворот коловорот.",
        "Перепёлка перепелят прятала от ребят.",
        "Рыла свинья белорыла, тупорыла.",
        "Сиреневенькая зубовыковыривательница.",
        "Ткёт ткач ткани на платки Тане.",
        "У Кондрата куртка коротковата.",
        "Флюорограф флюорографировал флюорографиста.",
        "Хохлатые хохотушки хохотом хохотали.",
        "Четыре чёрненьких чумазеньких чертёнка чертили чёрными чернилами чертёж.",
        "Шла Саша по шоссе и сосала сушку.",
        "Щипцы да клещи — вот наши вещи."
    ],
    breathing: [
        "Вдох (4 сек) → Выдох 'Фффф' (8 сек)",
        "Вдох → Задержка (4 сек) → Выдох 'Сссс'",
        "Глубокий вдох → Медленный выдох до 10",
        "Вдох → Выдох 'Ммммм' (вибрация губ)",
        "Вдох ... Выдох порциями: 'Ха! Ха! Ха!'",
        "Вдох носом (4 сек) → Выдох ртом (6 сек) → Пауза (2 сек)",
        "Короткий вдох → Длинный выдох со звуком 'Шшшш'",
        "Вдох → Задержка (6 сек) → Плавный выдох",
        "Диафрагмальное дыхание: рука на животе, чувствуем движение",
        "Вдох → Выдох 'Зззз' (вибрация в груди)",
        "Вдох (5 сек) → Выдох (10 сек) → Отдых (3 сек)",
        "Серия коротких вдохов → Один длинный выдох",
        "Вдох → Выдох 'Вввв' (губы вибрируют)",
        "Глубокий вдох → Выдох с открытым ртом 'Аааа'",
        "Вдох → Задержка → Выдох 'Лллл' (язык у нёба)",
        "Дыхание 'Квадрат': вдох 4 → задержка 4 → выдох 4 → пауза 4",
        "Вдох → Выдох 'Рррр' (рычание)",
        "Поверхностное дыхание → Глубокое дыхание (смена ритма)",
        "Вдох → Выдох 'Нннн' (через нос)",
        "Вдох (6 сек) → Выдох (12 сек) → Расслабление"
    ],
    sounds: [
        "Р: Тра-тра-тра, дро-дро-дро, гра-гра-гра",
        "Л: Ла-ла-ла, ло-ло-ло, лу-лу-лу, ал-ал-ал",
        "Ш: Ша-шо-шу, шу-шо-ша, шастер, шустер",
        "Щ: Ща-що-щу, щу-що-ща, щетка, ящик",
        "Ц: Ца-цо-цу, ци-це-ця, цветок, огурец",
        "Ч: Ча-чо-чу, чу-чо-ча, чайник, чучело",
        "З-С: Засада, заноза, зеркало, голос, роса",
        "Р-Л: Рак-лак, рот-лот, рысь-лысь",
        "Ж-Ш: Жар-шар, жарко-марко, жутко-шутка",
        "Б-П: Бочка-почка, бал-пал, бык-пик",
        "Д-Т: Дом-том, дар-тар, дым-тым",
        "Г-К: Гол-кол, гарь-карь, гора-кора",
        "В-Ф: Вода-фата, вол-фол, вир-фир",
        "М-Н: Мак-нак, мыл-ныл, мор-нор",
        "Р твёрдый: Ра-ро-ру, ры-рэ-ря",
        "Р мягкий: Ри-ре-рё, рю-ря-рЁ",
        "Л твёрдый: Ла-ло-лу, лы-лэ-ля",
        "Л мягкий: Ли-ле-лё, лю-ля-лЁ",
        "Свистящие: С-З-Ц: сам-зам-цам, сок-зок-цоК",
        "Шипящие: Ш-Ж-Щ-Ч: ша-жа-ща-ча",
        "Группы: СТ-ЗД: стена-звон, стон-звон",
        "Группы: КТ-ГД: кто-где, кот-год",
        "Группы: ПТ-БД: кто-был, там-был",
        "Группы: ФТ-ВД: свет-вёл, флот-вёл",
        "Сочетания: ВСТ-ЗД: встал-здал, встать-здаться"
    ],
    emotions: [
        "«Завтра экзамен» (с тревогой)",
        "«Я получил пять» (с радостью)",
        "«Где ключи?» (с раздражением)",
        "«Добро пожаловать» (с теплотой)",
        "«Это невозможно исправить» (с отчаянием)",
        "«Тишина в зале» (как строгий учитель)",
        "«Какой прекрасный день» (как диктор новостей)",
        "«Я так скучал» (с нежностью)",
        "«Никогда больше!» (с гневом)",
        "«Поздравляю!» (с искренней радостью)",
        "«Мне нужно подумать» (с задумчивостью)",
        "«Это было невероятно» (с восторгом)",
        "«Я устал» (с утомлением)",
        "«Ты мой лучший друг» (с благодарностью)",
        "«Осторожно!» (с предупреждением)",
        "«Я горжусь тобой» (с гордостью)",
        "«Всё будет хорошо» (с уверенностью)",
        "«Я не понимаю» (с растерянностью)",
        "«Это потрясающе» (с удивлением)",
        "«Мне жаль» (с сожалением)",
        "«Я верю в тебя» (с поддержкой)",
        "«Хватит!» (с решимостью)",
        "«Как я рад тебя видеть» (с энтузиазмом)",
        "«Это серьёзно» (с важностью)",
        "«Расскажи мне ещё» (с интересом)",
        "«Я обязательно приду» (с обещанием)",
        "«Не волнуйся» (с успокоением)",
        "«Это мой последний шанс» (с надеждой)",
        "«Я всё помню» (с ностальгией)",
        "«Ты справишься» (с ободрением)"
    ]
};

// Подсказки для режимов
const hints = {
    tongue_twisters: "Чётко проговаривайте каждое окончание. Распознавание речи доступно!",
    breathing: "Дышите диафрагмой, следите за временем. Распознавание отключено.",
    sounds: "Преувеличивайте артикуляцию звуков. Распознавание отключено.",
    emotions: "Меняйте интонацию и тембр голоса. Распознавание отключено."
};

// Переменные состояния
let currentMode = 'tongue_twisters';
let isRecording = false;
let mediaRecorder;
let audioChunks = [];
let recognition;
let isListening = false;

// Навигация между секциями
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    document.getElementById(sectionId === 'trainer' ? 'nav-trainer' : 'nav-about').classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Смена режима тренировки
function changeMode() {
    const select = document.getElementById('mode-select');
    currentMode = select.value;
    document.getElementById('mode-hint').textContent = hints[currentMode];
    document.getElementById('exercise-text').textContent = 
        "Выбрано: " + select.options[select.selectedIndex].text;
    document.getElementById('result-box').classList.add('hidden');
}

// Генерация случайного упражнения
function generateExercise() {
    const list = db[currentMode];
    const text = list[Math.floor(Math.random() * list.length)];
    
    const display = document.getElementById('exercise-text');
    display.style.opacity = 0;
    
    setTimeout(() => {
        display.textContent = text;
        display.style.opacity = 1;
    }, 200);
    
    document.getElementById('result-box').classList.add('hidden');
}

// Запись голоса
async function toggleRecording() {
    const btn = document.getElementById('record-btn');
    const statusBadge = document.getElementById('status-badge');
    const resultBox = document.getElementById('result-box');
    
    if (!isRecording) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];
            
            mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                const audio = new Audio(audioUrl);
                audio.play();
                alert("Запись воспроизводится. Прослушайте себя!");
            };
            
            mediaRecorder.start();
            isRecording = true;
            
            btn.textContent = "Стоп";
            btn.classList.replace('btn-record', 'btn-secondary');
            statusBadge.textContent = "Запись...";
            statusBadge.className = "status recording";
            resultBox.classList.remove('hidden');
            
        } catch (err) {
            alert("Ошибка: не удалось получить доступ к микрофону. Проверьте разрешения в браузере.");
        }
    } else {
        mediaRecorder.stop();
        isRecording = false;
        
        btn.textContent = "Записать";
        btn.classList.replace('btn-secondary', 'btn-record');
        statusBadge.textContent = "Запись завершена";
        statusBadge.className = "status success";
    }
}

// Распознавание речи (ТОЛЬКО ДЛЯ СКОРОГОВОРОК)
function startRecognition() {
    // Проверка режима - распознавание только для скороговорок
    if (currentMode !== 'tongue_twisters') {
        alert("Распознавание речи доступно только в режиме «Скороговорки».\n\nВ других режимах используйте запись голоса для самопроверки.");
        return;
    }
    
    const statusBadge = document.getElementById('status-badge');
    const resultBox = document.getElementById('result-box');
    const recognizedText = document.getElementById('recognized-text');
    const originalText = document.getElementById('original-text');
    const feedbackMsg = document.getElementById('feedback-msg');
    
    // Проверка поддержки API
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("Ваш браузер не поддерживает распознавание речи. Пожалуйста, используйте Google Chrome или Microsoft Edge.");
        return;
    }
    
    // Если уже слушает — останавливаем
    if (isListening && recognition) {
        recognition.stop();
        isListening = false;
        statusBadge.textContent = "Остановлено";
        statusBadge.className = "status";
        return;
    }
    
    try {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        // Настройки распознавания
        recognition.lang = 'ru-RU';
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 3;
        
        isListening = true;
        resultBox.classList.remove('hidden');
        statusBadge.textContent = "🎤 Говорите сейчас...";
        statusBadge.className = "status recording";
        recognizedText.textContent = "Ожидание речи...";
        originalText.textContent = document.getElementById('exercise-text').textContent;
        feedbackMsg.textContent = "";
        
        // Обработка результатов
        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }
            
            if (finalTranscript) {
                recognizedText.textContent = finalTranscript;
                analyzeSpeech(finalTranscript);
            } else if (interimTranscript) {
                recognizedText.textContent = interimTranscript + " ...";
            }
        };
        
        // Обработка ошибок
        recognition.onerror = (event) => {
            console.error("Ошибка распознавания:", event.error);
            
            switch(event.error) {
                case 'no-speech':
                    statusBadge.textContent = "⚠️ Речь не обнаружена";
                    recognizedText.textContent = "Попробуйте говорить громче";
                    feedbackMsg.textContent = "Убедитесь, что микрофон работает и вы говорите чётко";
                    break;
                case 'audio-capture':
                    statusBadge.textContent = "⚠️ Ошибка микрофона";
                    recognizedText.textContent = "Проверьте подключение микрофона";
                    feedbackMsg.textContent = "Убедитесь, что микрофон подключён и разрешён в браузере";
                    break;
                case 'not-allowed':
                    statusBadge.textContent = "⚠️ Доступ запрещён";
                    recognizedText.textContent = "Разрешите доступ к микрофону";
                    feedbackMsg.textContent = "Нажмите на иконку замка в адресной строке и разрешите доступ";
                    break;
                case 'network':
                    statusBadge.textContent = "⚠️ Ошибка сети";
                    recognizedText.textContent = "Проверьте подключение к интернету";
                    feedbackMsg.textContent = "Распознавание требует подключения к интернету";
                    break;
                default:
                    statusBadge.textContent = "⚠️ Ошибка";
                    recognizedText.textContent = "Не удалось распознать речь";
                    feedbackMsg.textContent = "Попробуйте ещё раз или проверьте настройки браузера";
            }
            
            isListening = false;
            statusBadge.className = "status";
        };
        
        // Окончание распознавания
        recognition.onend = () => {
            isListening = false;
            if (statusBadge.textContent.includes("Говорите")) {
                statusBadge.textContent = "Готово";
                statusBadge.className = "status success";
                
                if (recognizedText.textContent === "Ожидание речи..." || recognizedText.textContent === "") {
                    feedbackMsg.textContent = "Ничего не распознано. Попробуйте говорить громче и чётче";
                }
            }
        };
        
        recognition.onstart = () => {
            console.log("Распознавание началось");
        };
        
        recognition.start();
        
    } catch (error) {
        console.error("Ошибка при запуске распознавания:", error);
        statusBadge.textContent = "⚠️ Ошибка запуска";
        recognizedText.textContent = "Не удалось запустить распознавание";
        feedbackMsg.textContent = "Попробуйте обновить страницу и проверить разрешения браузера";
        isListening = false;
    }
}

// Анализ качества речи (только для скороговорок)
function analyzeSpeech(transcript) {
    const original = document.getElementById('exercise-text').textContent;
    const feedbackMsg = document.getElementById('feedback-msg');
    const statusBadge = document.getElementById('status-badge');
    
    // Очистка текста от пунктуации и приведение к нижнему регистру
    const cleanOriginal = original.toLowerCase().replace(/[.,!?;:"'()]/g, '').trim();
    const cleanTranscript = transcript.toLowerCase().replace(/[.,!?;:"'()]/g, '').trim();
    
    // Разбиваем на слова
    const originalWords = cleanOriginal.split(/\s+/).filter(word => word.length > 0);
    const transcriptWords = cleanTranscript.split(/\s+/).filter(word => word.length > 0);
    
    // Метод 1: Проверка точной последовательности (порядок слов)
    let sequenceMatches = 0;
    const minLength = Math.min(originalWords.length, transcriptWords.length);
    
    for (let i = 0; i < minLength; i++) {
        if (originalWords[i] === transcriptWords[i]) {
            sequenceMatches++;
        }
    }
    
    // Метод 2: Проверка наличия всех слов (независимо от порядка)
    let tempTranscript = [...transcriptWords];
    let wordMatches = 0;
    
    originalWords.forEach(word => {
        const index = tempTranscript.indexOf(word);
        if (index !== -1) {
            wordMatches++;
            tempTranscript.splice(index, 1);
        }
    });
    
    // Расчёт точности с округлением до целых чисел
    const sequenceAccuracy = Math.round((sequenceMatches / originalWords.length) * 100);
    const wordAccuracy = Math.round((wordMatches / originalWords.length) * 100);
    const accuracy = Math.round((sequenceAccuracy * 0.7) + (wordAccuracy * 0.3));
    
    statusBadge.textContent = "✓ Распознано";
    statusBadge.className = "status success";
    
    // Показываем результат с округлёнными процентами
    if (accuracy >= 90 && sequenceAccuracy >= 90) {
        feedbackMsg.textContent = `✓ Отлично! Точность: ${accuracy}%. Вы говорите очень чётко!`;
        feedbackMsg.style.color = "var(--burgundy)";
    } else if (accuracy >= 70 && sequenceAccuracy >= 70) {
        feedbackMsg.textContent = `Хорошо! Точность: ${accuracy}%. Почти идеально!`;
        feedbackMsg.style.color = "#b8860b";
    } else if (sequenceAccuracy < 50) {
        feedbackMsg.textContent = `Слова распознаны (${wordAccuracy}%), но порядок нарушен (${sequenceAccuracy}%). Читайте по порядку!`;
        feedbackMsg.style.color = "#8b0000";
    } else if (accuracy >= 50) {
        feedbackMsg.textContent = `Точность: ${accuracy}%. Попробуйте говорить чуть медленнее и чётче.`;
        feedbackMsg.style.color = "#b8860b";
    } else {
        feedbackMsg.textContent = `Точность: ${accuracy}%. Говорите громче, медленнее и чётче произносите слова.`;
        feedbackMsg.style.color = "#8b0000";
    }
    
    // Логирование для отладки с округлёнными значениями
    console.log('Original words:', originalWords);
    console.log('Transcript words:', transcriptWords);
    console.log('Sequence matches:', sequenceMatches, 'Word matches:', wordMatches);
    console.log('Sequence accuracy:', sequenceAccuracy + '%', 'Word accuracy:', wordAccuracy + '%', 'Total accuracy:', accuracy + '%');
}

// Инициализация при загрузке
changeMode();