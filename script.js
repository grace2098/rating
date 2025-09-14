const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2');
const btn3 = document.querySelector('#btn3');
const btn4 = document.querySelector('#btn4');
const btn5 = document.querySelector('#btn5');
const submit = document.querySelector('#submitbtn');
const card2 = document.querySelector('.card2');
const card1 = document.querySelector('.card1');
const rating = document.querySelector('.rating');

submit.addEventListener('click', function(e){
    e.preventDefault();
})
let ratingSet = null;
btn1.addEventListener('click', function(){
    ratingSet = 1;
});
btn2.addEventListener('click', function(){
     ratingSet = 2;
});
btn3.addEventListener('click', function(){
    ratingSet = 3;
});
btn4.addEventListener('click', function(){
    ratingSet = 4;
});
btn5.addEventListener('click', function(){
    ratingSet = 5;
});

submit.addEventListener('click', function(){
    if(ratingSet!==null){
        card2.style.display = 'flex';
        card1.style.display = 'none';
        rating.innerText = 'You selected '+ ratingSet + ' out of 5' 
    };
});

