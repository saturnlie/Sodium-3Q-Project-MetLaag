const pages = document.querySelectorAll(".page");
let currentPage = 0;

/* PAGE NAVIGATION */
document.querySelectorAll(".next-btn").forEach(button => {
    button.addEventListener("click", () => {
        if (currentPage !== 4) { 
            pages[currentPage].classList.remove("active");
            currentPage++;
            pages[currentPage].classList.add("active");
        }
    });
});

/* GAME DATA (UPDATED REAL WORKING IMAGE LINKS) */
const celebrities = {
    easy: [
        { name:"taylor swift", clue:"She sang Shake It Off"},
        { name:"ariana grande", clue:"She sang Thank U, Next." },
        { name:"justin bieber", clue:"He sang Baby." },
        { name:"bruno mars", clue:"He sang Uptown Funk." },
        { name:"idina menzel", clue:"She sang Let It Go."},
        { name:"adele", clue:"She sang Hello."},
        { name:"katy perry", clue:"She sang Firework."},
        { name:"tom holland", clue:"He plays Spider-Man."},
        { name:"rihanna", clue:"She sang Umbrella."},
        { name:"olivia rodrigo", clue:"She sang Drivers License."}
    ],
    medium: [
        { name:"billie eilish", clue:"She sang Bad Guy."},
        { name:"zendaya", clue:"She stars in Euphoria."},
        { name:"charli damelio", clue:"Famous TikTok star."},
        { name:"jenna ortega", clue:"Starred in Wednesday."},
        { name:"jungkook", clue:"Member of BTS."},
        { name:"mrbeast", clue:"Famous YouTuber."},
        { name:"lil nas x", clue:"Sang Old Town Road."},
        { name:"kylie jenner", clue:"Founder of Kylie Cosmetics."},
        { name:"the weeknd", clue:"Sang Blinding Lights."},
        { name:"dua lipa", clue:"Sang Levitating."}
    ],
    hard: [
        { name:"timothee chalamet", clue:"Starred in Dune."},
        { name:"florence pugh", clue:"Starred in Black Widow."},
        { name:"andrew garfield", clue:"Played Spider-Man before Tom Holland."},
        { name:"lizzo", clue:"Sang About Damn Time."},
        { name:"ansel elgort", clue:"Starred in Baby Driver."},
        { name:"rami malek", clue:"Played Freddie Mercury."},
        { name:"zoe kravitz", clue:"Played Catwoman."},
        { name:"dev patel", clue:"Starred in Slumdog Millionaire."},
        { name:"cillian murphy", clue:"Starred in Oppenheimer."},
        { name:"anya taylor joy", clue:"Starred in The Queen's Gambit."},
    ]
};

let shuffledList = [];
let questionIndex = 0;
let selectedCelebrity = null;

function startGame(level){
    shuffledList = [...celebrities[level]].sort(()=>Math.random()-0.5);
    questionIndex = 0;

    document.getElementById("level-select").style.display="none";
    document.getElementById("game-area").style.display="block";

    loadQuestion();
}

function loadQuestion(){
    selectedCelebrity = shuffledList[questionIndex];
    document.getElementById("clue").textContent="Question "+(questionIndex+1)+" of 10: "+selectedCelebrity.clue;
    document.getElementById("answerInput").value="";
    document.getElementById("result").textContent="";
    document.getElementById("celebrityImage").style.display="none";
    document.getElementById("continueBtn").style.display="none";
}

function checkAnswer(){
    const userAnswer=document.getElementById("answerInput").value.toLowerCase().trim();
    const result=document.getElementById("result");
    const image=document.getElementById("celebrityImage");
    const continueBtn=document.getElementById("continueBtn");

    if(userAnswer===selectedCelebrity.name){
        result.textContent="✅ Correct! It’s "+selectedCelebrity.name.toUpperCase()+"!";
        image.src=selectedCelebrity.image;
        image.style.display="block";

        questionIndex++;

        if(questionIndex<10){
            continueBtn.textContent="Next Question";
            continueBtn.onclick=loadQuestion;
        } else {
            continueBtn.textContent="Finish Level";
            continueBtn.onclick=goToNextPage;
        }

        continueBtn.style.display="inline-block";
    } else {
        result.textContent="❌ Incorrect! Game restarting...";
        setTimeout(()=>location.reload(),1500);
    }
}

function goToNextPage(){
    pages[currentPage].classList.remove("active");
    currentPage++;
    pages[currentPage].classList.add("active");
}