

let Anser = document.getElementById('mo')

let button = document.getElementById('calculate')
let result= document.getElementById('result')
let mko = document.getElementById('mk')
button.addEventListener('click',function(){
    let as = Anser.value
    if(as === ''){
        result.textContent = 'دخل عمرك !!😏'
        return
    }
    let years = 2026 - as 

    console.log(years)

    
    result.textContent = 'انت مولود سنة ' + years + '😘'
    mko.textContent = 'مخلص بيمسي عليك 😘😘'
    

})

