document.addEventListener("DOMContentLoaded", function () {
    const width = 1200;
    const height = 1200;

    const svg = d3.select("svg")
        .attr("width", width)
        .attr("height", height);

    const form = document.getElementById("setting");
    const animateBtn = document.getElementById("animateBtn");
    const clearBtn = document.getElementById("clearBtn");

    // очистка: удаляем ВСЕ, что было нарисовано (и смайлы, и пути)
    clearBtn.addEventListener("click", () => {
        svg.selectAll("*").remove();
    });

    // основная функция анимации
    const runAnimation = (dataForm) => {
        // читаем настройки из формы
        const duration   = +dataForm.duration.value;
        const scaleStart = +dataForm.scaleStart.value;
        const scaleEnd   = +dataForm.scaleEnd.value;
        const angleStart = +dataForm.angleStart.value;
        const angleEnd   = +dataForm.angleEnd.value;

        // рисуем смайлик
        const pict = drawSmile(svg);

        // рисуем путь и получаем D3-selection
       // const pathSel  = drawPath();
       // const pathNode = pathSel.node();// получаем DOM-элемент <path>, нужен для translateAlong (метод node возвращает первый элемент в выборке)
        let path = drawPath();
        // твиннер, TranslateAlong с добавлением интерполяции для анимации размера и поворота
        const tweenTransform = (path) => {
            const length = path.getTotalLength(); //внешняя оболочка получает путь и считаем его длину
            return function () {
                return function (t) { //твиннером постепенно изменяем t
                    // позиция на пути
                    const { x, y } = path.getPointAtLength(t * length);
                    // интерполяция масштаба и угла для плавного изменения размера и угла в момент анимации
                    const currentScale = scaleStart + (scaleEnd - scaleStart) * t;
                    const currentAngle = angleStart + (angleEnd - angleStart) * t;

                    return `translate(${x},${y}) scale(${currentScale}) rotate(${currentAngle})`;
                };
            };
        };

        pict.transition()
            .duration(duration)
            .ease(d3.easeLinear)
            .attrTween("transform", tweenTransform(path.node()));
    };

    // запуск анимации по кнопке
    animateBtn.addEventListener("click", () => {
        runAnimation(form);
    });
});
