const feedLbl = document.getElementById("feedback_lbl");
const feedback = document.getElementById("feedback_form");

const pompySong = document.querySelector("audio");

function fbToggle()
{
    feedback.hidden = !feedback.hidden;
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
feedLbl.addEventListener('click', fbToggle);