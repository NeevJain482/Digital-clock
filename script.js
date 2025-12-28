const $ = (el) => document.getElementById(el);

function setTime(){
    const time = new Date().toTimeString();
    $("time").innerText = time.slice(0,time.indexOf(" "));    
}

setInterval(() => {
    setTime()
}, 1000);