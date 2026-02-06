const Q_num = document.querySelector("header p#count");
const qustion = document.querySelector(".question");
const options=Array.from(document.querySelectorAll('.option span'))
const button=document.querySelector('button');
const bulletsContainer = document.querySelector('.bullets');
const rad=Array.from(document.querySelectorAll('input'));
const question_container=document.querySelector('.question_container');
const total_scor=document.querySelector('.score')
const timer_el =document.querySelector('.timer')
let current_index = 0;
let score=0;
let data=[];
let q_time=30;
let timer;
function remove_checked(){
rad.forEach(el => {
   el.checked = false;
});
}
async function get_data() {
  try {
    let res = await fetch("quiz.json");
     data = await res.json();
    // console.log(options);
    show_qustion(data);
    buld_bullets(data);
    
    
  } catch (err) {
    console.log(err);
  }
  
  
}

function show_qustion(data) {
 if(current_index<data.length){
    Q_num.textContent = `Qustion number: ${current_index+1} | ${data.length}`;
  qustion.textContent = data[current_index].title;

  for(let i=1;i<=4;i++){
    options[i-1].textContent = data[current_index][`answer_${i}`];
 }
 start_timer();

}else{
 finish_quiz();
}
  
}

button.addEventListener('click',()=>{
 count_score(data);
  current_index++; 
   color_bullets(false)
  show_qustion(data);
  remove_checked();
})

 function buld_bullets(data){
    // creat bullets
  for (let i = 0; i < data.length; i++) {
    let div = document.createElement('div');
    div.classList.add('bullet');
    if (i === 0) div.classList.add('active');
    bulletsContainer.appendChild(div);
  }    

}

function color_bullets(isSkipped = false) {
    let bullets = Array.from(document.querySelectorAll('.bullets .bullet'));
    
    if (current_index < bullets.length) {
        if (isSkipped) {
            bullets[current_index].classList.add('skipped');
        } else {
            bullets[current_index].classList.add('active');
        }
    }
}
function count_score(data){
  let R_answer=data[current_index].r_answer;
let checkedRadio = rad.find(el => el.checked)
if (!checkedRadio) return;
  let userAnswerIndex = checkedRadio.value; 
 let the_answer=data[current_index][`answer_${userAnswerIndex}`]
  if (R_answer==the_answer){
    score++; 
  } 
}
function finish_quiz(){
    question_container.style.display='none';
    button.style.display='none';
    timer_el.style.display='none'
    total_scor.style.display='block';
    bulletsContainer.classList.add('middle');
    if(score<=data.length/2){
        total_scor.classList.add('bad');
         total_scor.textContent=`
         You get ${score}/${data.length} thats bad👎
         `;
    }
    else if(score<=data.length/1.25){
        total_scor.classList.add('good');
     total_scor.textContent=`
         You get ${score}/${data.length} thats good👍
         `;
    }
    else{
         total_scor.classList.add('verygood');
      total_scor.textContent=`
         You get ${score}/${data.length} thats exellant🎉
         `;
    }
}
 
function start_timer(){
    clearInterval(timer);
    q_time=30;
    timer_el.textContent=`Timer: ${q_time}`;
   
    timer=setInterval(()=>{
        q_time--;
        timer_el.textContent=`Timer: ${q_time}`;
         if (q_time === 0) {
      clearInterval(timer);
      go_next_question(); 
    }
    },1000)
}
function go_next_question(){
    color_bullets(true);
    count_score(data);
    current_index++;
    show_qustion(data);
    remove_checked();
}
get_data()
