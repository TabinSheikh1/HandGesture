import {setShape} from "./shapes.js"

export function initUI(){

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

const shape = btn.dataset.shape

setShape(shape)

document.getElementById("shape").innerText =
"Shape : "+shape.toUpperCase()

})

})

}