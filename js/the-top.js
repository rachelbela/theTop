const svg = d3.select("svg");

data = data.map(d=>{
    d.difference = d.imdb - d.metascore;
    return d;
})

const scoreScale = d3.scaleLinear()
    .domain([0,100])
    .range([480,900])

svg
    .attr("height",40 * data.length)
    .attr("width",960)

const imdbLine = d3.line()
    .x((d,i)=>{return scoreScale(d.imdb)})
    .y((d,i)=>{return i * 40 + 20})
    // .curve(d3.curveCardinal.tension(0.25))

const metascoreLine = d3.line()
    .x((d,i)=>{return scoreScale(d.metascore)})
    .y((d,i)=>{return i * 40 + 20})
    // .curve(d3.curveCardinal.tension(0.25))

const area = d3
    .area()
    .x0((d,i)=>{return scoreScale(d.imdb)})
    .x1((d,i)=>{return scoreScale(d.metascore)})
    .y0((d,i)=>{return i * 40 + 20})
    .y1((d,i)=>{return i * 40 + 20})

const areaPath = svg
    .append("path")
    .datum(data)
    .attr("class","area")
    .attr("d", area);


const imdbPath = svg
    .append("path")
    .datum(data)
    .attr("class","imdb")
    .attr("d",imdbLine)

const metascorePath = svg
    .append("path")
    .datum(data)
    .attr("class","metascore")
    .attr("d",metascoreLine)



const groups = svg
    .selectAll("g.movie")
    .data(data)
    .enter()
    .append("g")
    .attr("class","movie")
    .attr("transform",(d,i)=>{return `translate(0,${i * 40})`})

groups
    .append("rect")
    .attr("x",0)
    .attr("y",0)
    .attr("width",960)
    .attr("height",40)
    .attr("class","background")


groups
    .append("text")
    .attr("class","title")
    .text((d,i)=>{return d.title})
    .attr("x",90)
    .attr("y",20)

groups
    .append("text")
    .attr("class","year")
    .text((d,i)=>{return d.year})
    .attr("x",24)
    .attr("y",20)

groups
    .append("circle")
    .attr("cx",(d,i)=>{return scoreScale(d.imdb)})
    .attr("cy",20)
    .attr("r",8)
    .attr("class","imdb")

groups
    .append("circle")
    .attr("cx",(d,i)=>{return scoreScale(d.metascore)})
    .attr("cy",20)
    .attr("r",8)
    .attr("class","metascore")

const selectTag = document.querySelector("select");

selectTag.addEventListener("input",function(){
    data.sort((a,b)=>{
        if(this.value === "imdb"){
            return d3.descending(a.imdb,b.imdb)
        }else if(this.value === "metascore"){
            return d3.descending(a.metascore,b.metascore)
        }else if(this.value === "title"){
            return d3.ascending(a.title,b.title)
        }else if(this.value === "difference"){
            return d3.descending(a.difference,b.difference)
        }else{
            return d3.ascending(a.year,b.year)
        }
    })

    groups
        .data(data,(d,i)=>{return d.title})
        .transition()
        .duration(1000)
        .attr("transform",(d,i)=>{return `translate(0,${i * 40})`})

    imdbPath
        .datum(data,(d,i)=>{return d.title})
        .transition()
        .duration(1000)
        .attr("d",imdbLine)
    metascorePath
        .datum(data,(d,i)=>{return d.title})
        .transition()
        .duration(1000)
        .attr("d",metascoreLine)

    areaPath
        .datum(data,(d,i)=>{return d.title})
        .transition()
        .duration(1000)
        .attr("d",area)

})

