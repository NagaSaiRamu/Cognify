function randomColor(){
    let letters="123456789ABCDEF"
    let color="#"
    for (let i=0;i<6;i++){
        color+=letters[Math.floor(Math.random()*10)]
    }
    return color
}

button=document.querySelector(".btn")
button.addEventListener("click",()=>{
    document.body.style.backgroundColor=randomColor()
})