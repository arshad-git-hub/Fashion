const cart_btn = document.getElementById('cart');
const ham_open = document.getElementById('hm-open');
// const ham_close = document.getElementById('hm-close');
const ham_menu = document.getElementById('nav-list');

// cart_btn.addEventListener('mouseover', () => {
//     cart_btn.classList.add('active')
// })
// cart_btn.addEventListener('mouseout', () => {
//     cart_btn.classList.remove('active')
// })

// ham_close.addEventListener('click', () => {
    //     ham_menu.classList.remove('active');
    // })

ham_open.addEventListener('click', () => {
    ham_menu.classList.toggle('active');
})

var Main = document.getElementById('main-img');
var Small = document.getElementsByClassName('small-img');
        
Small[0].onlick = function(){
    Main.src = Small[0].src;
}
Small[1].onlick = function(){
    Main.src = Small[1].src;
}
Small[2].onlick = function(){
    Main.src = Small[2].src;
}
Small[3].onlick = function(){
    Main.src = Small[3].src;
}
