// ---------- TAB SWITCH ----------
const tablinks = document.getElementsByClassName("tab-links");
const tabcontents = document.getElementsByClassName("tab-contents");

function opentab(e, tabname){
    for (let tablink of tablinks){
        tablink.classList.remove("active-link");
    }

    for (let tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }

    e.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

// ---------- SIDEMENU ----------
const sidemenu = document.getElementById("sidemenu");

function openmenu(){
    sidemenu.style.right = "0";
}

function closemenu(){
    sidemenu.style.right = "-200px";
}

// ---------- CONTACT FORM ----------
const scriptURL = "https://script.google.com/macros/s/AKfycbwAx3Bza5pEYIGg8Ms1maSDroU2IhWhKTWAKTK_WcuOw8P1PsTZjDvb5sZfpwcBeOfTOw/exec";
const form = document.forms["contact-form"];
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
    e.preventDefault();

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form)
    })
    .then(response => {
        msg.innerHTML = "Message sent successfully ✅";
        setTimeout(() => msg.innerHTML = "", 5000);
        form.reset();
    })
    .catch(error => {
        msg.innerHTML = "Something went wrong ❌";
    });
});
