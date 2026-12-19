const blockLbls = document.querySelectorAll('.sidebar ol li label');
const blocks = document.getElementsByClassName('ai_perks');

Array.from(blocks).forEach(block1 =>
{
    block1.style.display = 'grid';
});

function blockToggler(block)
{
    block.style.display = block.style.display == 'grid' ? 'none' : 'grid';
}

blockLbls.forEach((blockLbl, i) => {
    blockLbl.addEventListener('click', () => blockToggler(blocks[i]));
});
