import {categoryData} from "./data.js";
import {cardsData} from "./data.js";
import {footerData} from "./data.js";

let x = true

let cardBtn = document.querySelector("#cardBtn");
let isTrue = true
let isFalse = true

let categoryList = document.querySelector("#categoryList");
let cardsWrapper = document.querySelector("#cardsWrapper");

let footerWrapper = document.querySelector("#footerWrapper");

let resHeader = document.querySelector("#resHeader");
let lanHeader = document.querySelector("#lanHeader");
let flag = document.querySelector("#flag");


let languageWrapper = document.querySelector("#languageWrapper");
let language = document.querySelector("#language");
let rusLan = document.querySelector("#rusLan");
let uzbLan = document.querySelector("#uzbLan");

language.addEventListener("click", () => {
    if (isFalse) {
        languageWrapper.style.display = "block";
        isFalse = false;
    } else {
        languageWrapper.style.display = "none";
        isFalse = true;
    }
})

document.addEventListener("click", (e) => {
    if (!language.contains(e.target) && !languageWrapper.contains(e.target)) {
        languageWrapper.style.display = "none";
        isFalse = true;
    }
})

uzbLan.addEventListener("click", () => {
    if (lanHeader.innerHTML === "Русский") {
        lanHeader.innerHTML = "O’zbekcha";
        resHeader.innerHTML = "UZ"
        flag.src = "img/uzb-lan.svg";
        flag.style.width = "20px";
        flag.style.height = "20px";

        localStorage.setItem("lan", resHeader.innerHTML);
        localStorage.setItem("text", lanHeader.innerHTML);
        localStorage.setItem("img", flag.src);
        localStorage.setItem("width", flag.style.width);
        localStorage.setItem("height", flag.style.height);
    }
});

rusLan.addEventListener("click", () => {
    if (lanHeader.innerHTML === "O’zbekcha") {
        lanHeader.innerHTML = "Русский";
        resHeader.innerHTML = "РУ"
        flag.src = "img/rus-lan.svg";
        flag.style.height = "20px";
        flag.style.width = "20px";

        localStorage.setItem("lan", resHeader.innerHTML);
        localStorage.setItem("text", lanHeader.innerHTML);
        localStorage.setItem("img", flag.src);
        localStorage.setItem("width", flag.style.width);
        localStorage.setItem("height", flag.style.height);
    }
});

if (x) {
    const lan = localStorage.getItem("lan");
    const saveText = localStorage.getItem("text");
    const img = localStorage.getItem("img");
    const width = localStorage.getItem("width");
    const height = localStorage.getItem("height");

    if (saveText && img) {
        lanHeader.innerHTML = saveText;
        flag.src = img;
        flag.style.width = width;
        flag.style.height = height;
        resHeader.innerHTML = lan;
    }
}

categoryData.forEach((item) => {
    let box = document.createElement("div");
    box.classList.add("category__box");
    box.innerHTML = `
    <img class="category__img" src="${item.imgUrl}" alt="${item.imgAlt}">
    <div class="category__small_box">
        <div class="category__list_box">
            <p class="category__list_title">${item.text}</p>
            <p class="category__list_small">${item.secondText}</p>    
        </div>
        <img src="${item.svg}" alt="${item.svgAlt}">
    </div>
    `;
    categoryList.appendChild(box);
})

function render(data) {
    cardsWrapper.innerHTML = "";
    data.forEach((item) => {
        let box = document.createElement("div");
        box.classList.add("cards__box");
        box.innerHTML = `
      <img class="cards__svg" src="${item.svgUrl}" alt="${item.svgAlt}">
      <img class="cards__img" src="${item.imageUrl}" alt="${item.imageAlt}">
      <div class="cards__text_wrap">
          <div class="cards__title_box">
              <p class="cards__city">${item.city}</p>
              <p class="cards__title_text">${item.title}</p> 
              <p class="cards__time_txt">${item.time}</p>
              <p class="cards__phone_txt">${item.phone}</p>
          </div>
          <div class="cards__cost">
              <p class="cards__cost_txt">${item.cost}</p>
              <p class="cards__currency">${item.currency}</p>       
          </div>
      </div>
    `;
        cardsWrapper.appendChild(box);
    });
    let cardSvg = document.querySelectorAll(".cards__svg");
    cardSvg.forEach((svg) => {
        svg.addEventListener("click", () => {
            if (svg.src.includes("card-heart.svg")) {
                svg.src = "img/heart-red.svg";
            } else {
                svg.src = "img/card-heart.svg";
            }
        });
    });
}

render(cardsData);

cardBtn.addEventListener("click", () => {
    let cardsText = document.querySelector("#cardsText");
    let cardsIcon = document.querySelector("#cardsIcon");
    if (isTrue === true) {
        cardsData.push({
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            },
            {
                imageUrl: "img/cap.png",
                imageAlt: "cap-img",
                svgUrl: "img/card-heart.svg",
                svgAlt: "card-heart",
                city: "г. Ташкент",
                title: "Кепки Corneliani Diamond for him edition.",
                time: "Вчера, 19:20",
                phone: "+998 71 200 70 07",
                cost: "2 599 000",
                currency: "UZS"
            })
        isTrue = false;
        cardsText.innerHTML = "Свернуть";
        cardsIcon.style.transform = 'rotate(180deg)'
    } else {
        cardsData.splice(-8)
        isTrue = true;
        cardsText.innerHTML = "Загрузить больше";
        cardsIcon.style.transform = 'rotate(0deg)'
    }
    cardsWrapper.innerHTML = ``
    render(cardsData);
})

function footerRender(data) {
    data.innerHTML = `
    <p class="footer__title">${footerData.title}</p>
    <div class="footer__txt_wrap">
        <div class="txt__wrapper">
            <img src="${footerData.svg}" alt="${footerData.alt}">
            <p class="footer__txt">${footerData.textOne}</p>
        </div>
        <div class="txt__wrapper">
            <img src="${footerData.svg}" alt="${footerData.alt}">
            <p class="footer__txt">${footerData.textTwo}</p>
        </div>
        <div class="txt__wrapper">
            <img src="${footerData.svg}" alt="${footerData.alt}">
            <p class="footer__txt">${footerData.textThree}</p>
        </div>
    </div>   
    `
}

footerRender(footerWrapper)