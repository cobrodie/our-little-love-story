// =====================================
// OUR LITTLE LOVE STORY
// Interactive JavaScript
// =====================================

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const welcomeScreen = document.querySelector(".welcome-screen");
// Background soundtrack
const backgroundMusic = new Audio("assets/audio/our-song.mp3.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        backgroundMusic.play();
        musicToggle.textContent = "♫ Pause Music";

    } else {

        backgroundMusic.pause();
        musicToggle.textContent = "♫ Play Music";

    }

});

// =====================================
// OUR PERSONAL LOVE STORY
// =====================================

const chapters = [

    {
        title: "Chapter I",
        subtitle: "The Day Our Story Began",

        message: `September 3, 2024.

        A date that might have seemed ordinary
        to the rest of the world.

        But for us, it became the beginning
        of something I would eventually
        treasure more than words could explain.

        Who would have thought that the embarassing
        little moments we shared that day
        would eventually become the foundation
        of a love story that continues to grow?

        I will never forget that mini heart attack
        I had when I got tricked into clicking that heart.

        But I will not have it any other way than that
        because it led me to you. I mean, you did the very
        first move man hihi. And I am so glad you did.

        I am so grateful for that day,`
    },

    {
        title: "Chapter II",
        subtitle: "Fourteen Little Milestones",

        message: `Fourteen monthsaries.
        One anniversary.
        Countless little moments in between.

        Every milestone represents another
        reason to look back and smile.

        They remind me of how far we've come,
        how much we've experienced together,
        and how many memories we've collected
        along the way. The naughty ones too hihi.

        And somehow, celebrating these moments
        with you never gets old.`
    },

    {
        title: "Chapter III",
        subtitle: "Through My Eyes",

        message: `Sometimes, I wish I could collect
        every beautiful moment we've shared
        and place them inside one little book.

        Remember those moments where I looked at you 
        every now and then, and you'd just be shy ug
        badlungon ko?

        It was my way of silently telling you that 
        I'll be watching you, and yes. I will always 
        be watching you, mame.

        Every smile, every laugh,
        every photograph, and every memory.
        I hold it dear to my heart.`

       
    },

    {
        title: "Chapter IV",
        subtitle: "Through Deep Waters",

        message: `Our story hasn't always been easy.

        We've sailed through deep waters
        and survived pretty heavy storms.

        We've experienced life close to each other
        and now, from miles apart.

        There were difficult days,
        uncertain moments, and challenges
        that tested what we have.

        But those chapters are part of our story, too.
        Those chapters are what thaught us hot to hold on.
        Those days reminded us of a greater purpose,
        and that is to choose love over letting go.

        Because love isn't only about
        the beautiful days.

        It's also about finding our way back to each other
        through the messy ones.
        
        That's why we keep on saying " We will be better", 
        no matter how many times we fall. Kay ana ta nga 
        kauban ta ani, ug ato na hawidan`
    },

    {
        title: "Chapter V",
        subtitle: "All Our Whispered Wishes",

        message: `There are still so many things
        we dream about.

        Places we want to visit, and fuck too.
        Experiences we want to share.
        Goals we want to accomplish.
        And little wishes we've whispered
        to each other along the way.

        The silent plans we made, the promises
        we say to each other, and the dreams we hold
        close to our hearts. I hear them all, mame.
        And I just want you to know that I will always be here
        every step of the way, to make sure that we will get there.

    
        Until then, let's keep writing.

        Because our story is still unfolding.`
    }

];
    

let currentChapter = 0;


// OPEN THE ENVELOPE

openButton.addEventListener("click", function () {
    
    backgroundMusic.play();

    openButton.disabled = true;

    envelope.classList.add("opened");

    setTimeout(function () {

        showStory();

    }, 1800);

});


// DISPLAY THE STORY

function showStory() {

    welcomeScreen.innerHTML = `

        <div class="story-container">

            <div class="story-decoration">❀</div>

            <p class="chapter-label" id="chapterLabel">
                ${chapters[currentChapter].title}
            </p>

            <h1 id="chapterTitle">
                ${chapters[currentChapter].subtitle}
            </h1>

            <div class="paper-divider">
                ✧ ───────── ✧
            </div>
            <div class="relationship-counter">

    <p>Our story began</p>

    <h2 id="daysTogether">816</h2>

    <p>days ago, and counting ♡</p>

</div>

            <p class="story-message" id="chapterMessage">
    ${chapters[currentChapter].message}
</p>

<div id="memoryGallery"></div>

<button id="nextButton">
    Turn the Page →
</button>

            <p class="story-footer">
                A story written with love ♡
            </p>

        </div>

    `;

    updateDaysTogether();

    document.getElementById("nextButton")
        .addEventListener("click", nextChapter);

}


// MOVE TO THE NEXT CHAPTER

function nextChapter() {

    if (currentChapter < chapters.length - 1) {

        currentChapter++;

        updateChapter();

    } else {

        showFinalMessage();

    }

}


// UPDATE CHAPTER CONTENT

function updateChapter() {

    const label = document.getElementById("chapterLabel");
    const title = document.getElementById("chapterTitle");
    const message = document.getElementById("chapterMessage");
    const button = document.getElementById("nextButton");
    const gallery = document.getElementById("memoryGallery");

    label.textContent = chapters[currentChapter].title;

    title.textContent = chapters[currentChapter].subtitle;

    message.textContent = chapters[currentChapter].message;

    // Display photographs in Chapter III

    if (currentChapter === 2) {

        gallery.innerHTML = `

            <div class="memory-gallery">

                <div class="polaroid">
                    <img src="assets/images/memory1.jpg.jpeg" alt="Our memory">
                    <p>Where it all began ♡</p>
                </div>

                <div class="polaroid tilted">
                    <img src="assets/images/memory2.jpg.jpeg" alt="Our memory">
                    <p>First Christmass Party together, with matchy matchy fit</p>
                </div>

                <div class="polaroid">
                    <img src="assets/images/memory3.jpg.jpg" alt="Our memory">
                    <p>We look so good here, mame.</p>
                </div>

                <div class="polaroid tilted">
                    <img src="assets/images/memory4.jpg.jpeg" alt="Our memory">
                    <p>I miss looking at those eyes of yours na ♡</p>
                </div>

            </div>

        `;

    } else {

        gallery.innerHTML = "";

    }

    if (currentChapter === chapters.length - 1) {

        button.textContent = "One last message hihi ♡";

    }

}


// FINAL MESSAGE

function showFinalMessage() {

    welcomeScreen.innerHTML = `

        <div class="story-container final-page">

            <div class="story-decoration">♡</div>

            <h1>My Favorite Person</h1>

            <div class="paper-divider">
                ✧ ───────── ✧
            </div>

            <p class="story-message">
                I cannot wait to see what the next chapters
                of our story will bring us. and I am so
                excited to seee youuuu naaaa hehehehe. 
                It's getting closer and closer na, mame.
                
                Pasensya sa mga panahon nga nagkulang ko
                mame ha, sa mga times nga grabe ko ka inconsistent.
                Sa mga adlaw nga nagtulo imoha luha tungod saakoa,
                ug dili tungod saakoa dih. 

                Mame, I am still learning how to be a better person,
                how to be a better partner, and learning how to 
                love you better. And I don't want to stop learning, 
                mame. Because you are worth it. You are worth every 
                effort, every sacrifice, amd every lesson I have to
                re-learn. I love you, mame. 
                I will always love you, my Kate Suzaine.

                <br><br>

                Thank you for being part of my story.

                <br><br>

                And I hope we never run out of pages
                to write together.

            </p>

            <p class="signature">
                With all my love, and dih
                <br>
                Daddy ♡
            </p>

            <div class="story-decoration">🌷</div>

        </div>
<button id="lastPageButton">
    One Last Page →
</button>
    `;
document.getElementById("lastPageButton")
    .addEventListener("click", showLastPage);

}
// =====================================
// THE VERY LAST PAGE
// =====================================

function showLastPage() {

    welcomeScreen.innerHTML = `

        <div class="last-page">

            <h1>I love you, most.</h1>

        </div>

    `;

}
// =====================================
// RELATIONSHIP DAY COUNTER
// =====================================

function updateDaysTogether() {

    const startDate = new Date(2024, 8, 3);

    const today = new Date();

    const todayDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const difference = todayDate - startDate;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const counter = document.getElementById("daysTogether");

    if (counter) {
        counter.textContent = days.toLocaleString();
    }

}