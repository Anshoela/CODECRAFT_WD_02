let seconds = 0;
let minutes = 0;
let hours = 0;
let lapCount = 1;
let timer = null ;

function updateDisplay()
{
    let h = String(hours).padStart(2,'0');
    let m = String (minutes).padStart(2,'0');
    let s = String(seconds).padStart(2,'0');

    document.getElementById("display").textContent = h + ":"+ m + ":" + s;

}

function start(){
    if(timer !==null) return;

    timer = setInterval(function () {
        seconds++;

        if(seconds == 60){
            seconds = 0;
            minutes++;
        }

        if(minutes == 60){
            minutes=0;
            hours++;
        }

        updateDisplay();
    },1000);
}

function pause(){
    clearInterval(timer);
    timer=null;
}

function reset ()
{
    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes= 0;
    hours = 0 ; 

    document.getElementById("laps").innerHTML = "";
    lapCount = 1;

    updateDisplay();
}

function lap()
{
    if(timer == null )
        return ;
    {
        let lapTime = document.getElementById("display").textContent;
       
        let lapItem = document.createElement("div");
        lapItem.className = "lap-item";
        lapItem.textContent = "Lap" + lapCount + " - " + lapTime;

        document.getElementById("laps").appendChild(lapItem);

        lapCount++;
    }
}