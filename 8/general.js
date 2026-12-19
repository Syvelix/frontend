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

function colorMode()
{
    if (nightmode)
    {
        document.documentElement.style.setProperty('--prime_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_prime_color'));

        document.documentElement.style.setProperty('--body_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_body_bg_color'));

        document.documentElement.style.setProperty('--main_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_main_bg_color'));

        document.documentElement.style.setProperty('--stylebox_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_stylebox_bg_color1'));
        document.documentElement.style.setProperty('--stylebox_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_stylebox_bg_color2'));

        document.documentElement.style.setProperty('--h1_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_h1_color'));

        document.documentElement.style.setProperty('--blockquote_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_blockquote_bg_color'));

        document.documentElement.style.setProperty('--section_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_stection_bg_color1'));
        document.documentElement.style.setProperty('--section_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_section_bg_color2'));

        document.documentElement.style.setProperty('--a_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_a_color'));

        document.documentElement.style.setProperty('--footer_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_footer_bg_color1'));
        document.documentElement.style.setProperty('--footer_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_footer_bg_color2'));

        document.documentElement.style.setProperty('--hello_lbl_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_hello_lbl_bg_color1'));
        document.documentElement.style.setProperty('--hello_lbl_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_hello_lbl_bg_color2'));

        document.documentElement.style.setProperty('--signup_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_signup_bg_color1'));
        document.documentElement.style.setProperty('--signup_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_signup_bg_color2'));

        document.documentElement.style.setProperty('--group_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_group_bg_color'));

        nightImg.src = '../media/images/nightmode.webp';
        nightImg.alt = 'Дневная тема';
        nightImg.title = 'Дневная тема';
    }
    else
    {
        document.documentElement.style.setProperty('--prime_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_prime_color'));

        document.documentElement.style.setProperty('--body_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_body_bg_color'));

        document.documentElement.style.setProperty('--main_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_main_bg_color'));

        document.documentElement.style.setProperty('--stylebox_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_stylebox_bg_color1'));
        document.documentElement.style.setProperty('--stylebox_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_stylebox_bg_color2'));

        document.documentElement.style.setProperty('--h1_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_h1_color'));

        document.documentElement.style.setProperty('--blockquote_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_blockquote_bg_color'));

        document.documentElement.style.setProperty('--section_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_stection_bg_color1'));
        document.documentElement.style.setProperty('--section_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_section_bg_color2'));

        document.documentElement.style.setProperty('--a_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_a_color'));

        document.documentElement.style.setProperty('--footer_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_footer_bg_color1'));
        document.documentElement.style.setProperty('--footer_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_footer_bg_color2'));

        document.documentElement.style.setProperty('--hello_lbl_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_hello_lbl_bg_color1'));
        document.documentElement.style.setProperty('--hello_lbl_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_hello_lbl_bg_color2'));

        document.documentElement.style.setProperty('--signup_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_signup_bg_color1'));
        document.documentElement.style.setProperty('--signup_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_signup_bg_color2'));

        document.documentElement.style.setProperty('--group_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_group_bg_color'));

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