const colors = ["green", "red", "rgba(133,122,200)", "#f15025"];
const btn = document.getElementById('btn');
const color = document.querySelector('.color') // can i use document.getElementByClassName instead?

btn.addEventListener('click', ()=>{
    // get random number between 0 - 3
    const randomNumber = getRandomNumber();
    console.log(randomNumber);
    
    document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
}) // can i use onclick for the event listener?

 // 16 mins

 function getRandomNumber(){
    return Math.floor (Math.random()*colors.length)
 }