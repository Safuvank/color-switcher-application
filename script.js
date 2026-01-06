(function(){
    const color = document.querySelector('.color');
    const switcher = document.querySelector('.switcher');


    function newColor(){
        let red = Math.floor(Math.random() * 256)
        let green = Math.floor(Math.random()* 256)
        let blue = Math.floor(Math.random() * 256)

        return `rgb(${red},${green},${blue})`
    }

    switcher.addEventListener('click', function(){
        let coloring = newColor()
        document.body.style.background = coloring
        color.value = coloring
    })
})()