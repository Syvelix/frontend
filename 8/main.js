const feedLbl = document.getElementById("feedback_lbl");
const feedback = document.getElementById("feedback_form");

const pompySong = document.querySelector("audio");

const helloPopUp = document.getElementById("hello_popup");
const helloLbl = document.getElementById("hello_lbl");

function toggler(item)
{
    item.hidden = !item.hidden;
}

async function playSong()
{
    while (true)
    {
        isPlaySong = getComputedStyle(document.querySelector(".fun img")).getPropertyValue("--play_song").trim();
        if (isPlaySong != "0")
        {
            if (!pompySong.muted)
            {
                pompySong.play();
            }
            
        }
        else 
        {
            pompySong.pause();
        }
        await new Promise(res => setTimeout(res, 200));
    }
}

playSong();
feedLbl.addEventListener('click', () => toggler(feedback));
helloLbl.addEventListener('click', () => toggler(helloPopUp));