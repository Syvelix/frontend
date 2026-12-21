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
    if (nightmode)
    {
        switchColor('--prime_color', '--NIGHT_prime_color');

        switchColor('--body_bg_color', '--NIGHT_body_bg_color');

        switchColor('--main_bg_color', '--NIGHT_main_bg_color');

	switchColor('--stylebox_bg_color1', '--NIGHT_stylebox_bg_color1');
        switchColor('--stylebox_bg_color2', '--NIGHT_stylebox_bg_color2');

        switchColor('--h1_color', '--NIGHT_h1_color');
        
        switchColor('--blockquote_bg_color', '--NIGHT_blockquote_bg_color');

	switchColor('--section_bg_color1', '--NIGHT_section_bg_color1');
        switchColor('--section_bg_color2', '--NIGHT_section_bg_color2');

        switchColor('--a_color', '--NIGHT_a_color');

	switchColor('--footer_bg_color1', 'NIGHT_footer_bg_color1');
        switchColor('--footer_bg_color2', 'NIGHT_footer_bg_color2');

        switchColor('--hello_lbl_bg_color1', '--NIGHT_hello_lbl_bg_color1');
        switchColor('--hello_lbl_bg_color2', '--NIGHT_hello_lbl_bg_color2');

        document.documentElement.style.setProperty('--signup_bg_color1', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_signup_bg_color1'));
        document.documentElement.style.setProperty('--signup_bg_color2', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_signup_bg_color2'));

        document.documentElement.style.setProperty('--group_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_group_bg_color'));

	document.documentElement.style.setProperty('--schedule_btn_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--NIGHT_schedule_btn_bg_color'));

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

        document.documentElement.style.setProperty('--schedule_btn_bg_color', getComputedStyle(document.documentElement).getPropertyValue('--LIGHT_schedule_btn_bg_color'));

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
