const navBtn = document.getElementById("nav_button");
const navRefs = document.querySelectorAll("nav a");
const navStatusOpen = 'Меню';
const navStatusClose = 'Закрыть';
navMobileState = -0.99;
navPCState = -6;

const uniboxes = document.getElementsByClassName("unibox");

const unitables = document.getElementsByClassName("unitable");

const fun = document.getElementsByClassName("fun")[0];

const logo = document.querySelector(".stylebox img");

const intro = document.querySelector(".intro");

const clock = document.getElementById('clock');

const nightLbl = document.getElementById('night_lbl');
const nightImg = document.querySelector('#night_lbl img');
nightmode = localStorage.getItem('nightmode') === 'true';

function changeDefaultOpacity(opacity)
{
    document.documentElement.style.setProperty('--default_opacity', opacity);
}

function changeMaxOpacity(opacity)
{
    document.documentElement.style.setProperty('--max_opacity', opacity);
}

function changeDefaultSlide(slide)
{
    document.documentElement.style.setProperty('--default_slide', slide);
}

function switchNav()
{
    document.documentElement.style.setProperty('--nav_mobile_hidden', navMobileState);
    document.documentElement.style.setProperty('--nav_pc_hidden', navPCState)
}

function switchNavState()
{
    switch (navMobileState)
    {
        case 0:
            navMobileState = -0.99;
            navBtn.textContent = navStatusOpen;
            break;
        default:
            navMobileState = 0;
            navBtn.textContent = navStatusClose;
            break;
    }
    
    switch (navPCState)
    {
        case 0:
            navPCState = -6;
            navBtn.textContent = navStatusOpen;
            break;
        default:
            navPCState = 0;
            navBtn.textContent = navStatusClose;
            break;
    }
}

function pseudoSPA()
{
    logo.style.animationName = "rotateFull";
    logo.style.animationIterationCount = "infinite";
    logo.style.animationDuration = "0.8s";
    logo.style.animationDirection = "forwards";
    logo.style.animationPlayState = "running";

    intro.style.animationName = "zero_opacity";
    intro.style.animationPlayState = "running";

    for (const unibox of uniboxes)
    {
        unibox.style.animationName = "zero_opacity";
        unibox.style.animationPlayState = "running";       
    };

    for (const unitable of unitables)
    {
        unitable.style.animationName = "zero_opacity";
        unitable.style.animationPlayState = "running";       
    };

    fun.style.animationName = "zero_opacity";
    fun.style.animationPlayState = "running";    
    console.log("pseudo");
}

async function fixDate(date) 
{
    strdate = `${date}`;
    return strdate.length == 1 ? `0${strdate}` : strdate;
}

async function clockUpdate()
{
    const today = new Date();
    datetime = `${await fixDate(today.getHours())}:${await fixDate(today.getMinutes())}:${await fixDate(today.getSeconds())}`;
    clock.textContent = datetime;
    setTimeout(clockUpdate, 1000);
}

function switchColor(oldc, newc)
{
	document.documentElement.style.setProperty(oldc, getComputedStyle(document.documentElement).getPropertyValue(newc));
}

function colorMode()
{
    const colors = ['prime_color', 'body_bg_color', 'main_bg_color', 'stylebox_bg_color1', 'stylebox_bg_color2', 
        'h1_color', 'blockquote_bg_color', 'section_bg_color1', 'section_bg_color2', 'a_color', 'footer_bg_color1',
        'footer_bg_color2', 'hello_lbl_bg_color1', 'hello_lbl_bg_color2', 'signup_bg_color1', 'signup_bg_color2',
        'group_bg_color', 'schedule_btn_bg_color'];

    if (nightmode)
    {
        colors.forEach(color => {
            switchColor(`--${color}`, `--NIGHT_${color}`);
        });

        nightImg.src = '../media/images/nightmode.webp';
        nightImg.alt = 'Дневная тема';
        nightImg.title = 'Дневная тема';
    }
    else
    {
        colors.forEach(color => {
            switchColor(`--${color}`, `--LIGHT_${color}`);
        });
        
        nightImg.src = '../media/images/lightmode.webp';
        nightImg.alt = 'Ночная тема';
        nightImg.title = 'Ночная тема';
    }
}

navBtn.addEventListener('click', switchNavState);
navBtn.addEventListener('click', switchNav);

navRefs.forEach(a => a.addEventListener('click', pseudoSPA))

setTimeout(() => changeDefaultOpacity(1), 1800);
setTimeout(() => changeDefaultSlide(0), 1800);

colorMode(); 
nightLbl.addEventListener('click', function(){
    nightmode = !nightmode;
    colorMode();
    localStorage.setItem('nightmode', nightmode);
})

clockUpdate();
