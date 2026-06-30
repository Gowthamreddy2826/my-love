*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{

overflow-y:auto;
min-height:100vh;

font-family:Poppins;

display:flex;
justify-content:center;
align-items:center;

background:linear-gradient(180deg,#020111,#191970,#401f71);

position:relative;

}

/* STARS */

.stars{

position:absolute;
width:100%;
height:100%;

background-image:

radial-gradient(white 1px,transparent 1px);

background-size:45px 45px;

animation:twinkle 4s linear infinite;

opacity:.8;

}

@keyframes twinkle{

50%{

opacity:.3;

}

}

/* MOON */

.moon{

position:absolute;

top:60px;
right:80px;

width:120px;
height:120px;

border-radius:50%;

background:white;

box-shadow:

0 0 30px white,

0 0 80px white;

}

/* GLASS CARD */

.glass{

width:650px;

padding:60px;

background:rgba(255,255,255,.12);

backdrop-filter:blur(15px);

border-radius:25px;

border:1px solid rgba(255,255,255,.2);

text-align:center;

color:white;

z-index:5;

}

h1{

font-family:Great Vibes;

font-size:72px;

margin-bottom:20px;

}

h2{

font-weight:300;

margin-bottom:25px;

}

p{

font-size:18px;

line-height:1.8;

margin-bottom:40px;

}

/* HEART BUTTON */

#heartBtn{

width:180px;
height:170px;

border:none;

cursor:pointer;

background:#ff3366;

color:white;

font-size:24px;

display:flex;
flex-direction:column;

justify-content:center;
align-items:center;

margin:auto;

clip-path:path("M90 170 L0 70 A45 45 0 1 1 90 35 A45 45 0 1 1 180 70 Z");

transition:.4s;

box-shadow:

0 0 30px #ff3366,

0 0 70px #ff3366;

}

#heartBtn:hover{

transform:scale(1.1);

box-shadow:

0 0 40px hotpink,

0 0 90px hotpink;

}

#heartBtn span{

font-size:20px;

margin-top:10px;

}

/* FLOATING HEARTS */

.heart{

position:absolute;

font-size:20px;

animation:float linear forwards;

opacity:.9;

}

@keyframes float{

0%{

transform:translateY(100vh) scale(.4);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translateY(-120px) scale(1.2);

opacity:0;

}

}

/* MOBILE */

@media(max-width:768px){

.glass{

width:90%;
padding:30px;

}

h1{

font-size:52px;

}

#heartBtn{

transform:scale(.8);

}

}
/* =========================
INTRO SCREEN
========================= */

#intro{

position:fixed;
inset:0;

display:flex;
justify-content:center;
align-items:center;

z-index:50;

background:radial-gradient(ellipse at center,#191970 0%,#020111 100%);

animation:introOut .9s ease forwards;
animation-delay:3.6s;

}

#intro .overlay{

position:absolute;
inset:0;

background:radial-gradient(circle at 50% 40%,rgba(255,51,102,.08),transparent 60%);

}

.introContent{

position:relative;
text-align:center;
color:white;

padding:0 20px;

}

.introContent h1{

font-size:64px;
opacity:0;

animation:fadeUp 1.1s ease forwards;

}

.introContent h2{

font-family:"Great Vibes",cursive;
font-weight:400;
font-size:38px;

margin-top:18px;

opacity:0;

animation:fadeUp 1.1s ease forwards;
animation-delay:.7s;

}

.introContent p{

font-size:16px;
letter-spacing:.5px;

opacity:0;

margin-top:14px;

animation:fadeUp 1.1s ease forwards;
animation-delay:1.4s;

}

@keyframes fadeUp{

from{
opacity:0;
transform:translateY(18px);
}

to{
opacity:1;
transform:translateY(0);
}

}

@keyframes introOut{

to{
opacity:0;
visibility:hidden;
pointer-events:none;
}

}

/* =========================
LANDING
========================= */

#landing{

opacity:0;

animation:fadeUp 1.2s ease forwards;
animation-delay:4s;

padding:40px 16px;

}

/* =========================
MODALS (Proposal + Letter)
========================= */

.modal{

position:fixed;
inset:0;

display:flex;
justify-content:center;
align-items:center;

background:rgba(2,1,17,.78);
backdrop-filter:blur(6px);

opacity:0;
visibility:hidden;
pointer-events:none;

transition:opacity .5s ease;

z-index:100;

padding:20px;

}

.modal.show{

opacity:1;
visibility:visible;
pointer-events:auto;

}

.modalCard{

width:480px;
max-width:100%;

padding:50px 40px;

background:rgba(255,255,255,.1);
backdrop-filter:blur(18px);

border-radius:24px;
border:1px solid rgba(255,255,255,.22);

text-align:center;
color:white;

transform:scale(.85);

transition:transform .5s cubic-bezier(.34,1.56,.64,1);

}

.modal.show .modalCard{

transform:scale(1);

}

.modalCard h1{

font-size:56px;
margin-bottom:10px;

}

.modalCard h2{

font-family:"Great Vibes",cursive;
font-weight:400;
font-size:34px;
line-height:1.4;

margin-bottom:36px;

}

.buttonRow{

display:flex;
justify-content:center;
gap:24px;

flex-wrap:wrap;

}

.buttonRow button{

padding:14px 30px;

border:none;
border-radius:50px;

font-size:16px;
font-weight:600;

cursor:pointer;

transition:.3s;

}

#yesBtn{

background:#ff3366;
color:white;

box-shadow:0 0 25px rgba(255,51,102,.6);

}

#yesBtn:hover{

transform:scale(1.08);
box-shadow:0 0 35px hotpink;

}

#noBtn{

background:transparent;
color:white;

border:1px solid rgba(255,255,255,.4);

position:relative;

}

/* =========================
LETTER
========================= */

.letter{

width:650px;
max-width:100%;

max-height:85vh;
overflow-y:auto;

padding:55px 50px;

background:rgba(255,255,255,.1);
backdrop-filter:blur(18px);

border-radius:24px;
border:1px solid rgba(255,255,255,.22);

text-align:center;
color:white;

transform:scale(.9);

transition:transform .5s cubic-bezier(.34,1.56,.64,1);

}

.modal.show .letter{

transform:scale(1);

}

.letter h1{

font-family:"Great Vibes",cursive;
font-weight:400;
font-size:46px;

margin-bottom:30px;

color:#ffb3c6;

text-shadow:0 0 20px rgba(255,51,102,.5);

}

#letterText{

text-align:left;

}

.letterPara{

font-size:16.5px;
line-height:1.9;

margin-bottom:22px;

opacity:0;
transform:translateY(14px);

transition:opacity .9s ease,transform .9s ease;

}

.letterPara.reveal{

opacity:1;
transform:translateY(0);

}

.letterFinal{

font-family:"Great Vibes",cursive;
font-weight:400;
font-size:44px;

text-align:center;

margin-top:10px;
margin-bottom:10px;

color:#ff8fa3;

text-shadow:0 0 25px rgba(255,51,102,.65);

opacity:0;
transform:scale(.8);

transition:opacity 1s ease,transform 1s cubic-bezier(.34,1.56,.64,1);

}

.letterFinal.reveal{

opacity:1;
transform:scale(1);

}

#closeLetter{

margin-top:30px;

padding:14px 34px;

border:none;
border-radius:50px;

background:#ff3366;
color:white;

font-size:16px;
font-weight:600;

cursor:pointer;

box-shadow:0 0 25px rgba(255,51,102,.6);

transition:opacity .6s ease,transform .4s ease;

}

#closeLetter:hover{

transform:scale(1.06);

}

.hidden{

opacity:0;
pointer-events:none;

}

/* Heart burst on YES */

.burstHeart{

position:fixed;

font-size:22px;

pointer-events:none;

z-index:200;

animation:burst 1.4s ease-out forwards;

}

@keyframes burst{

to{

transform:translate(var(--bx),var(--by)) scale(.3) rotate(var(--br));
opacity:0;

}

}

/* MOBILE */

@media(max-width:768px){

.letter{

padding:35px 24px;

}

.letterPara{

font-size:15px;

}

.modalCard h2{

font-size:28px;

}

}

/* =========================
FINAL KNEELING PROPOSAL SCENE
========================= */

.kneelScene{

display:flex;
flex-direction:column;
align-items:center;

text-align:center;
color:white;

padding:20px;

max-width:480px;

transform:scale(.9);

transition:transform .6s cubic-bezier(.34,1.56,.64,1);

}

.modal.show .kneelScene{

transform:scale(1);

}

.heartSvg{

width:240px;
height:auto;

filter:drop-shadow(0 0 25px rgba(255,51,102,.4));

}

.bigHeart{

fill:#ff3366;

animation:heartPulse 2.4s ease-in-out infinite;

transform-origin:160px 130px;

}

@keyframes heartPulse{

0%,100%{

transform:scale(1);

}

50%{

transform:scale(1.06);

}

}

.orbitHeart{

animation:orbitSpin 6s linear infinite;

transform-origin:160px 130px;

}

.smallHeart{

fill:#ffb3c6;

opacity:.9;

}

@keyframes orbitSpin{

from{

transform:rotate(0deg) translateY(0);

}

to{

transform:rotate(360deg) translateY(0);

}

}

.sparkle{

fill:#ffe27a;

transform-origin:center;

animation:sparklePulse 1.6s ease-in-out infinite;

}

.s1{ animation-delay:0s; }
.s2{ animation-delay:.4s; }
.s3{ animation-delay:.8s; }

@keyframes sparklePulse{

0%,100%{

opacity:.3;
transform:scale(.7);

}

50%{

opacity:1;
transform:scale(1.15);

}

}

.kneelScene h1{

font-family:"Great Vibes",cursive;
font-weight:400;
font-size:46px;

margin-top:18px;

color:#ffb3c6;

text-shadow:0 0 20px rgba(255,51,102,.5);

}

.kneelSub{

font-size:15.5px;
line-height:1.8;

margin:14px 0 26px;

opacity:.9;

}

#marryYesBtn{

padding:16px 38px;

border:none;
border-radius:50px;

background:#ff3366;
color:white;

font-size:17px;
font-weight:600;

cursor:pointer;

box-shadow:0 0 30px rgba(255,51,102,.65);

transition:.3s;

}

#marryYesBtn:hover{

transform:scale(1.08);
box-shadow:0 0 40px hotpink;

}

#finalMessage{

margin-top:22px;

font-family:"Great Vibes",cursive;
font-size:30px;

color:#ff8fa3;

opacity:0;
transform:translateY(10px);

transition:opacity .8s ease,transform .8s ease;

}

#finalMessage.reveal{

opacity:1;
transform:translateY(0);

}
