// =========================
// FPC OS v1.0
// Wallet Engine
// =========================

let balance = Number(localStorage.getItem("balance")) || 0;

let history = JSON.parse(localStorage.getItem("history")) || [];

const balanceBox = document.getElementById("balance");
const minuteBox = document.querySelector(".minutes");
const historyBox = document.getElementById("history");

function save(){

localStorage.setItem("balance",balance);

localStorage.setItem("history",JSON.stringify(history));

}

function render(){

balanceBox.innerHTML =
balance.toFixed(1)+" FPC";

minuteBox.innerHTML =
(balance*10).toFixed(0)+" Minutes Available";

historyBox.innerHTML="";

history.forEach(item=>{

historyBox.innerHTML +=

`<div class="item">

<span>${item.title}</span>

<span>${item.coin}</span>

</div>`;

});

save();

}

function earn(title,value){

balance += value;

history.unshift({

title:title,

coin:"+"+value

});

render();

}

function spend(title,value){

if(balance<value){

alert("❌ موجودی کافی نیست.");

return;

}

balance -= value;

history.unshift({

title:title,

coin:"-"+value

});

render();

}

// =========================
// Connect Buttons
// =========================

document.getElementById("mainStudy").addEventListener("click", () => {
    earn("📚 Main Study", 2);
});

document.getElementById("language").addEventListener("click", () => {
    earn("🌍 Language Package", 3);
});

document.getElementById("expert").addEventListener("click", () => {
    earn("🧠 Expert Nurses", 1);
});

document.getElementById("tests").addEventListener("click", () => {
    earn("📝 5 Analytical Tests", 1);
});

document.getElementById("tol").addEventListener("click", () => {
    earn("⏱ 1 Hour TOL", 2);
});

document.getElementById("film").addEventListener("click", () => {
    spend("🎬 Film", 1);
});

document.getElementById("podcast").addEventListener("click", () => {
    spend("🎧 Podcast", 1);
});

document.getElementById("gaming").addEventListener("click", () => {
    spend("🎮 Gaming", 1);
});

document.getElementById("scroll").addEventListener("click", () => {
    spend("📱 Scrolling", 1.5);
});

// اولین نمایش
render();