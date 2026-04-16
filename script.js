/* ============================================
   DATA: Lesson topics for constructor
   ============================================ */
const constructorTopics = {
    junior: [
        { value: 'growth', label: 'Как растёт растение' },
        { value: 'parts', label: 'Части растения' },
        { value: 'needs', label: 'Что нужно растениям для жизни' }
    ],
    middle: [
        { value: 'photosynthesis', label: 'Фотосинтез и дыхание растений' },
        { value: 'cycle', label: 'Круговорот веществ в экосистеме' },
        { value: 'soil', label: 'Почва и питательные вещества' },
        { value: 'light', label: 'Влияние света на рост растения' }
    ],
    senior: [
        { value: 'physiology', label: 'Физиология растений' },
        { value: 'bioeng', label: 'Биоинженерия и агротехнологии' },
        { value: 'climate', label: 'Климат и агроэкология' },
        { value: 'environment', label: 'Управление средой выращивания' }
    ]
};

/* ============================================
   DATA: Constructor lesson scenarios
   ============================================ */
const constructorScenarios = {
    junior: {
        growth: {
            observation: {
                title: 'Как растёт растение',
                goal: 'Сформировать представление о жизненном цикле растения через наблюдение за прорастанием семян в гроубоксе',
                plan: '1. Введение: учитель показывает семена и рассказывает, из чего вырастет растение.\n2. Посадка: каждый ученик сажает 2-3 семени в подготовленный контейнер гроубокса.\n3. Настройка: учитель включает автоматический полив и освещение.\n4. Наблюдение: в течение 2 недель ученики ежедневно измеряют ростки и зарисовывают изменения.\n5. Итог: обсуждение результатов, сравнение скорости роста.',
                teacherRole: 'Организует посадку, показывает как правильно измерять росток, помогает вести дневник наблюдений',
                studentActivity: 'Посадка семян, ежедневные измерения, зарисовки, заполнение таблицы наблюдений',
                growboxUse: 'Гроубокс обеспечивает стабильные условия: температуру 22°C, автоматический полив, освещение 14 часов в сутки',
                result: 'Учащиеся понимают этапы роста растения, умеют вести наблюдения и фиксировать данные'
            },
            experiment: {
                title: 'Как растёт растение: эксперимент с условиями',
                goal: 'Сравнить скорость роста растений при разных условиях освещения',
                plan: '1. Введение: учитель объясняет, что свет важен для роста.\n2. Посадка: ученики сажают семена в два контейнера гроубокса.\n3. Настройка: в одном контейнере свет 14 часов, в другом — 8 часов.\n4. Наблюдение: 2 недели ежедневных измерений.\n5. Сравнение: какой контейнер дал лучший результат?',
                teacherRole: 'Помогает настроить разные режимы освещения, направляет наблюдения',
                studentActivity: 'Посадка, измерения, сравнение результатов, формулирование выводов',
                growboxUse: 'Гроубокс позволяет задать разное время освещения для разных контейнеров',
                result: 'Учащиеся понимают роль света в росте растений, умеют сравнивать результаты эксперимента'
            },
            project: {
                title: 'Как растёт растение: мини-проект',
                goal: 'Создать дневник наблюдений за ростом растения и представить результаты',
                plan: '1. Посадка семян в гроубокс.\n2. Создание индивидуального дневника наблюдений.\n3. Ежедневные записи и зарисовки в течение 2 недель.\n4. Оформление результатов: коллаж или плакат.\n5. Презентация проекта классу.',
                teacherRole: 'Помогает оформить дневник, консультирует по записям, организует презентацию',
                studentActivity: 'Посадка, ведение дневника, оформление результатов, презентация',
                growboxUse: 'Гроубокс — объект наблюдений, обеспечивает стабильный рост растений',
                result: 'Учащиеся создают собственный продукт — дневник наблюдений, развивают навыки презентации'
            }
        },
        parts: {
            observation: {
                title: 'Части растения',
                goal: 'Изучить строение растения на примере растений из гроубокса',
                plan: '1. Учитель показывает растение из гроубокса.\n2. Учащиеся находят корень, стебель, листья.\n3. Зарисовка каждой части.\n4. Обсуждение функций.\n5. Создание бумажной модели растения.',
                teacherRole: 'Демонстрирует части растения, объясняет функции',
                studentActivity: 'Рассматривание, зарисовка, создание модели',
                growboxUse: 'Гроубокс предоставляет здоровые растения для изучения',
                result: 'Учащиеся знают основные части растения и их функции'
            },
            experiment: {
                title: 'Части растения: эксперимент',
                goal: 'Наблюдать за развитием разных частей растения в зависимости от условий',
                plan: '1. Посадка семян в гроубокс.\n2. Наблюдение за появлением корня, затем стебля, затем листьев.\n3. Фиксация времени появления каждой части.\n4. Сравнение с растениями на подоконнике.',
                teacherRole: 'Организует сравнительное наблюдение, помогает фиксировать данные',
                studentActivity: 'Наблюдение, фиксация, сравнение',
                growboxUse: 'Гроубокс обеспечивает оптимальные условия для быстрого развития всех частей',
                result: 'Учащиеся видят последовательность развития частей растения'
            },
            project: {
                title: 'Части растения: проект-модель',
                goal: 'Создать объёмную модель растения с подписанными частями',
                plan: '1. Изучение растения из гроубокса.\n2. Создание модели из бумаги/пластилина.\n3. Подписывание всех частей.\n4. Защита модели перед классом.',
                teacherRole: 'Консультирует по созданию модели, организует защиту',
                studentActivity: 'Изучение, создание модели, презентация',
                growboxUse: 'Растение из гроубокса — образец для модели',
                result: 'Учащиеся создают модель растения, закрепляют знания о частях'
            }
        },
        needs: {
            observation: {
                title: 'Что нужно растениям для жизни',
                goal: 'Наблюдать за растениями и определить необходимые условия жизни',
                plan: '1. Наблюдение за растениями в гроубоксе.\n2. Фиксация: что получает растение (свет, вода, воздух).\n3. Обсуждение: что будет, если убрать один фактор.\n4. Выводы.',
                teacherRole: 'Направляет наблюдение, задаёт вопросы',
                studentActivity: 'Наблюдение, обсуждение, формулирование выводов',
                growboxUse: 'Гроубокс демонстрирует контролируемые условия',
                result: 'Учащиеся определяют основные потребности растений'
            },
            experiment: {
                title: 'Что нужно растениям: эксперимент',
                goal: 'Опытным путём определить условия, необходимые для жизни растений',
                plan: '1. Создание разных условий в гроубоксе: мало света, мало воды, нормальные условия.\n2. Наблюдение 2 недели.\n3. Сравнение результатов.\n4. Выводы о необходимых условиях.',
                teacherRole: 'Помогает спланировать эксперимент, контролирует условия',
                studentActivity: 'Настройка условий, наблюдения, сравнение, выводы',
                growboxUse: 'Гроубокс позволяет точно контролировать отдельные факторы',
                result: 'Учащиеся понимают потребности растений через эксперимент'
            },
            project: {
                title: 'Что нужно растениям: мини-проект',
                goal: 'Создать плакат «Что нужно растению» с иллюстрациями',
                plan: '1. Наблюдение за растениями в гроубоксе.\n2. Выявление необходимых условий.\n3. Создание плаката с рисунками.\n4. Презентация.',
                teacherRole: 'Помогает с содержанием плаката, организует презентацию',
                studentActivity: 'Наблюдение, создание плаката, презентация',
                growboxUse: 'Гроубокс — источник наблюдений',
                result: 'Учащиеся создают наглядный продукт, закрепляют знания'
            }
        }
    },
    middle: {
        photosynthesis: {
            observation: {
                title: 'Фотосинтез и дыхание растений',
                goal: 'Наблюдать за изменением уровня CO₂ в гроубоксе при разном освещении',
                plan: '1. Введение: теория фотосинтеза.\n2. Установка датчика CO₂ в гроубокс.\n3. Измерение уровня CO₂ при включённом свете.\n4. Измерение при выключенном свете.\n5. Построение графика, анализ.',
                teacherRole: 'Объясняет теорию, помогает настроить датчики',
                studentActivity: 'Работа с датчиками, измерения, построение графиков',
                growboxUse: 'Замкнутая среда гроубокса позволяет точно измерять изменение CO₂',
                result: 'Учащиеся понимают механизм фотосинтеза, работают с датчиками'
            },
            experiment: {
                title: 'Фотосинтез: эксперимент со светом',
                goal: 'Исследовать влияние интенсивности света на скорость фотосинтеза',
                plan: '1. Настройка разной интенсивности освещения в гроубоксе.\n2. Измерение CO₂ каждые 30 минут.\n3. Сравнение данных.\n4. Выводы о зависимости фотосинтеза от света.',
                teacherRole: 'Помогает настроить освещение, организует анализ',
                studentActivity: 'Настройка, измерения, анализ, выводы',
                growboxUse: 'LED-система гроубокса позволяет задавать разную интенсивность',
                result: 'Учащиеся исследуют зависимость фотосинтеза от интенсивности света'
            },
            project: {
                title: 'Фотосинтез: исследовательский проект',
                goal: 'Провести исследование фотосинтеза и представить результаты',
                plan: '1. Формулирование гипотезы.\n2. Планирование эксперимента в гроубоксе.\n3. Проведение измерений.\n4. Оформление результатов.\n5. Презентация.',
                teacherRole: 'Руководит исследованием, консультирует',
                studentActivity: 'Планирование, проведение, оформление, презентация',
                growboxUse: 'Гроубокс — экспериментальная платформа',
                result: 'Учащиеся получают опыт исследовательской работы'
            }
        },
        cycle: {
            observation: {
                title: 'Круговорот веществ в экосистеме',
                goal: 'Наблюдать за круговоротом веществ в мини-экосистеме гроубокса',
                plan: '1. Создание мини-экосистемы в гроубоксе.\n2. Наблюдение за циклами воды и питательных веществ.\n3. Фиксация изменений.\n4. Анализ связей между компонентами.',
                teacherRole: 'Объясняет принципы экосистем, помогает создать модель',
                studentActivity: 'Создание экосистемы, мониторинг, анализ',
                growboxUse: 'Гроубокс служит замкнутой камерой для моделирования',
                result: 'Учащиеся понимают принципы функционирования экосистем'
            },
            experiment: {
                title: 'Круговорот веществ: эксперимент',
                goal: 'Исследовать влияние удаления одного компонента на экосистему',
                plan: '1. Создание двух экосистем в гроубоксе.\n2. Удаление одного компонента из второй.\n3. Наблюдение за различиями.\n4. Выводы о взаимосвязи компонентов.',
                teacherRole: 'Помогает спланировать эксперимент',
                studentActivity: 'Создание, наблюдение, сравнение, выводы',
                growboxUse: 'Гроубокс позволяет создать две контролируемые экосистемы',
                result: 'Учащиеся понимают взаимосвязь компонентов экосистемы'
            },
            project: {
                title: 'Круговорот веществ: проект',
                goal: 'Создать модель круговорота веществ и представить её',
                plan: '1. Наблюдение за экосистемой в гроубоксе.\n2. Создание схемы круговорота.\n3. Оформление модели.\n4. Презентация.',
                teacherRole: 'Консультирует, организует презентацию',
                studentActivity: 'Наблюдение, создание модели, презентация',
                growboxUse: 'Гроубокс — источник наблюдений',
                result: 'Учащиеся создают модель круговорота веществ'
            }
        },
        soil: {
            observation: {
                title: 'Почва и питательные вещества',
                goal: 'Изучить состав почвы и роль питательных веществ',
                plan: '1. Рассмотрение образцов разных субстратов.\n2. Посадка растений в разные субстраты в гроубоксе.\n3. Наблюдение за ростом.\n4. Сравнение результатов.',
                teacherRole: 'Объясняет состав почвы, помогает организовать эксперимент',
                studentActivity: 'Подготовка субстратов, посадка, наблюдения',
                growboxUse: 'Гроубокс обеспечивает одинаковые условия для всех вариантов',
                result: 'Учащиеся понимают роль субстрата в росте растений'
            },
            experiment: {
                title: 'Почва: эксперимент с удобрениями',
                goal: 'Исследовать влияние удобрений на рост растений',
                plan: '1. Посадка растений в одинаковый субстрат.\n2. Добавление удобрений в один вариант.\n3. Наблюдение 2 недели.\n4. Сравнение роста и состояния.',
                teacherRole: 'Помогает дозировать удобрения, направляет анализ',
                studentActivity: 'Посадка, внесение удобрений, наблюдения, анализ',
                growboxUse: 'Гроубокс обеспечивает контролируемые условия',
                result: 'Учащиеся понимают роль удобрений'
            },
            project: {
                title: 'Почва: проект исследования',
                goal: 'Исследовать оптимальный субстрат для конкретной культуры',
                plan: '1. Выбор культуры.\n2. Планирование эксперимента.\n3. Проведение исследования в гроубоксе.\n4. Оформление результатов.\n5. Рекомендации.',
                teacherRole: 'Руководит исследованием',
                studentActivity: 'Планирование, проведение, оформление, рекомендации',
                growboxUse: 'Гроубокс — экспериментальная платформа',
                result: 'Учащиеся получают опыт исследовательской работы'
            }
        },
        light: {
            observation: {
                title: 'Влияние света на рост растения',
                goal: 'Наблюдать за влиянием спектра освещения на рост',
                plan: '1. Настройка разных спектров LED в гроубоксе.\n2. Посадка одинаковых растений.\n3. Наблюдение за ростом и качеством листьев.\n4. Сравнение.',
                teacherRole: 'Помогает настроить LED, объясняет роль спектров',
                studentActivity: 'Настройка, посадка, наблюдения, сравнение',
                growboxUse: 'LED-система гроубокса позволяет задавать любой спектр',
                result: 'Учащиеся понимают роль спектра света'
            },
            experiment: {
                title: 'Свет: эксперимент с интенсивностью',
                goal: 'Исследовать зависимость роста от интенсивности освещения',
                plan: '1. Настройка разной интенсивности.\n2. Измерение роста каждые 2 дня.\n3. Построение графиков.\n4. Анализ результатов.',
                teacherRole: 'Помогает с настройкой и анализом',
                studentActivity: 'Настройка, измерения, графики, анализ',
                growboxUse: 'Гроубокс обеспечивает точный контроль освещения',
                result: 'Учащиеся исследуют зависимость роста от интенсивности света'
            },
            project: {
                title: 'Свет: проект оптимизации',
                goal: 'Определить оптимальный режим освещения для конкретной культуры',
                plan: '1. Выбор культуры.\n2. Планирование эксперимента.\n3. Тестирование разных режимов.\n4. Определение оптимального.\n5. Презентация.',
                teacherRole: 'Руководит проектом',
                studentActivity: 'Планирование, тестирование, определение оптимума, презентация',
                growboxUse: 'Гроубокс — платформа для тестирования',
                result: 'Учащиеся определяют оптимальный режим освещения'
            }
        }
    },
    senior: {
        physiology: {
            observation: {
                title: 'Физиология растений',
                goal: 'Изучить физиологические процессы: водный обмен, минеральное питание',
                plan: '1. Измерение скорости транспирации при разной влажности.\n2. Анализ состава питательных растворов.\n3. Наблюдение за реакцией на изменение условий.\n4. Статистическая обработка данных.',
                teacherRole: 'Руководит исследованием, объясняет методы',
                studentActivity: 'Проведение экспериментов, расчёты, статистический анализ',
                growboxUse: 'Гроубокс обеспечивает точный контроль влажности и температуры',
                result: 'Учащиеся владеют методами физиологических исследований'
            },
            experiment: {
                title: 'Физиология: эксперимент с гормонами',
                goal: 'Изучить влияние фитогормонов на рост и развитие',
                plan: '1. Подготовка растворов с разной концентрацией ауксинов.\n2. Обработка растений.\n3. Измерение роста корнеобразования.\n4. Статистический анализ.',
                teacherRole: 'Объясняет механизм действия гормонов, помогает с анализом',
                studentActivity: 'Подготовка растворов, обработка, измерения, анализ',
                growboxUse: 'Гроубокс обеспечивает стабильные условия для воспроизводимости',
                result: 'Учащиеся понимают роль фитогормонов'
            },
            project: {
                title: 'Физиология: исследовательский проект',
                goal: 'Провести исследование физиологического процесса',
                plan: '1. Выбор процесса для изучения.\n2. Планирование эксперимента.\n3. Проведение в гроубоксе.\n4. Анализ данных.\n5. Оформление и защита.',
                teacherRole: 'Научное руководство',
                studentActivity: 'Исследование, анализ, оформление, защита',
                growboxUse: 'Гроубокс — экспериментальная платформа',
                result: 'Учащиеся получают опыт научного исследования'
            }
        },
        bioeng: {
            observation: {
                title: 'Биоинженерия и агротехнологии',
                goal: 'Познакомиться с современными методами селекции и автоматизации',
                plan: '1. Лекция о современных агротехнологиях.\n2. Обзор систем автоматизации гроубокса.\n3. Изучение датчиков и контроллеров.\n4. Обсуждение перспектив.',
                teacherRole: 'Проводит лекцию, демонстрирует технологии',
                studentActivity: 'Изучение, обсуждение, анализ',
                growboxUse: 'Гроубокс — пример современной агротехнологии',
                result: 'Учащиеся знакомятся с агротехнологиями'
            },
            experiment: {
                title: 'Биоинженерия: прототип системы мониторинга',
                goal: 'Создать прототип системы мониторинга для гроубокса',
                plan: '1. Проектирование системы.\n2. Подбор компонентов.\n3. Сборка прототипа.\n4. Тестирование в гроубоксе.\n5. Презентация.',
                teacherRole: 'Консультирует по техническим вопросам',
                studentActivity: 'Проектирование, сборка, тестирование, презентация',
                growboxUse: 'Гроубокс — платформа для тестирования',
                result: 'Учащиеся создают работающий прототип'
            },
            project: {
                title: 'Биоинженерия: проект автоматизации',
                goal: 'Разработать систему автоматического управления гроубоксом',
                plan: '1. Анализ существующих систем.\n2. Проектирование собственной системы.\n3. Программирование.\n4. Интеграция с гроубоксом.\n5. Защита проекта.',
                teacherRole: 'Координирует проект',
                studentActivity: 'Анализ, проектирование, программирование, интеграция, защита',
                growboxUse: 'Гроубокс — объект автоматизации',
                result: 'Учащиеся разрабатывают систему автоматизации'
            }
        },
        climate: {
            observation: {
                title: 'Климат и агроэкология',
                goal: 'Исследовать влияние климатических факторов на растения',
                plan: '1. Моделирование климатических условий в гроубоксе.\n2. Наблюдение за реакцией растений.\n3. Оценка стрессовых факторов.\n4. Анализ адаптационных механизмов.',
                teacherRole: 'Объясняет принципы агроэкологии',
                studentActivity: 'Моделирование, наблюдение, анализ',
                growboxUse: 'Гроубокс позволяет моделировать климатические сценарии',
                result: 'Учащиеся понимают влияние климата на растения'
            },
            experiment: {
                title: 'Климат: эксперимент со стрессом',
                goal: 'Исследовать реакцию растений на стрессовые условия',
                plan: '1. Создание стрессовых условий: засуха, жара.\n2. Наблюдение за реакцией.\n3. Измерение показателей стресса.\n4. Оценка устойчивости.',
                teacherRole: 'Помогает спланировать эксперимент',
                studentActivity: 'Создание условий, наблюдение, измерения, оценка',
                growboxUse: 'Гроубокс моделирует стрессовые условия',
                result: 'Учащиеся исследуют стрессовые реакции растений'
            },
            project: {
                title: 'Климат: проект адаптации',
                goal: 'Разработать стратегию адаптации растений к изменению климата',
                plan: '1. Анализ климатических изменений.\n2. Выбор культуры.\n3. Тестирование адаптационных мер в гроубоксе.\n4. Разработка рекомендаций.\n5. Презентация.',
                teacherRole: 'Руководит проектом',
                studentActivity: 'Анализ, тестирование, разработка рекомендаций, презентация',
                growboxUse: 'Гроубокс — платформа для тестирования адаптации',
                result: 'Учащиеся разрабатывают адаптационные стратегии'
            }
        },
        environment: {
            observation: {
                title: 'Управление средой выращивания',
                goal: 'Освоить системы контроля параметров среды в гроубоксе',
                plan: '1. Изучение системы управления гроубоксом.\n2. Настройка параметров: температура, влажность, свет.\n3. Мониторинг датчиков.\n4. Анализ данных.',
                teacherRole: 'Обучает работе с системой управления',
                studentActivity: 'Настройка, мониторинг, анализ',
                growboxUse: 'Гроубокс — основной объект работы',
                result: 'Учащиеся умеют настраивать среду выращивания'
            },
            experiment: {
                title: 'Среда: эксперимент с оптимизацией',
                goal: 'Оптимизировать условия выращивания для конкретной культуры',
                plan: '1. Выбор культуры.\n2. Тестирование разных комбинаций параметров.\n3. Сбор данных.\n4. Определение оптимальных условий.',
                teacherRole: 'Помогает с планированием эксперимента',
                studentActivity: 'Тестирование, сбор данных, оптимизация',
                growboxUse: 'Гроубокс позволяет варьировать все параметры',
                result: 'Учащиеся определяют оптимальные условия'
            },
            project: {
                title: 'Среда: проект программирования режимов',
                goal: 'Запрограммировать автоматический режим выращивания',
                plan: '1. Изучение системы программирования.\n2. Разработка алгоритма.\n3. Программирование режимов.\n4. Тестирование в гроубоксе.\n5. Презентация.',
                teacherRole: 'Консультирует по программированию',
                studentActivity: 'Разработка, программирование, тестирование, презентация',
                growboxUse: 'Гроубокс — платформа для тестирования программы',
                result: 'Учащиеся программируют автоматический режим'
            }
        }
    }
};

/* ============================================
   DATA: Quiz questions
   ============================================ */
const quizQuestions = [
    {
        question: 'Что такое гроубокс?',
        options: [
            'Ящик для хранения инструментов',
            'Закрытая установка для выращивания растений с контролируемой средой',
            'Теплица на открытом воздухе',
            'Контейнер для компоста'
        ],
        correct: 1,
        explanation: 'Гроубокс (grow box) — это закрытая установка для выращивания растений с контролируемой средой. Он оснащён системой освещения, вентиляцией, датчиками температуры, влажности и CO₂.'
    },
    {
        question: 'Какой процесс происходит в растениях при участии света?',
        options: [
            'Дыхание',
            'Фотосинтез',
            'Брожение',
            'Окисление'
        ],
        correct: 1,
        explanation: 'Фотосинтез — процесс преобразования энергии света в химическую энергию органических веществ. Он происходит в хлоропластах при участии света, воды и углекислого газа.'
    },
    {
        question: 'Какой спектр света наиболее эффективен для фотосинтеза?',
        options: [
            'Зелёный',
            'Жёлтый',
            'Красный и синий',
            'Инфракрасный'
        ],
        correct: 2,
        explanation: 'Красный (660 нм) и синий (450 нм) спектры наиболее эффективны для фотосинтеза. Хлорофилл лучше всего поглощает свет именно в этих диапазонах. Зелёный свет преимущественно отражается, поэтому растения выглядят зелёными.'
    },
    {
        question: 'Что происходит с уровнем CO₂ в закрытом гроубоксе при включении освещения?',
        options: [
            'Уровень CO₂ повышается',
            'Уровень CO₂ понижается',
            'Уровень CO₂ не меняется',
            'CO₂ полностью исчезает'
        ],
        correct: 1,
        explanation: 'При включении освещения активируется фотосинтез, в ходе которого растения поглощают CO₂. Поэтому уровень углекислого газа в закрытом гроубоксе понижается.'
    },
    {
        question: 'Какая часть растения отвечает за поглощение воды и минеральных веществ?',
        options: [
            'Листья',
            'Стебель',
            'Корни',
            'Цветки'
        ],
        correct: 2,
        explanation: 'Корни растения поглощают воду и растворённые в ней минеральные вещества из почвы. Корневые волоски значительно увеличивают поверхность поглощения.'
    },
    {
        question: 'Что такое транспирация?',
        options: [
            'Поглощение света листьями',
            'Испарение воды растением',
            'Рост корней',
            'Образование семян'
        ],
        correct: 1,
        explanation: 'Транспирация — это процесс испарения воды растением, преимущественно через устьица листьев. Она помогает перемещать воду и минеральные вещества от корней к листьям и охлаждает растение.'
    },
    {
        question: 'Какой газ выделяют растения в процессе фотосинтеза?',
        options: [
            'Азот',
            'Углекислый газ',
            'Кислород',
            'Водород'
        ],
        correct: 2,
        explanation: 'В процессе фотосинтеза растения поглощают CO₂ и воду, а выделяют кислород (O₂) как побочный продукт. Это основной источник кислорода в атмосфере Земли.'
    },
    {
        question: 'Какие три основных элемента (NPK) необходимы растениям для роста?',
        options: [
            'Натрий, Калий, Фосфор',
            'Азот, Фосфор, Калий',
            'Кальций, Магний, Сера',
            'Железо, Цинк, Медь'
        ],
        correct: 1,
        explanation: 'NPK — это три основных макроэлемента: Азот (Nitrogen), Фосфор (Phosphorus) и Калий (Potassium). Азот нужен для роста листьев, фосфор — для корней и цветения, калий — для общего здоровья растения.'
    }
];

/* ============================================
   DOM ELEMENTS
   ============================================ */
const header = document.getElementById('header');
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const backToTop = document.getElementById('backToTop');
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalForm = document.getElementById('modalForm');
const modalSuccess = document.getElementById('modalSuccess');
const openMaterialsBtn = document.getElementById('openMaterialsBtn');

// Age tabs
const ageTabs = document.getElementById('ageTabs');
const panels = {
    junior: document.getElementById('panelJunior'),
    middle: document.getElementById('panelMiddle'),
    senior: document.getElementById('panelSenior')
};

// Lesson filters
const lessonFilters = document.getElementById('lessonFilters');
const lessonsGrid = document.getElementById('lessonsGrid');

// Constructor
const constructorAge = document.getElementById('constructorAge');
const constructorTopic = document.getElementById('constructorTopic');
const constructorFormat = document.getElementById('constructorFormat');
const generateLessonBtn = document.getElementById('generateLessonBtn');
const constructorResult = document.getElementById('constructorResult');
const constructorResultCard = document.getElementById('constructorResultCard');

// FAQ
const faqList = document.getElementById('faqList');

// Quiz
const quizProgressFill = document.getElementById('quizProgressFill');
const quizProgressText = document.getElementById('quizProgressText');
const quizQuestionTitle = document.getElementById('quizQuestionTitle');
const quizOptions = document.getElementById('quizOptions');
const quizExplanation = document.getElementById('quizExplanation');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizActions = document.getElementById('quizActions');
const gameQuiz = document.getElementById('gameQuiz');
const gameResult = document.getElementById('gameResult');
const gameResultTitle = document.getElementById('gameResultTitle');
const gameResultScore = document.getElementById('gameResultScore');
const gameResultMessage = document.getElementById('gameResultMessage');
const quizRestartBtn = document.getElementById('quizRestartBtn');

// Contact form
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

/* ============================================
   STATE
   ============================================ */
let quizState = {
    currentQuestion: 0,
    score: 0,
    answered: false
};

/* ============================================
   HEADER: Sticky + active section
   ============================================ */
function updateHeader() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });

    mobileLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    updateHeader();
    updateActiveNav();
    updateBackToTop();
});

/* ============================================
   BACK TO TOP
   ============================================ */
function updateBackToTop() {
    if (window.scrollY > 600) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================
   MOBILE MENU
   ============================================ */
let mobileOverlay = null;

function openMobileMenu() {
    mobileMenu.classList.add('open');
    burger.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (!mobileOverlay) {
        mobileOverlay = document.createElement('div');
        mobileOverlay.className = 'mobile-overlay';
        document.body.appendChild(mobileOverlay);
    }

    requestAnimationFrame(() => {
        mobileOverlay.classList.add('visible');
    });
}

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    burger.classList.remove('active');
    document.body.style.overflow = '';

    if (mobileOverlay) {
        mobileOverlay.classList.remove('visible');
        setTimeout(() => {
            if (mobileOverlay) {
                mobileOverlay.remove();
                mobileOverlay = null;
            }
        }, 300);
    }
}

burger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});

mobileMenuClose.addEventListener('click', closeMobileMenu);

if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
}

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

/* ============================================
   AGE TABS
   ============================================ */
ageTabs.addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab')) return;

    const tab = e.target;
    const tabId = tab.dataset.tab;

    // Update tabs
    ageTabs.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
    tab.classList.add('tab--active');

    // Update panels
    Object.values(panels).forEach(panel => panel.classList.remove('methodics__panel--active'));
    panels[tabId].classList.add('methodics__panel--active');
});

/* ============================================
   LESSON FILTERS
   ============================================ */
lessonFilters.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter')) return;

    const filter = e.target;
    const filterValue = filter.dataset.filter;

    // Update filter buttons
    lessonFilters.querySelectorAll('.filter').forEach(f => f.classList.remove('filter--active'));
    filter.classList.add('filter--active');

    // Filter cards
    const lessonCards = lessonsGrid.querySelectorAll('.lesson-card');
    lessonCards.forEach(card => {
        if (filterValue === 'all' || card.dataset.category === filterValue) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
});

/* ============================================
   CONSTRUCTOR
   ============================================ */
constructorAge.addEventListener('change', () => {
    const age = constructorAge.value;

    // Update topics
    constructorTopic.innerHTML = '<option value="">Выберите тему</option>';

    if (age && constructorTopics[age]) {
        constructorTopics[age].forEach(topic => {
            const option = document.createElement('option');
            option.value = topic.value;
            option.textContent = topic.label;
            constructorTopic.appendChild(option);
        });
    }

    checkConstructorReady();
});

constructorTopic.addEventListener('change', checkConstructorReady);
constructorFormat.addEventListener('change', checkConstructorReady);

function checkConstructorReady() {
    const ready = constructorAge.value && constructorTopic.value && constructorFormat.value;
    generateLessonBtn.disabled = !ready;
}

generateLessonBtn.addEventListener('click', () => {
    const age = constructorAge.value;
    const topic = constructorTopic.value;
    const format = constructorFormat.value;

    if (!age || !topic || !format) return;

    const scenario = constructorScenarios[age]?.[topic]?.[format];
    if (!scenario) return;

    const ageLabels = {
        junior: 'Младшая школа',
        middle: 'Средняя школа',
        senior: 'Старшая школа'
    };

    const formatLabels = {
        observation: 'Наблюдение',
        experiment: 'Эксперимент',
        project: 'Проект'
    };

    constructorResultCard.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px;">
            <span class="badge badge--${age}">${ageLabels[age]}</span>
            <span class="badge badge--${format === 'observation' ? 'observation' : format === 'experiment' ? 'experiment' : 'project'}">${formatLabels[format]}</span>
        </div>
        <h3>${scenario.title}</h3>
        <p><strong>Цель:</strong> ${scenario.goal}</p>
        <p><strong>План занятия:</strong></p>
        <p style="white-space: pre-line;">${scenario.plan}</p>
        <p><strong>Роль учителя:</strong> ${scenario.teacherRole}</p>
        <p><strong>Активность учеников:</strong> ${scenario.studentActivity}</p>
        <p><strong>Использование гроубокса:</strong> ${scenario.growboxUse}</p>
        <p><strong>Результат:</strong> ${scenario.result}</p>
    `;

    constructorResult.style.display = 'block';
    constructorResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ============================================
   FAQ ACCORDION
   ============================================ */
faqList.addEventListener('click', (e) => {
    const questionBtn = e.target.closest('.faq-item__question');
    if (!questionBtn) return;

    const faqItem = questionBtn.closest('.faq-item');
    const isOpen = faqItem.classList.contains('open');

    // Close all
    faqList.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
        item.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
    });

    // Toggle current
    if (!isOpen) {
        faqItem.classList.add('open');
        questionBtn.setAttribute('aria-expanded', 'true');
    }
});

/* ============================================
   QUIZ
   ============================================ */
function initQuiz() {
    quizState = {
        currentQuestion: 0,
        score: 0,
        answered: false
    };

    gameQuiz.style.display = 'block';
    gameResult.style.display = 'none';

    renderQuestion();
}

function renderQuestion() {
    const q = quizQuestions[quizState.currentQuestion];
    const total = quizQuestions.length;
    const current = quizState.currentQuestion + 1;

    // Update progress
    const progress = (current / total) * 100;
    quizProgressFill.style.width = progress + '%';
    quizProgressText.textContent = `Вопрос ${current} из ${total}`;

    // Update question
    quizQuestionTitle.textContent = q.question;

    // Render options
    quizOptions.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index));
        quizOptions.appendChild(btn);
    });

    // Hide explanation and next button
    quizExplanation.style.display = 'none';
    quizNextBtn.style.display = 'none';
    quizState.answered = false;
}

function selectAnswer(index) {
    if (quizState.answered) return;
    quizState.answered = true;

    const q = quizQuestions[quizState.currentQuestion];
    const options = quizOptions.querySelectorAll('.quiz-option');

    // Mark correct and wrong
    options.forEach((option, i) => {
        option.disabled = true;
        if (i === q.correct) {
            option.classList.add('quiz-option--correct');
        }
        if (i === index && i !== q.correct) {
            option.classList.add('quiz-option--wrong');
        }
    });

    // Update score
    if (index === q.correct) {
        quizState.score++;
    }

    // Show explanation
    quizExplanation.innerHTML = `<p><strong>Объяснение:</strong> ${q.explanation}</p>`;
    quizExplanation.style.display = 'block';

    // Show next button
    if (quizState.currentQuestion < quizQuestions.length - 1) {
        quizNextBtn.textContent = 'Следующий вопрос';
    } else {
        quizNextBtn.textContent = 'Показать результат';
    }
    quizNextBtn.style.display = 'inline-flex';
}

quizNextBtn.addEventListener('click', () => {
    quizState.currentQuestion++;

    if (quizState.currentQuestion < quizQuestions.length) {
        renderQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    gameQuiz.style.display = 'none';
    gameResult.style.display = 'block';

    const total = quizQuestions.length;
    const score = quizState.score;
    const percentage = Math.round((score / total) * 100);

    gameResultTitle.textContent = 'Квиз завершён!';
    gameResultScore.textContent = `${score} из ${total} (${percentage}%)`;

    if (percentage >= 80) {
        gameResultMessage.textContent = 'Отличный результат! Вы прекрасно разбираетесь в мире растений и работе гроубокса.';
    } else if (percentage >= 50) {
        gameResultMessage.textContent = 'Хороший результат! Есть что узнать, но основы вы уже знаете.';
    } else {
        gameResultMessage.textContent = 'Стоит повторить материал о растениях и гроубоксе. Попробуйте ещё раз!';
    }
}

quizRestartBtn.addEventListener('click', initQuiz);

// Initialize quiz on page load
initQuiz();

/* ============================================
   MODAL
   ============================================ */
function openModal() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalForm.style.display = 'flex';
    modalSuccess.style.display = 'none';
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

openMaterialsBtn.addEventListener('click', openModal);

// Open modal from any button with data-modal="materials"
document.querySelectorAll('[data-modal="materials"]').forEach(btn => {
    btn.addEventListener('click', openModal);
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
    }
});

// Set FormSubmit.co redirect URL to current page
const formNextInput = modalForm.querySelector('input[name="_next"]');
if (formNextInput) {
    formNextInput.value = window.location.href;
}

// Modal form submit — let FormSubmit.co handle it
modalForm.addEventListener('submit', (e) => {
    // Show loading state while form submits to FormSubmit.co
    const submitBtn = modalForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    // Form will be submitted to FormSubmit.co which forwards to tompulpie@gmail.com
});

/* ============================================
   CONTACT FORM
   ============================================ */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.style.display = 'none';
    contactSuccess.style.display = 'block';
});

/* ============================================
   SCROLL BUTTONS
   ============================================ */
document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.dataset.scroll;
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ============================================
   SCROLL ANIMATIONS (Intersection Observer)
   ============================================ */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in class to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

/* ============================================
   INITIAL CALLS
   ============================================ */
updateHeader();
updateActiveNav();