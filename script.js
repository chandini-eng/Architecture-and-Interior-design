const btn = document.getElementById("btn1");
const login = document.getElementById("login");
const menubtn = document.getElementById("menubtn");
const lists = document.getElementById("lists");
const cross = document.getElementById("cross");


btn.addEventListener('click', ()=>{
    login.classList.toggle('active');
})

cross.addEventListener('click', ()=>{
    login.classList.remove('active');
})

menubtn.addEventListener('click', ()=>{
    lists.classList.toggle('open');
})

lists.addEventListener('click', ()=>{
    lists.classList.remove('open');
})