// canvas: stars + falling petals/hearts
(function(){var c=document.getElementById('cv'),x=c.getContext('2d'),P=[],S=[],W,H;
function r(){W=c.width=innerWidth;H=c.height=innerHeight;S=[];for(var i=0;i<90;i++)S.push([Math.random()*W,Math.random()*H*.6,Math.random()*1.3+.3,Math.random()*6]);P=[];for(var j=0;j<22;j++)P.push(np(true))}
function np(a){return{x:Math.random()*W,y:a?Math.random()*H:-20,s:Math.random()*10+7,v:Math.random()*.6+.3,w:Math.random()*2,h:Math.random()<.5}}
r();addEventListener('resize',r);
function f(t){x.clearRect(0,0,W,H);S.forEach(function(s){x.globalAlpha=.3+.7*Math.abs(Math.sin(t/1100+s[3]));x.fillStyle='#fff';x.beginPath();x.arc(s[0],s[1],s[2],0,7);x.fill()});
x.globalAlpha=.8;P.forEach(function(p,i){p.y+=p.v;p.x+=Math.sin(t/900+p.w)*.5;if(p.y>H+20)P[i]=np();x.font=p.s+'px serif';x.fillText(p.h?'♥':'✿',p.x,p.y);});
x.fillStyle='#ffb3ca';requestAnimationFrame(f)}
x.fillStyle='#ffb3ca';requestAnimationFrame(f)})();
// 3D tilt
var pol=document.getElementById('pol'),sc=document.getElementById('sc');
function tilt(e){var b=sc.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5;pol.style.transform='rotateY('+px*28+'deg) rotateX('+(-py*28)+'deg)'}
sc.addEventListener('pointermove',tilt);sc.addEventListener('pointerleave',function(){pol.style.transform=''});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;pol.style.transform='rotateY('+Math.max(-25,Math.min(25,e.gamma))*.9+'deg) rotateX('+Math.max(-25,Math.min(25,(e.beta-45)))*-.7+'deg)'});
// flip cards
document.querySelectorAll('.card').forEach(function(c){c.onclick=function(){c.classList.toggle('f')};c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('f')}}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.15});
document.querySelectorAll('section').forEach(function(s){io.observe(s)});
// audio
var a=document.getElementById('a'),pb=document.getElementById('pb'),sk=document.getElementById('sk'),pl=document.getElementById('pl');
a.onplay=function(){pl.classList.add('on');pb.textContent='❚❚'};
a.onpause=function(){pl.classList.remove('on');pb.textContent='▶'};
a.ontimeupdate=function(){if(a.duration)sk.value=a.currentTime/a.duration*100};
sk.oninput=function(){if(a.duration)a.currentTime=sk.value/100*a.duration};
pb.onclick=function(){a.paused?a.play().catch(function(){}):a.pause()};
// envelope
var ov=document.getElementById('ov');
document.getElementById('envw').onclick=function(){if(ov.classList.contains('open'))return;ov.classList.add('open');a.play().catch(function(){});setTimeout(function(){ov.classList.add('gone')},1700)};
