const gameIcons = document.querySelectorAll('#games ul li img');
const bigIcon = document.querySelector('#games img[alt="Большая иконка"]');

function changeBigIcon(self)
{
    bigIcon.hidden = false;
    bigIcon.src= self.src;
    bigIcon.width = self.width * 3;
    bigIcon.height = self.height * 3;
}

gameIcons.forEach(icon => {
    icon.addEventListener('click', () => changeBigIcon(icon));
});