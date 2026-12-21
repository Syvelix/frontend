const about = document.getElementById("about");
const aboutLbl = document.getElementById("about_lbl");

const toLeft = document.getElementById('lft');
const toRight = document.getElementById('rght');
const pfp = document.querySelector('.pretty_img');
const pfpSources = ['../media/images/chujin.webp', '../media/images/giegue.webp', '../media/images/dess.webp'];
const pfpTitles = ['Чуджин', 'Гийги~', 'found.ogg']

function switchPic(side)
{
    curr = pfpSources.indexOf(pfp.getAttribute('src'));

    switch (side)
    {
        case 0:
            if (curr == 0)
            {
                pfp.src = pfpSources[pfpSources.length - 1];
                pfp.title = pfpTitles[pfpTitles.length - 1];
            }
            else
            {
                pfp.src = pfpSources[curr - 1];
                pfp.title = pfpTitles[curr - 1];
            }
            break;
        case 1:
            if (curr == pfpSources.length - 1)
            {
                pfp.src = pfpSources[0];
                pfp.title = pfpTitles[0];
            }
            else
            {
                pfp.src = pfpSources[curr + 1];
                pfp.title = pfpTitles[curr + 1];
            }
            break;
    }
}

function aboutHandler()
{
    about.style.display = about.style.display == "grid" ? "none" : "grid";
    aboutLbl.textContent = about.style.display == "grid" ? "Скрыть биографию" : "Показать биографию";
}

toLeft.addEventListener('mouseover', function(){
    toLeft.src = '../media/images/arrow_left_glow.webp';
    toLeft.style.transform = 'translate(0, -0.2em)';
});
toLeft.addEventListener('mouseout', function(){
    toLeft.src = '../media/images/arrow_left.webp';
    toLeft.style.transform = 'translate(0, 0.2em)';
});
toLeft.addEventListener('click', () => switchPic(0));

toRight.addEventListener('mouseover', function(){
    toRight.src = '../media/images/arrow_right_glow.webp';
    toRight.style.transform = 'translate(0, -0.2em)';
});
toRight.addEventListener('mouseout', function(){
    toRight.src = '../media/images/arrow_right.webp';
    toRight.style.transform = 'translate(0, 0.2em)';
});
toRight.addEventListener('click', () => switchPic(1));

aboutLbl.addEventListener('click', aboutHandler);