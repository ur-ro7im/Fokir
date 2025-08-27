let nav = document.getElementById("nav-menu");
let menu = document.getElementById("menu-icon");
let header = document.getElementById("header")
let anchor = document.querySelectorAll("#header #nav-menu a")
let Home = document.getElementById("Home");
let imgs = document.querySelectorAll(".items .item img")
let overLayimg = document.querySelector(".overLay-img");
let close = document.getElementById("close")
let test = document.querySelector("#test")
let RightArr = document.getElementById("right-arr");
let LeftArr = document.getElementById("left-arr")

anchor.forEach(e => {
    e.addEventListener("click", (a) => {
        if (window.innerWidth < 750) {
            nav.style.height = "0px"
        }
        anchor.forEach(e => {
            e.classList.remove("active")
        })
        a.currentTarget.classList.add("active")
    })
})


function openandclosenav() {
    isOpen = false;
    isOpen = nav.clientHeight > 0 ? true : false;
    nav.style.height = isOpen ? "0px" : "275px"
}
function EditeNav() {
    isMobile = window.innerWidth < 750 ? true : false;
    nav.style.height = null;
}

window.addEventListener("resize", () => {
    EditeNav();
})


menu.addEventListener("click", () => {
    openandclosenav();
})


function ChangeBackgroundOnScroll(){
        isScroll = window.scrollY > 50 ? true : false;
    header.style.backgroundColor = isScroll ? "rgb(53, 53, 53)" : "transparent";
}
ChangeBackgroundOnScroll()
window.addEventListener("scroll", () => {
ChangeBackgroundOnScroll()
})

// window.addEventListener("scroll",()=>{
//     console.log(window.scrollY)
// })
// console.log(Home.clientHeight)
// console.log(Home.offsetHeight)
// console.log(imgs)

let counter = 0

imgs.forEach((i, d) => {
    i.addEventListener("click", (e) => {
        counter = d;
        overLayimg.style.display = "flex"
        test.src = e.target.src
    })
})





close.addEventListener("click", () => {
    overLayimg.style.display = "none"
})




RightArr.addEventListener("click", () => {
    MoveRight()
})
LeftArr.addEventListener("click", () => {
    MoveLeft()
})


function MoveLeft() {
    if (counter == 0) {
        counter = imgs.length - 1;
        test.src = imgs[counter].src
    }
    else {
        counter--;
        test.src = imgs[counter].src

    }
}
function MoveRight() {
    counter++;

    if (counter < imgs.length) {
        test.src = imgs[counter].src
    }
    else {
        counter = 0
        test.src = imgs[counter].src

    }
}









// 

$(document).ready(function () {
    $(".header-Links ul li").click(function () {
        $(this).siblings().removeClass("active")
        $(this).addClass("active")
        var Type = "." + $(this).attr("type")
        if (Type == ".All") {
            $(".items .item").show(500)
        } else {
            $(".items .item").hide()
            $(".items .item").filter(Type).show(500)
        }
    });

});








const target = document.querySelector(".more-info");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            countTheNumber();
        }
    });
}, {
    threshold: 0.1
});

observer.observe(target);

let items = document.querySelectorAll(".more-info .container .item span");

function countTheNumber() {
    let number = 0
    let id = setInterval(() => {
        number += 1;
        items.forEach((e) => {
            e.innerHTML = number
        })
        if (number == 150) {
            clearInterval(id)
        }
    }, 10)
}


document.getElementById("Date").innerHTML = new Date().getFullYear()




function updateActiveSection() {
    let scrollPos = $(window).scrollTop();
    let sections = [
        { id: "#Contact-Us",   link: ".Contact-Us" },
        { id: "#Our-Blog",     link: ".Our-Blog" },
        { id: "#Clients-Feedback", link: ".Clients-Feedback" },
        { id: "#Portfolio",    link: ".Portfolio" },
        { id: "#services",     link: ".services" },
        { id: "#About",        link: ".About" },
        { id: "#Home",         link: ".Home" }
    ];

    $("#header #nav-menu a").removeClass("active");

    for (let section of sections) {
        let top = $(section.id).offset().top - 50; 
        if (scrollPos >= top) {
            $("#header #nav-menu a").filter(section.link).addClass("active");
            break;
        }
    }
}

$(document).ready(updateActiveSection);

$(window).on("scroll", updateActiveSection);




