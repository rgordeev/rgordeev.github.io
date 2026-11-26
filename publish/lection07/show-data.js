// Реплики карты и дополнительные моменты раскрытия в порядке речи.
const lectureShow = {
  "cues": [
    {
      "phrase": "Посмотрите на фотографию трёх собак.",
      "slide": 1,
      "state": "photo",
      "catalog": "VC-DETR-01"
    },
    {
      "phrase": "Откроем оба списка.",
      "slide": 1,
      "state": "orders",
      "catalog": "VC-DETR-03"
    },
    {
      "phrase": "Выдадим детектору четыре пустые карточки.",
      "slide": 2,
      "state": "queries",
      "catalog": "VC-DETR-01"
    },
    {
      "phrase": "Откуда на пустой карточке возьмутся сведения о левом ухе овчарки?",
      "slide": 2,
      "state": "memory",
      "catalog": "VC-DETR-01"
    },
    {
      "phrase": "Проследим за одним запросом в декодере.",
      "slide": 2,
      "state": "attention",
      "catalog": "VC-DETR-01"
    },
    {
      "phrase": "Нужен ли второй карточке готовый ответ первой?",
      "slide": 3,
      "state": "parallel",
      "catalog": "VC-DETR-02"
    },
    {
      "phrase": "Теперь назначьте пары на снимке с менее точными рамками.",
      "slide": 4,
      "state": "costs",
      "catalog": "VC-DETR-03"
    },
    {
      "phrase": "Тогда средней достанется третий за восемь.",
      "slide": 4,
      "state": "greedy",
      "catalog": "VC-DETR-03"
    },
    {
      "phrase": "Напишем «нет объекта».",
      "slide": 4,
      "state": "empty",
      "catalog": "VC-DETR-03"
    },
    {
      "phrase": "Теперь закроем разметку той же фотографии.",
      "slide": 4,
      "state": "inference",
      "catalog": "VC-DETR-01"
    },
    {
      "phrase": "Достанем из коробки две рукописные восьмёрки.",
      "slide": 5,
      "state": "writing",
      "catalog": "VC-AE-01"
    },
    {
      "phrase": "Попробуем сначала обойтись линейным правилом.",
      "slide": 6,
      "state": "projection",
      "catalog": "VC-AE-02"
    },
    {
      "phrase": "Теперь сравним две реконструкции цифр.",
      "slide": 7,
      "state": "source-comparison",
      "catalog": "VC-AE-02"
    },
    {
      "phrase": "Смешайте обе восьмёрки поровну.",
      "slide": 8,
      "state": "mix-input",
      "catalog": "VC-AE-03"
    },
    {
      "phrase": "Посмотрим, как это проверили на другой паре восьмёрок.",
      "slide": 8,
      "state": "codes",
      "catalog": "VC-AE-03"
    },
    {
      "phrase": "Вернёмся к нашим двум восьмёркам и проведём мысленный опыт.",
      "slide": 8,
      "state": "closed",
      "catalog": "VC-AE-04"
    },
    {
      "phrase": "Закодируем одну тонкую восьмёрку несколько раз.",
      "slide": 9,
      "state": "samples",
      "catalog": "VC-VAE-01"
    },
    {
      "phrase": "Предложите энкодеру схитрить.",
      "slide": 9,
      "state": "shortcuts",
      "catalog": "VC-VAE-02"
    },
    {
      "phrase": "Выпал орёл.",
      "slide": 10,
      "state": "coins",
      "catalog": "VC-VAE-03"
    },
    {
      "phrase": "Дадим двум прогнозистам один и тот же лист результатов.",
      "slide": 10,
      "state": "forecasts",
      "catalog": "VC-VAE-03"
    },
    {
      "phrase": "На сколько бит дороже обходится прогноз «поровну» на бросках смещённой монеты?",
      "slide": 10,
      "state": "extra",
      "catalog": "VC-VAE-03"
    },
    {
      "phrase": "Можно ли сосчитать плату, зная только среднее и разброс?",
      "slide": 11,
      "state": "log-ratio",
      "catalog": "VC-VAE-02"
    },
    {
      "phrase": "Как модель оценивает именно эту восьмёрку?",
      "slide": 12,
      "state": "likelihood",
      "catalog": "VC-VAE-03"
    },
    {
      "phrase": "Какие два слагаемых вернут нам плату за отдельный почерк?",
      "slide": 13,
      "state": "group",
      "catalog": "VC-VAE-03"
    },
    {
      "phrase": "Теперь сменим знак у ELBO.",
      "slide": 13,
      "state": "losses",
      "catalog": "VC-VAE-02"
    },
    {
      "phrase": "Осталось доставить ошибку реконструкции энкодеру.",
      "slide": 14,
      "state": "noise",
      "catalog": "VC-VAE-04"
    },
    {
      "phrase": "Зафиксируем выпавший шум на значении минус одна вторая.",
      "slide": 14,
      "state": "fixed",
      "catalog": "VC-VAE-04"
    },
    {
      "phrase": "Сохраните почерк, но нарисуйте тройку.",
      "slide": 15,
      "state": "request",
      "catalog": "VC-CVAE-01"
    },
    {
      "phrase": "Оставим точку прежней и поменяем только метку.",
      "slide": 15,
      "state": "same-code",
      "catalog": "VC-CVAE-02"
    },
    {
      "phrase": "Проведите пальцем вниз по одному столбцу сетки цифр.",
      "slide": 16,
      "state": "column",
      "catalog": "VC-CVAE-02"
    },
    {
      "phrase": "А где живут единицы и семёрки в пространстве кодов?",
      "slide": 16,
      "state": "epoch",
      "catalog": "VC-CVAE-03"
    },
    {
      "phrase": "Для новой тройки можно вовсе обойтись без образца почерка.",
      "slide": 16,
      "state": "new-three",
      "catalog": "VC-CVAE-01"
    },
    {
      "phrase": "Сдвинем один штрих восьмёрки на пиксель вправо.",
      "slide": 17,
      "state": "shift",
      "catalog": "VC-GAN-01"
    },
    {
      "phrase": "Положим рядом настоящую восьмёрку и нарисованную с просветом в петле.",
      "slide": 17,
      "state": "provenance",
      "catalog": "VC-GAN-01"
    },
    {
      "phrase": "Вы сейчас учите дискриминатор.",
      "slide": 18,
      "state": "train-d",
      "catalog": "VC-GAN-02"
    },
    {
      "phrase": "Теперь вы учите генератор.",
      "slide": 18,
      "state": "train-g",
      "catalog": "VC-GAN-02"
    },
    {
      "phrase": "Проведите пальцем обратный путь от числа 0,2 до просвета в петле.",
      "slide": 18,
      "state": "trace",
      "catalog": "VC-GAN-02"
    },
    {
      "phrase": "Как выглядит ничья в этой игре?",
      "slide": 19,
      "state": "densities",
      "catalog": "VC-GAN-03"
    },
    {
      "phrase": "Сохраним шесть разных входных векторов в начале опыта.",
      "slide": 19,
      "state": "journal",
      "catalog": "VC-GAN-04"
    },
    {
      "phrase": "Попросим у генератора тройку и подсунем проверяющему прекрасную восьмёрку.",
      "slide": 20,
      "state": "ordered",
      "catalog": "VC-CGAN-01"
    },
    {
      "phrase": "До сих пор мы начинали обучение генератора со случайных весов.",
      "slide": 21,
      "state": "pretrain",
      "catalog": "VC-VAEGAN-01"
    },
    {
      "phrase": "Вернёмся к двум пикселям сдвинутого штриха.",
      "slide": 21,
      "state": "features",
      "catalog": "VC-VAEGAN-02"
    },
    {
      "phrase": "Разведите три поправки по получателям.",
      "slide": 21,
      "state": "recipients",
      "catalog": "VC-VAEGAN-02"
    },
    {
      "phrase": "Помните овчарку слева?",
      "slide": 22,
      "state": "students",
      "catalog": "VC-KD-01"
    },
    {
      "phrase": "Пусть учитель дал пять логитов — четыре, два, один, ноль и минус два.",
      "slide": 23,
      "state": "logits",
      "catalog": "VC-KD-02"
    },
    {
      "phrase": "Теперь можно разрешить наш спор численно.",
      "slide": 23,
      "state": "compare",
      "catalog": "VC-KD-01"
    },
    {
      "phrase": "Предскажите, что станет с лайкой, если поднять температуру до четырёх.",
      "slide": 24,
      "state": "predict",
      "catalog": "VC-KD-04"
    },
    {
      "phrase": "«А в дистилляции используют KL?»",
      "slide": 25,
      "state": "kl",
      "catalog": "VC-QA-02"
    },
    {
      "phrase": "Насколько изменится потеря по мягким меткам, если ученик чуть поднимет логит лайки?",
      "slide": 25,
      "state": "log-z",
      "catalog": "VC-KD-03"
    },
    {
      "phrase": "Вычтем среднее отдельно у учителя и у ученика.",
      "slide": 26,
      "state": "centering",
      "catalog": "VC-KD-03"
    },
    {
      "phrase": "Вот шаг, где нам понадобится высокая температура.",
      "slide": 26,
      "state": "exponential",
      "catalog": "VC-KD-03"
    },
    {
      "phrase": "Вычтем вероятность учителя из вероятности ученика для того же класса.",
      "slide": 26,
      "state": "subtract",
      "catalog": "VC-KD-03"
    },
    {
      "phrase": "Вернём настоящую подпись «овчарка».",
      "slide": 27,
      "state": "two-goals",
      "catalog": "VC-KD-05"
    },
    {
      "phrase": "Обязательно ли ученику быть меньше?",
      "slide": 27,
      "state": "self-distill",
      "catalog": "VC-KD-01"
    },
    {
      "phrase": "Подмешаем в восьмёрку шум и запишем, какой именно.",
      "slide": 28,
      "state": "forward",
      "catalog": "VC-QA-01"
    },
    {
      "phrase": "Посчитаем один пиксель.",
      "slide": 28,
      "state": "pixel",
      "catalog": "VC-QA-01"
    },
    {
      "phrase": "Теперь начинаем с нового листа случайного шума.",
      "slide": 28,
      "state": "reverse",
      "catalog": "VC-QA-01"
    },
    {
      "phrase": "Вернёмся к словам «Собака подняла».",
      "slide": 29,
      "state": "prefix",
      "catalog": "VC-QA-03"
    },
    {
      "phrase": "В восьмёрке мы могли чуть поднять яркость пикселя в просвете и спросить проверяющего, насколько изменилась оценка.",
      "slide": 29,
      "state": "boundary",
      "catalog": "VC-QA-03"
    },
    {
      "phrase": "Мы уже выбрали «лапу» и получили оценку за всю фразу.",
      "slide": 30,
      "state": "reward",
      "catalog": "VC-QA-04"
    },
    {
      "phrase": "Пусть обычная награда после этого начала равна 0,5.",
      "slide": 31,
      "state": "baseline",
      "catalog": "VC-QA-04"
    },
    {
      "phrase": "А вдруг «лапу» было хорошим выбором, а низкую оценку принесло только последнее слово?",
      "slide": 31,
      "state": "endings",
      "catalog": "VC-QA-04"
    },
    {
      "phrase": "Вернёмся к трём собакам на фотографии.",
      "slide": 32,
      "state": "clean-photo",
      "catalog": "VC-DETR-01"
    }
  ],
  "reveals": [
    {
      "slide": 1,
      "state": "outlines",
      "phrase": "Разметчик аккуратно обвёл каждую"
    },
    {
      "slide": 1,
      "state": "pairs",
      "phrase": "Средняя со средней, правая с правой, овчарка с овчаркой."
    },
    {
      "slide": 3,
      "state": "heads",
      "phrase": "Все четыре, каждый по очереди"
    },
    {
      "slide": 4,
      "state": "optimal",
      "phrase": "Третьему откроется левая за два."
    },
    {
      "slide": 4,
      "state": "threshold",
      "phrase": "Все три уверенные."
    },
    {
      "slide": 5,
      "state": "reconstruction",
      "phrase": "Возьмём пиксель исходника с яркостью один."
    },
    {
      "slide": 6,
      "state": "variance",
      "phrase": "По теореме Пифагора"
    },
    {
      "slide": 8,
      "state": "pixels",
      "phrase": "В каждом пикселе возьмём половину яркости"
    },
    {
      "slide": 8,
      "state": "possible",
      "phrase": "Тогда в закрытой клетке вполне могла оказаться клякса."
    },
    {
      "slide": 10,
      "state": "surprisal",
      "phrase": "У честной монеты любой исход приносит"
    },
    {
      "slide": 10,
      "state": "prices",
      "phrase": "Второй заплатит ровно сто бит за весь лист."
    },
    {
      "slide": 10,
      "state": "difference",
      "phrase": "Получим примерно 0,919 лишнего бита за бросок."
    },
    {
      "slide": 11,
      "state": "prior",
      "phrase": "Теперь вместо орлов и решек"
    },
    {
      "slide": 11,
      "state": "moments",
      "phrase": "Теперь усредняем по первому распределению."
    },
    {
      "slide": 11,
      "state": "gaussian",
      "phrase": "Для независимых координат плотность"
    },
    {
      "slide": 12,
      "state": "bayes",
      "phrase": "В числителе формулы Байеса"
    },
    {
      "slide": 12,
      "state": "expansion",
      "phrase": "Сравним подсказку энкодера с этим ориентиром."
    },
    {
      "slide": 13,
      "state": "elbo",
      "phrase": "Посмотрите на среднюю строку."
    },
    {
      "slide": 13,
      "state": "gap",
      "phrase": "Нижняя строка показывает, сколько этой границе недостаёт до логарифма правдоподобия рисунка."
    },
    {
      "slide": 14,
      "state": "transform",
      "phrase": "Сначала умножим на корень из двух"
    },
    {
      "slide": 14,
      "state": "derivatives",
      "phrase": "Код прибавит одну десятую."
    },
    {
      "slide": 15,
      "state": "condition",
      "phrase": "Во время обучения дадим энкодеру рисунок вместе с его меткой"
    },
    {
      "slide": 16,
      "state": "row",
      "phrase": "Вдоль строки, наоборот"
    },
    {
      "slide": 16,
      "state": "overlap",
      "phrase": "Теперь совместим оси на схеме."
    },
    {
      "slide": 17,
      "state": "pixels",
      "phrase": "Чтобы посчитать ошибку вручную, возьмём простейшую пару яркостей — один и ноль."
    },
    {
      "slide": 18,
      "state": "targets",
      "phrase": "У первой происхождение известно"
    },
    {
      "slide": 18,
      "state": "sum",
      "phrase": "По правилу цепочки вклад каждого пикселя"
    },
    {
      "slide": 19,
      "state": "equilibrium",
      "phrase": "Если у обоих распределений есть плотности"
    },
    {
      "slide": 20,
      "state": "examples",
      "phrase": "При одном коде можно заказать пятёрку и семёрку"
    },
    {
      "slide": 22,
      "state": "hard-label",
      "phrase": "И первый, и второй заплатят"
    },
    {
      "slide": 23,
      "state": "softmax",
      "phrase": "Разделим на него каждый логит"
    },
    {
      "slide": 23,
      "state": "excess",
      "phrase": "В итоге при подсказке этого учителя"
    },
    {
      "slide": 24,
      "state": "temperatures",
      "phrase": "При $T=1$ учитель считает овчарку"
    },
    {
      "slide": 25,
      "state": "soft-loss",
      "phrase": "У ученика свои логиты"
    },
    {
      "slide": 25,
      "state": "exact",
      "phrase": "Складываем оба вклада."
    },
    {
      "slide": 25,
      "state": "direction",
      "phrase": "Проверьте знак на втором ученике."
    },
    {
      "slide": 26,
      "state": "probabilities",
      "phrase": "У каждого класса останется равная доля"
    },
    {
      "slide": 26,
      "state": "rescale",
      "phrase": "Умножьте потерю по ответам учителя"
    },
    {
      "slide": 28,
      "state": "target",
      "phrase": "В варианте с предсказанием шума положим минус один."
    },
    {
      "slide": 29,
      "state": "text-question",
      "phrase": "«А что мешает дискриминатору точно так же учить генератор текста?»"
    },
    {
      "slide": 29,
      "state": "choice",
      "phrase": "Бросаем жребий, выпадает «лапу»."
    },
    {
      "slide": 30,
      "state": "identity",
      "phrase": "У дифференцируемой положительной вероятности"
    },
    {
      "slide": 30,
      "state": "gradient",
      "phrase": "Логарифм произведения превращается в сумму по сделанным выборам."
    },
    {
      "slide": 31,
      "state": "advantage",
      "phrase": "Вычтем этот ориентир из полученных"
    },
    {
      "slide": 31,
      "state": "average",
      "phrase": "Тогда оценка выбора «лапу» по этим попыткам"
    }
  ]
};
