// `https://s3-us-west-2.amazonaws.com/s.cdpn.io/162656/${weather[0]["icon"]}.svg`
// api.openweathermap.org/data/2.5/weather?q=tehran&appid=edc228562ac0a8aa3116d41c0687cf56&units=metric
let button = document.querySelector("button");
let input = document.querySelector("input");
let container = document.querySelector(".container");

const apiKey = "edc228562ac0a8aa3116d41c0687cf56";

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        search(event);
    }
});

button.addEventListener("click" , search);

function search(event){
    event.preventDefault()

    const ul = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${apiKey}&units=metric`;
    fetch(ul)
            .then(response => response.json())
            .then(data => {
                // console.log(data)
                const { main, name, sys, weather } = data;
                const icon = `https://s3-us-west-2.amazonaws.com/s.cdpn.io/162656/${weather[0]["icon"]}.svg`
                const text = 
                `<div class="name">${name} ${sys.country}</div>
                <div class="number">${Math.floor(main.temp)}</div>
                <img src="${icon}" alt="city">
                <div class="noe">${weather[0]["description"]}</div>`;
                let div = document.createElement("div");
                div.innerHTML = text;
                div.classList.add("cities");
                container.appendChild(div);
            })
            .catch(() => {
            document.querySelector("span").innerText = "Search for a valid city";
        })
        input.value = "";
}