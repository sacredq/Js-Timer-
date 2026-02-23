// buttons const
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
// time-fields
const hours = document.getElementById("hours");
const min = document.getElementById("min");
const sec = document.getElementById("sec");
// update style-time 00/06 for ex
let h = 0, m = 0, s = 0;

function upDateTime(){
    hours.value = h < 10 ? "0" + h : h;
    min.value = m < 10 ? "0" + m : m;
    sec.value = s < 10 ? "0" + s : s; 
}
upDateTime(h, m, s);
// reset all
reset.addEventListener("click", function(){
    h = 0;
    m = 0;
    s = 0;
    upDateTime(h, m, s);
});

// click-outclick input-fields
const fields = document.querySelectorAll("input");
fields.forEach(field => {
    field.addEventListener("focus", function(){
        field.value = "";
    })
    field.addEventListener("blur", function(){
        let currentValue = field.value;
        if(field.value == ""){
            field.value = "00";
        } else{
            field.value = currentValue;
        }

        h = Number(hours.value) || 0;
        m = Number(min.value) || 0;
        s = Number(sec.value) || 0;
        upDateTime(h, m, s);
    })
});
// timer function
let timerInterval = null;
upDateTime();
function timer(){
    if(h < 0|| m < 0 || s < 0){
        alert("Enter The time more than 0 hour/min/sec!");
        h = 0; m = 0; s = 0;
    }

    if(s >= 60){
        let mPlus = Math.trunc(s/60);
        s = s % 60;
        m += mPlus;
    } 
    if(m >= 60){
        let hPlus = Math.trunc(m/60);
        m = m % 60;
        h += hPlus;
    }

    if(s > 0){
        s--;
    } else if(m > 0){
        s = 59; 
        m--;
    } else if(h > 0){
        s = 59;
        m = 59;
        h--;
    }

    if(h === 0 && m === 0 & s === 0){
        clearInterval(timerInterval);
        timerInterval = null;
    }
    upDateTime(h, m, s);
}

// start timer
start.addEventListener("click", function start(){
    if(timerInterval != null){
        return;
    }
    if(hours.value === "00" && min.value === "00" && sec.value === "00"){
        alert("Pls, Enter the time");
    }else{
        timerInterval = setInterval(timer, 1000);
    }
});

//stop timer
stop.addEventListener("click", function(){
    clearInterval(timerInterval);
    timerInterval = null;
});

