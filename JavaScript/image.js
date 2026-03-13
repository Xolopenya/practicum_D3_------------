// создаем изображение смайлик
// рисуем его относительно точки (0, 0)
function drawSmile(svg) {
    let smile = svg.append("g") // контейнер смайлика
        .style("stroke", "brown")
        .style("stroke-width", 2)
        .style("fill", "brown"); // цвет по умолчанию для глаз, рта, бровей, носа

    // 1) лицо
    smile.append("circle")
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 50)
        .style("fill", "yellow");

    // 2) левый глаз
    smile.append("circle")
        .attr("cx", -20)
        .attr("cy", -10)
        .attr("r", 5);

    // 3) правый глаз
    smile.append("circle")
        .attr("cx", 20)
        .attr("cy", -10)
        .attr("r", 5);

    // 4) нос (маленький круг)
    smile.append("circle")
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 4);

    // 5) левая бровь (линия)
    smile.append("line")
        .attr("x1", -30)
        .attr("y1", -20)
        .attr("x2", -10)
        .attr("y2", -22);

    // 6) правая бровь (линия)
    smile.append("line")
        .attr("x1", 10)
        .attr("y1", -22)
        .attr("x2", 30)
        .attr("y2", -20);

    // 7) улыбка (дуга)
    let arc = d3.arc()
        .innerRadius(35)
        .outerRadius(35);

    smile.append("path")
        .attr("d", arc({
            startAngle: Math.PI / 3 * 2,
            endAngle:   Math.PI / 3 * 4
        }))
        .style("stroke", "brown")
        .style("fill", "none");

    return smile;
}
