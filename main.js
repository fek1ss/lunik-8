const playButton = document.getElementById("playButton")
const videoContainer = document.getElementById("videoContainer")
const video = document.getElementById("video")

playButton.addEventListener("click", () => {
    videoContainer.classList.remove("hidden")
    playButton.style.display = "none"
    video.play()
})

/* HEARTS GENERATOR */

const heartsContainer = document.querySelector(".hearts")

function createHeart(){

    const heart = document.createElement("div")
    heart.classList.add("heart")
    heart.innerHTML = "❤"

    heart.style.left = Math.random() * 100 + "vw"

    // Проверяем размер экрана
    if(window.innerWidth <= 768){
        // телефоны
        heart.style.fontSize = (40 + Math.random()*60) + "px"
    }else{
        // компьютеры
        heart.style.fontSize = (12 + Math.random()*25) + "px"
    }

    heart.style.animationDuration = (6 + Math.random()*6) + "s"
    heart.style.transform = `rotate(${Math.random()*360}deg)`

    heartsContainer.appendChild(heart)

    setTimeout(()=>{
        heart.remove()
    },12000)

}

setInterval(createHeart, 350)
