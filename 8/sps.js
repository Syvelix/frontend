const blockLbls = document.querySelectorAll('.sidebar ol li label');
const blocks = document.getElementsByClassName('ai_perks');

function blockToggler(block)
{
    block.style.display = block.style.display == 'grid' ? 'none' : 'grid';
}

blockLbls.forEach((blockLbl, i) => {
    blockLbl.addEventListener('click', () => blockToggler(blocks[i]));
});
