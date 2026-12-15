const about = document.getElementById("about");
const aboutLbl = document.getElementById("about_lbl");

function aboutHandler()
{
    about.style.display = about.style.display == "grid" ? "none" : "grid";
    aboutLbl.textContent = about.style.display == "grid" ? "Скрыть биографию" : "Показать биографию";
}

aboutLbl.addEventListener('click', aboutHandler);