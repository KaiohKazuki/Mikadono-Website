//---------------------------------------- Characters Button ----------------------------------------//
const FADE_MS = 500; // matches the 0.5s opacity transition in style.css

const characters = {
    kazuki: {
        first: "Kazuki",
        last: "Mikadono",
        image: "Image/Characters/Kazuki1.webp",
        des: "Kazuki Mikadono is a slim, elegant high-school girl with a refined and confident presence. She has short, neatly cut purple hair styled in a smooth bob that frames her face, paired with sharp golden eyes that give her a composed, slightly teasing expression. Her posture is upright and self-assured, often standing with one hand on her hip, reinforcing her confident personality.",
        contimg: "#4375c580",
        img1: "Image/Gallery/Kazuki/Kazuki2.jpg",
        img2: "Image/Gallery/Kazuki/Kazuki4.jpg",
        img3: "Image/Gallery/Kazuki/Kazuki6.jpg",

    },
    niko: {
        first: "Niko",
        last: "Mikadono",
        image: "Image/Characters/Niko1co.webp",
        des: "Niko Mikadono is the middle child of the three emperors.<br><br>She's the smallest out of the three and a prodigy in physical activity, her strongest is Karate.<br><br>She acts tough and cold to everyone around her however in truth she likes everything pink and cute and is only able to share this fact with her sisters with help from Yuu Ayase.",
        contimg: "#dab43980",
        img1: "Image/Gallery/Niko/Niko2.jpg",
        img2: "Image/Gallery/Niko/Niko5.jpg",
        img3: "Image/Gallery/Niko/Niko6.jpg",
    },
    miwa: {
        first: "Miwa",
        last: "Mikadono",
        image: "Image/Characters/Miwa1.webp",
        des: "She is one of the three sisters and one of the three emperors at Saika Academy and plays a central role in the story. Miwa is known for her child-like personality, often wanting attention from Yuu Ayase.<br><br>Her character is first introduced as being distant towards her sisters, but it's later revealed that she wanted them to be a family once more.",
        contimg: "#23c48480",
        img1: "Image/Gallery/Miwa/Miwa1.jpg",
        img2: "Image/Gallery/Miwa/Miwa2.jpg",
        img3: "Image/Gallery/Miwa/Miwa5.jpg",
    },
    sak: {
        first: "Sakura",
        last: "Yaotome",
        image: "Image/Characters/Yaotome.webp",
        des: "She is a first-year high school shogi player who claims to be Miwa's rival. In a shogi world filled with young prodigies, she was just an ordinary player, but through perseverance and thorough study, she rose to the ranks of a professional, embodying a diligent and hardworking spirit<br></br>However, she still frequently loses to the overwhelmingly talented Miwa. Determined to defeat her, she constantly follows Miwa around, studying her with unwavering dedication.",
        contimg: "#ea4d9e80",
        img1: "Image/Gallery/Sakura/Sakura3.jpg",
        img2: "Image/Gallery/Sakura/Sakura2.jpg",
        img3: "Image/Gallery/Sakura/Sakura5.jpg",
    }
};

let fadeTimer;

function fadeSwap(change) {
    const parts = [
        document.getElementById("Background"),
        document.getElementById("Name"),
        document.getElementById("Des"),
        document.getElementById("ContImg"),
        document.getElementById("1Img"),
        document.getElementById("2Img"),
        document.getElementById("3Img"),
    ];
    parts.forEach(p => p.style.opacity = 0);

    clearTimeout(fadeTimer); // quick clicks don't stack up
    fadeTimer = setTimeout(() => {
        change();
        parts.forEach(p => p.style.opacity = 1);
    }, FADE_MS);
}

function showCharacter(key) {
    const c = characters[key];
    fadeSwap(() => {
        document.getElementById("First").innerHTML = c.first;
        document.getElementById("Last").innerHTML = c.last;
        document.getElementById("Des").innerHTML = c.des;
        document.getElementById("Background").style.backgroundImage = `url(${c.image})`;
        document.getElementById("ContImg").style.backgroundColor = c.contimg;
        document.getElementById("1Img").style.backgroundImage = `url(${c.img1})`;
        document.getElementById("2Img").style.backgroundImage = `url(${c.img2})`;
        document.getElementById("3Img").style.backgroundImage = `url(${c.img3})`;

    });
}

function Hide() {
    fadeSwap(() => {
        document.getElementById("First").innerHTML = "";
        document.getElementById("Last").innerHTML = "";
        document.getElementById("Des").innerHTML = "";
        document.getElementById("Background").style.backgroundImage = "none";
        document.getElementById("ContImg").style.backgroundColor = "rgba(255, 255, 255, 0.35)";
        document.getElementById("1Img").style.backgroundImage = "none";
        document.getElementById("2Img").style.backgroundImage = "none";
        document.getElementById("3Img").style.backgroundImage = "none";
    });
}

// kept so the onclick="" attributes in the HTML still work
function Kaz() { showCharacter("kazuki"); }
function Nik() { showCharacter("niko"); }
function Miw() { showCharacter("miwa"); }
function Sak() { showCharacter("sak"); }


//----------------------------------------  Toru Glaze (Secret Button) ----------------------------------------//
const toru = [ "Image/Gallery/Toru/ToruGlaze.jpg",
                "Image/Gallery/Toru/ToruGlazed.webp",
                "Image/Gallery/Toru/Tuff.webp",
                "Image/Gallery/Toru/LowCortisol.webp",
                "Image/Gallery/Toru/Mediatok.webp",  
                "Image/Gallery/Toru/Huh.webp",  
                "Image/Gallery/Toru/uroT.webp",  
                "Image/Gallery/Toru/Idk.jfif",  
                "Image/Gallery/Toru/Shuush.webp",  
                "Image/Gallery/Toru/Toru.webp",  
];
const topa = [ "Mikadono😭😭✌️✌️", "Toru Glaze", "Welcome to bp bradar", "Low Cortisol", "MediaTok Toru", "???", ". . .", "True Adam", "Silence", "Toru Mikadono",];

let to = 0;

function bp() {
    document.getElementById("Toru").src = toru[to];
    document.getElementById("Toe").textContent = topa[to];
}
function Toru() {
    to = (to + 1) % toru.length;
    bp();
}
//---------------------------------------- Slider ----------------------------------------//
const images = [
    "Image/Slider/1.webp",
    "Image/Slider/2.webp",
    "Image/Slider/3.webp",
    "Image/Slider/4.webp",
    "Image/Slider/5.webp",
    "Image/Slider/6.webp",
    "Image/Slider/7.webp",
    "Image/Slider/8.webp",
    "Image/Slider/9.webp",
    "Image/Slider/10.webp",
    "Image/Slider/11.webp",
    "Image/Slider/12.webp",
    "Image/Slider/13.webp",
    "Image/Slider/14.webp",
    "Image/Slider/15.webp",
    "Image/Slider/16.webp", //--------Unrelated on the anime. Btw it's my fav male character and my favorite number is 16 --------//
    "Image/Slider/17.webp",
    "Image/Slider/18.jpg",
    "Image/Slider/19.jpg",
    "Image/Slider/20.webp",
    "Image/Slider/21.webp",
    "Image/Slider/22.webp",
    "Image/Slider/23.webp",
    "Image/Slider/24.webp",
    "Image/Slider/25.webp",
    "Image/Slider/26.webp",
    "Image/Slider/27.webp",
    "Image/Slider/28.jfif",
    "Image/Slider/29.webp",
    "Image/Slider/30.webp",
    "Image/Slider/31.webp",
];

let currentIndex = 0;

function showImage() {
    document.getElementById("ImageSlide").src = images[currentIndex];
    document.getElementById("Counter").textContent = `${currentIndex + 1} / ${images.length}`;
}

function NextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}

function BackImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}

//---------------------------------------- "Foot" Ouu Shii ----------------------------------------//
function Tik() {
    document.getElementById("Contact").innerHTML = "Tiktok: @kaioh retzu"
}
function Mai() {
    document.getElementById("Contact").innerHTML = "Gmail: kaiohkazuki@gmail.com"
}
function Face() {
    document.getElementById("Contact").innerHTML = "Facebook: Nullkyon Mikadono"
}
function Gra() {
    document.getElementById("Contact").innerHTML = "Instagram: @Kaioh_Kazuki"
}

//---------------------------------------- Fansite Editors Cards (Desktop Hover + Mobile Tap) ----------------------------------------//
const editorCards = document.querySelectorAll('#Fansite .card');

editorCards.forEach(card => {
    // Desktop hover
    card.addEventListener('mouseenter', () => {
        card.classList.add('is-hovered');
    });
    
    card.addEventListener('mouseleave', () => {
        card.classList.remove('is-hovered');
    });
    
    // Mobile tap support so touch users can preview the animated edit & tap Visit Creator
                card.addEventListener('click', (event) => {
                    if (event.target.closest('.visit-btn') || event.target.closest('.like-btn')) return;
                    const wasHovered = card.classList.contains('is-hovered');
                    editorCards.forEach(c => c.classList.remove('is-hovered'));
                    if (!wasHovered) {
                        card.classList.add('is-hovered');
                    }
                });
            });
            
            // Heart Like Button Clicks
            const likeButtons = document.querySelectorAll('#Fansite .like-btn');
            
            likeButtons.forEach(button => {
                button.addEventListener('click', (event) => {
                    event.stopPropagation();
                    button.classList.toggle('liked');
                });
            });
            
            // Clean placeholder fallback when local relative Image/ files are not present in web preview
            document.querySelectorAll('img').forEach(img => {
                img.addEventListener('error', function () {
                    if (this.dataset.fallbackApplied) return;
                    this.dataset.fallbackApplied = 'true';
                    const label = encodeURIComponent(this.alt || 'Mikadono');
                    this.src = `https://placehold.co/600x400/2a2626/fffdf0?text=${label}`;
                });
            });