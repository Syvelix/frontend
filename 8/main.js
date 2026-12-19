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

function formValidator(event)
{
    const feedItems = document.querySelectorAll("#feedback_form *");
    const nameInput = feedItems[0];
    const nameError = feedItems[1];
    const subjectInput = feedItems[3];
    const subjectError = feedItems[4];
    const messageTA = feedItems[5];
    const messageError = feedItems[6];

    const forbiddenNames = ["sigmasignal", "syvelix"];

    let isValid = true;

    if (nameInput.value.length < 2)
    {
        nameError.textContent = "Введите как минимум 2 символа";
        isValid = false;
    }
    else if (forbiddenNames.includes(nameInput.value.toLowerCase()))
    {
        nameError.style.display = 'block';
        nameError.textContent = "Это МОЁ имя";
        isValid = false;
    }
    else
    {
        nameError.textContent = "";
        nameError.style.display = 'none';
    }

    if (subjectInput.value.length < 3)
    {
        subjectError.style.display = 'block';
        subjectError.textContent = "Введите как минимум 3 символа";
        isValid = false;
    }
    else
    {
        subjectError.textContent = "";
        subjectError.style.display = 'none';
    }

    if (messageTA.value.length < 20)
    {
        messageError.style.display = 'block';
        messageError.textContent = "Введите как минимум 20 символов";
        isValid = false;
    }
    else
    {
        messageError.textContent = "";
        messageError.style.display = 'none';
    }

    if (!isValid)
    {
        event.preventDefault();
    }
}

feedback.addEventListener('submit', formValidator);

playSong();
feedLbl.addEventListener('click', () => toggler(feedback));
helloLbl.addEventListener('click', () => toggler(helloPopUp));