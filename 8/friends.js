const friendsUl = document.querySelector('article.unibox ul');
const befriendLbl = document.getElementById('befriend_lbl');
const befriendForm = document.getElementsByClassName('befriend_form')[0];
const befriendInput = document.querySelector('form.befriend_form input');
const befriendSubmit = document.querySelector('form.befriend_form button');

befriendedList = JSON.parse(localStorage.getItem('befriended')) ?? [];

function friendsRestore()
{
    if (befriendedList.length > 0)
    {
        befriendedList.forEach(element => 
        {
            li = document.createElement('li');
            li.innerText = `\nЕщё друг: ${element}`;
            friendsUl.appendChild(li);
        });
    }
}

function befriendFormToggler()
{
    befriendForm.hidden = !befriendForm.hidden;
}

function befriend(name)
{
    befriendedList.push(name);
    localStorage.setItem('befriended', JSON.stringify(befriendedList));
    console.log('befriended');
}

befriendForm.addEventListener('submit', () => befriend(befriendForm.querySelector('input').value.trim()))
window.addEventListener('load', friendsRestore);
befriendLbl.addEventListener('click', befriendFormToggler);