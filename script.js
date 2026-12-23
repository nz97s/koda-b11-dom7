const glasses = document.querySelectorAll("div")
let state = "empty-glass"

glasses.forEach((value) => {
    value.addEventListener('click', function(event) {
        if ( state === "empty-glass") {
            state = event.target.getAttribute('class')
            value.setAttribute('class', 'empty-glass')
        } else if (event.target.getAttribute('class') === 'empty-glass'){
            value.setAttribute('class', state)
            state = "empty-glass"
        }
    })
});

