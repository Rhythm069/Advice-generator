const adviceURL = "https://api.adviceslip.com/advice";
const id = document.querySelector(".id");
const advice = document.querySelector(".advice");
const gen = document.querySelector(".gen");
gen.addEventListener("click", getAdvice)
async function getAdvice() {
    try {
        const response = await fetch(adviceURL,{method: "GET"})
        const data = await response.json()

        id.textContent = data.slip.id
        advice.textContent = data.slip.advice
    } catch (err){
        console.log("Error occurred")
        console.log(err)
    }
}
getAdvice()