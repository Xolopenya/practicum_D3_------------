function createPathTrefoil() {
    const svg = d3.select("svg");
    const width  = svg.attr("width");
    const height = svg.attr("height");

    const data = [];

    const cx = width / 2;
    const cy = height / 2;
    const step = 0.01;

    for (let t = 0; t <= 2 * Math.PI; t += step) {
        const xLocal = 8 * (Math.cos(t) - Math.cos(4 * t) / 4);
        const yLocal = 8 * (Math.sin(t) - Math.sin(4 * t) / 4);

        const x = cx + xLocal * 35;
        const y = cy + yLocal * 35;

        data.push({ x, y });
    }

    return data;
}



const drawPath = () => {
    // создаем массив точек
    const dataPoints = createPathTrefoil();  // наш новый путь

    const line = d3.line() //специальная функция, которая умеет из массива данных строить строку для атрибута d у SVG-элемента <path>.
        .x(d => d.x) // говорит генератору координату x бери из поля x объекта d.
        .y(d => d.y);

    const svg = d3.select("svg");
    // создаем путь на основе массива точек	  
    const path = svg.append("path") //в конец SVG вставляется новый элемент <path>
        .attr("d", line(dataPoints)) //запускает генератор линии который берёт массив точек и возвращает строку с командами пути
        .attr("stroke", "black") 
        .attr("fill", "none");

    return path;
};
