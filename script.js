/* =========================
Ambient Floating Hearts
========================= */

const heartsLayer = document.getElementById("hearts");

function createHeart(){

  const heart = document.createElement("div");

  heart.className = "heart";

  const emojis = ["❤️","💖","💕","💗","💞"];

  heart.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

  heart.style.left = Math.random()*100+"vw";

  heart.style.fontSize = (20+Math.random()*35)+"px";

  heart.style.animationDuration = (5+Math.random()*5)+"s";

  document.body.appendChild(heart);

  setTimeout(()=>{

    heart.remove();

  },10000);

}

setInterval(createHeart,400);

/* =========================
Heart Burst (celebration)
========================= */

function heartBurst(originX, originY, count = 36){

  const emojis = ["❤️","💖","💕","💗","💞","🥹"];

  for(let i=0;i<count;i++){

    const burst = document.createElement("div");

    burst.className = "burstHeart";

    burst.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    burst.style.left = originX+"px";
    burst.style.top = originY+"px";

    const angle = Math.random()*Math.PI*2;
    const distance = 120 + Math.random()*260;

    burst.style.setProperty("--bx", Math.cos(angle)*distance+"px");
    burst.style.setProperty("--by", Math.sin(angle)*distance+"px");
    burst.style.setProperty("--br", (Math.random()*360)+"deg");

    document.body.appendChild(burst);

    setTimeout(()=>{ burst.remove(); }, 1500);

  }

}

/* =========================
Modal Helpers
========================= */

function openModal(modal){

  modal.classList.add("show");

}

function closeModal(modal){

  modal.classList.remove("show");

}

/* =========================
Click Me -> Proposal
========================= */

const btn = document.getElementById("heartBtn");
const proposalModal = document.getElementById("proposalModal");
const letterModal = document.getElementById("letterModal");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const closeLetterBtn = document.getElementById("closeLetter");

btn.addEventListener("click", ()=>{

  openModal(proposalModal);

});

/* =========================
YES -> Burst + Letter Reveal
========================= */

yesBtn.addEventListener("click", (e)=>{

  heartBurst(e.clientX, e.clientY, 40);

  closeModal(proposalModal);

  setTimeout(()=>{

    openModal(letterModal);

    revealLetter();

  }, 350);

});

/* =========================
NO -> Playfully Dodges
========================= */

function dodge(){

  const card = document.querySelector("#proposalModal .modalCard");
  const cardRect = card.getBoundingClientRect();

  const maxX = cardRect.width - noBtn.offsetWidth - 20;
  const maxY = 40;

  const randX = (Math.random() - 0.5) * maxX;
  const randY = (Math.random() - 0.5) * maxY;

  noBtn.style.position = "relative";
  noBtn.style.transform = `translate(${randX}px, ${randY}px)`;

}

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("click", (e)=>{

  e.preventDefault();

  dodge();

});

/* =========================
Letter Sequential Reveal
========================= */

function revealLetter(){

  const paras = document.querySelectorAll(".letterPara, .letterFinal");

  closeLetterBtn.classList.add("hidden");

  paras.forEach((p, i)=>{

    p.classList.remove("reveal");

    setTimeout(()=>{

      p.classList.add("reveal");

      if(i === paras.length - 1){

        setTimeout(()=>{

          closeLetterBtn.classList.remove("hidden");

        }, 900);

      }

    }, 600 * (i + 1));

  });

}

const finalProposal = document.getElementById("finalProposal");
const marryYesBtn = document.getElementById("marryYesBtn");
const finalMessage = document.getElementById("finalMessage");

closeLetterBtn.addEventListener("click", ()=>{

  closeModal(letterModal);

  setTimeout(()=>{

    openModal(finalProposal);

  }, 350);

});

marryYesBtn.addEventListener("click", (e)=>{

  heartBurst(e.clientX, e.clientY, 60);

  marryYesBtn.classList.add("hidden");

  setTimeout(()=>{

    finalMessage.classList.add("reveal");

  }, 300);

  const burstInterval = setInterval(()=>{

    heartBurst(
      Math.random()*window.innerWidth,
      window.innerHeight + 20,
      6
    );

  }, 350);

  setTimeout(()=>{ clearInterval(burstInterval); }, 4000);

});
