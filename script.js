let inputs = document.querySelectorAll(".input");
let btn = document.querySelector("button");

inputs.forEach((inp) => {
    inp.addEventListener('click',function(){
        inp.style.borderBottom = "aqua 3px solid" ;

    })
})

btn.addEventListener('click',function(){
    inputs.forEach((inp) => {
        inp.innerHTML = "";
    })
})




