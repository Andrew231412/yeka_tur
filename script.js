
// Current language
let currentLanguage='EN';

// Apply translations
function applyLanguage(lang){

const data = lang === 'RU' ? RU : EN;

// Replace all texts
for(let key in data){

const el=document.getElementById(key);

if(el){
el.innerHTML=data[key];
}
}
}

// Switch language
function toggleLanguage(){

currentLanguage =
currentLanguage === 'EN'
? 'RU'
: 'EN';

applyLanguage(currentLanguage);

document.querySelector('.lang-btn').innerHTML =
currentLanguage === 'EN'
? 'Русский'
: 'English';
}

// When page loads
window.onload=()=>{

applyLanguage('EN');

// Birthday banner
const banner=document.getElementById('banner');

if(banner){

setTimeout(()=>{
banner.classList.add('show');
},700);

}
}

// Close popup banner
function closeBanner(){

const banner=document.getElementById('banner');

if(banner){
banner.classList.remove('show');
}
}
