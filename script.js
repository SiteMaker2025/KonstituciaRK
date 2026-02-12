const questions = [
{q:"Когда была принята Конституция РК 1993 г.?",a:["16 декабря 1991 г.","28 января 1993 г.","30 августа 1995 г.","7 марта 1994 г."],c:1},
{q:"Сколько разделов было в Конституции 1993 г.?",a:["2","4","9","21"],c:1},
{q:"Сколько глав было в Конституции 1993 г.?",a:["9","15","21","30"],c:2},
{q:"Основная направленность Конституции 1993 г.:",a:["Развитие армии","Сохранение межнационального согласия","Развитие торговли","Усиление партий"],c:1},
{q:"Государственный язык по Конституции 1993 г.:",a:["Русский","Казахский","Английский","Два языка"],c:1},
{q:"Русский язык получил статус:",a:["Государственного","Международного","Языка межнационального общения","Регионального"],c:2},
{q:"Территория Казахстана по Конституции 1993 г.:",a:["Делимая","Автономная","Целостная и неделимая","Федеративная"],c:2},
{q:"Когда была принята Конституция 1995 г.?",a:["1993 г.","1994 г.","30 августа 1995 г.","1998 г."],c:2},
{q:"Новая Конституция была принята:",a:["Парламентом","Президентом","На референдуме","Судом"],c:2},
{q:"Сколько разделов в Конституции 1995 г.?",a:["4","7","9","12"],c:2},
{q:"Форма правления по Конституции 1995 г.:",a:["Парламентская","Президентская","Монархия","Смешанная"],c:1},
{q:"Президент РК является:",a:["Главой правительства","Главой государства","Главой парламента","Главой суда"],c:1},
{q:"Конституция 1993 г. наделила всех граждан равными правами.",a:["Верно","Неверно"],c:0},
{q:"Русский язык был объявлен государственным.",a:["Верно","Неверно"],c:1},
{q:"Конституция 1995 г. определяет Казахстан как унитарное государство.",a:["Верно","Неверно"],c:0},
{q:"Верховный Совет продолжал работать после 1994 г. без изменений.",a:["Верно","Неверно"],c:1},
{q:"Единственным источником власти является народ.",a:["Верно","Неверно"],c:0}
];

let current=0;
let score=0;
function save(){
localStorage.setItem("quizCurrent",current);
localStorage.setItem("quizScore",score);
}
function load(){
const c=localStorage.getItem("quizCurrent");
const s=localStorage.getItem("quizScore");
const n=localStorage.getItem("quizName");
if(n)document.getElementById("username").value=n;
if(c!==null&&s!==null){
current=parseInt(c);
score=parseInt(s);
if(current<questions.length){showQuiz();showQuestion()}else{showResult()}
}
}
function startQuiz(){
const name=document.getElementById("username").value.trim();
if(!name)return;
localStorage.setItem("quizName",name);
current=0;score=0;save();showQuiz();showQuestion()
}
function showQuiz(){
document.getElementById("inputScreen").classList.remove("active");
document.getElementById("resultScreen").classList.remove("active");
document.getElementById("quizScreen").classList.add("active")
}
function showQuestion(){
save();
const q=questions[current];
document.getElementById("progress").textContent=`Вопрос ${current+1} из ${questions.length}`;
document.getElementById("question").textContent=q.q;
const answers=document.getElementById("answers");
answers.innerHTML="";
q.a.forEach((text,i)=>{
const div=document.createElement("div");
div.className="answer";
div.textContent=text;
div.onclick=()=>selectAnswer(div,i);
answers.appendChild(div)})
}
function selectAnswer(el,i){
const q=questions[current];
const nodes=document.querySelectorAll(".answer");
nodes.forEach(n=>n.onclick=null);
if(i===q.c){el.classList.add("correct");score++}
else{el.classList.add("wrong");nodes[q.c].classList.add("correct")}
current++;save();
setTimeout(()=>{if(current<questions.length){showQuestion()}else{finishQuiz()}},800)
}
function finishQuiz(){
const name=localStorage.getItem("quizName")||"";
let leaders=JSON.parse(localStorage.getItem("quizLeaders")||"[]");
leaders.push({name,score});
leaders.sort((a,b)=>b.score-a.score);
localStorage.setItem("quizLeaders",JSON.stringify(leaders));
showResult()
}
function showResult(){
document.getElementById("quizScreen").classList.remove("active");
document.getElementById("resultScreen").classList.add("active");
const name=localStorage.getItem("quizName")||"";
document.getElementById("resultName").textContent=name;
document.getElementById("resultScore").textContent=`${score} из ${questions.length}`;
showLeaders()
}
function showLeaders(){
const box=document.getElementById("leaders");
box.innerHTML="";
let leaders=JSON.parse(localStorage.getItem("quizLeaders")||"[]");
leaders.forEach(l=>{
const div=document.createElement("div");
div.className="leader";
div.innerHTML=`<span>${l.name}</span><span>${l.score}</span>`;
box.appendChild(div)})
}
function restartQuiz(){
localStorage.removeItem("quizCurrent");
localStorage.removeItem("quizScore");
location.reload()
}
load();