/* Marie Monroe look for the Saved by the Brain course pages */
(function(){
var F="@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');@font-face{font-family:Limelight;src:url(https://quantummarie.com/fonts/limelight.woff2) format('woff2');font-display:swap}";
var A='.SIO-course__app',T=A+' h2.SIO-course__title:not(#z):not(#y)';
var P=F+"html{--THEME-background:#FBF6EC!important;--THEME-sidebar-background:#fff!important;--THEME-block-background:#fff!important;--THEME-header-background:#2A1248!important;--THEME-header-text:#FBF6EC!important;--THEME-primary:#2A1248!important;--THEME-secondary:#4A2380!important;--THEME-hover-secondary:rgba(74,35,128,.85)!important;--THEME-hover-primary:rgba(42,18,72,.85)!important;--THEME-hover-header-text:#E5B94E!important}"
+A+","+A+" *:not(svg):not(svg *){font-family:Montserrat,sans-serif!important}"
+A+">nav{border:0!important;background:repeating-conic-gradient(from 0deg at 50% 260%,#371860 0 7.5deg,#2A1248 7.5deg 15deg)!important}"
+T+","+T+" *{font-family:Limelight,serif!important;font-weight:400!important;font-size:25px!important;line-height:1.15!important;color:#2A1248!important;white-space:normal!important}"
+A+" .SIO-course__progress-bar>div{height:8px!important;background:#EFE6F8!important}"
+A+" .SIO-course__button--primary:not(.SIO-course__button--manage-themes){background:#E5B94E!important;color:#2A1248!important;border-radius:999px!important;font-weight:700!important;border:0!important}"
+A+" .SIO-course__button--primary:not(.SIO-course__button--manage-themes) *{color:#2A1248!important}"
+A+" .SIO-course__button--secondary{border-radius:999px!important}"
+A+" .SIO-course-modules-list__module-container--completed>div:first-child svg:first-of-type{color:#C9982B}";
var L=F+"#app *:not(i):not(svg){font-family:Montserrat,sans-serif!important}#app .mmh,#app .mmh *{font-family:Limelight,serif!important;font-weight:400!important;color:#2A1248!important;font-size:34px!important;line-height:1.2!important}#app .mmt,#app .mmt *{font-family:Limelight,serif!important;font-weight:400!important;color:#2A1248!important;line-height:1.2!important}#app .mml,#app .mml *{color:#4A2380!important}@media(max-width:600px){#app .mmt,#app .mmt *{font-size:31px!important}#app .mmh,#app .mmh *{font-size:28px!important}}";
function add(d,c){if(!d.getElementById('mm-look')){var s=d.createElement('style');s.id='mm-look';s.textContent=c;(d.head||d.documentElement).appendChild(s)}}
function run(){add(document,P);
 [].forEach.call(document.querySelectorAll('iframe'),function(f){var d;try{d=f.contentDocument}catch(e){}
  if(!d||!d.querySelector('#app'))return;add(d,L);
  [].forEach.call(d.querySelectorAll('#app *'),function(e){var t=e.textContent.trim();if(!t||t.length>140||e.closest('.mmh,.mmt,.mml'))return;
   if(t.length<90&&/^(Lecture|Lesson|Day) \d+\s*:/.test(t)){e.classList.add('mmh');return}
   if(/^(Lecture|Lesson|Day) \d+$/.test(t)){e.classList.add('mml');return}
   if(/^(H[1-6]|P|DIV)$/.test(e.tagName)&&!e.querySelector('div,p,h1,h2,h3,h4,h5,h6,iframe,img,button,a')){var m=parseFloat(d.defaultView.getComputedStyle(e).fontSize);[].forEach.call(e.querySelectorAll('*'),function(k){m=Math.max(m,parseFloat(d.defaultView.getComputedStyle(k).fontSize))});if(m>=28)e.classList.add('mmt')}});
  [].forEach.call(d.querySelectorAll('#app img'),function(i){if(i.complete&&!i.naturalWidth&&i.getAttribute('src'))i.style.display='none'})})}
run();setInterval(run,800);
})();
