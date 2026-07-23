const loadingText=document.getElementById("loadingText");

const lines=[
"Initializing Memory Vault...",
"Collecting Memories...",
"Loading Adventures...",
"Loading Laughter...",
"Done."
];
let current=0;
function loading(){
    loadingText.textContent=lines[current];
    current++;
    if(current<lines.length){
        setTimeout(loading,800);
    }
}
loading();
setTimeout(()=>{
document.getElementById("loader").style.opacity="0";
setTimeout(()=>{
    document.getElementById("loader").style.display="none";
    startHero();
},800);
},4000);

const btn = document.getElementById("startBtn");
const music = document.getElementById("music");
const content = document.querySelector(".content");

btn.onclick = () => {
    music.play();
    document.querySelector(".hero").style.display = "none";
    content.style.display = "block";
    window.scrollTo(0,0);
};

const cards = document.querySelectorAll(".card");
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

cards.forEach(card=>observer.observe(card));
const texts = document.querySelectorAll(".typewriter");
console.log("Typewriter elements:", texts.length);
const textObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        console.log("Observed:", entry.target.tagName, entry.isIntersecting);
        if(entry.isIntersecting){
            console.log("Starting typewriter:", entry.target);
            typeCard(entry.target);
            textObserver.unobserve(entry.target);
        }
    });
},{
    threshold:0.5
});
texts.forEach(text=>{
    text.dataset.text=text.textContent.trim();
    text.textContent="";
    textObserver.observe(text);
});

function typeText(element,text,speed=40){
    return new Promise(resolve=>{
        element.textContent="";
        element.style.opacity=1;
        let i=0;
        function typing(){
            if(i<text.length){
                element.textContent+=text[i];
                i++;
                setTimeout(typing,speed);
            }
            else{
                resolve();
            }
        }
        typing();
    });
}

async function startHero(){
    confetti({
        particleCount:100,
        angle:60,
        spread:70,
        origin:{x:0}
    });

    confetti({
        particleCount:100,
        angle:120,
        spread:70,
        origin:{x:1}
    });
    const title=document.getElementById("heroTitle");
    title.classList.add("showTitle");
    await sleep(1800);
    await typeText(
        document.getElementById("line1"),
        "A tiny corner of the internet..."
    );
    await sleep(400);
    await typeText(
        document.getElementById("line2"),
        "Built for you."
    );
    await sleep(400);
    await typeText(
        document.getElementById("line3"),
        "Curious? Enter Memory Vault."
    );
    document.getElementById("startBtn").style.opacity=1;
    document.querySelector(".scroll-indicator").style.opacity=1;
}

function sleep(ms){
    return new Promise(resolve=>setTimeout(resolve,ms));
}

function typeCard(element){
    const text = element.dataset.text;
    element.style.opacity = "1";
    element.style.color = "#362e28";
    let index = 0;
    element.textContent = "";
    function typing(){
        if(index < text.length){
            element.textContent += text[index];
            index++;
            setTimeout(typing,30);
        }
    }
    typing();
}

const contactBtn = document.getElementById("contactBtn");
const number = document.getElementById("number");
const popup = document.getElementById("popup");
const secretLetter = document.getElementById("secretLetter");

contactBtn.onclick = () =>{
    number.classList.toggle("show");
}
//--------Easter Egg ------------
let clicks = 0;
const heart=document.getElementById("secretHeart")
heart.onclick = () => {
    clicks++;
    if(clicks == 2){
        heart.style.transform = "scale(1.2)";
    }
    if(clicks == 3){
        heart.style.animationDuration = ".6s";
    }
    if(clicks >= 4){
        openPassword();
    }
};

function openPassword(){
    popup.classList.add("show");
    document.getElementById("password").focus();
}

document
.getElementById("unlockBtn")
.onclick=()=>{
    const pass=
document
.getElementById("password")
.value
.toLowerCase()
.trim();
    if(
        pass.includes("bangaram")
    ){
        alert("Access Granted ❤️");
        popup.classList.remove("show");
        showLetter();
    }
    else{
        alert("Access Denied.");
    }
}

/*------------- Back Button (Goes back to hero section)-----------*/
document.querySelectorAll(".backBtn").forEach(btn=>{
    btn.onclick=()=>{
        /*document.querySelectorAll("section").forEach(section=>{
            section.style.display="none";
        });
        document.querySelector(".hero").style.display="flex";*/
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
        document.querySelector(".hero").style.display="flex";
        content.style.display="none";
        secretLetter.style.display="none";
        secretLetter.setAttribute("aria-hidden", "true");
        popup.classList.remove("show");
    };
});

/*-------------- Letter ------------*/
function showLetter(){
    document.querySelector(".hero").style.display="none";
    document.querySelector(".content").style.display="none";
    secretLetter.style.display="block";
    secretLetter.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/*----------- alerts ---------------*/
async function accessGranted(){
    popup.classList.remove("show");
    const screen=document.getElementById("accessScreen");
    const text=document.getElementById("accessText");
    screen.classList.add("show");
    await typeText(text,"Identity Confirmed");
    await sleep(800);
    text.textContent="";
    await typeText(text,"Welcome Back, Rishita.");
    await sleep(1200);
    text.textContent="";
    await typeText(text,"Decrypting Memory...");
    await sleep(1500);
    screen.classList.remove("show");
    showLetter();
}

document.getElementById("password").addEventListener("keydown", (event) => {
    if (event.key === "Enter") document.getElementById("unlockBtn").click();
});
