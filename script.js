// Theme toggle functionality
let ThemeBtn = document.getElementById('checkbox');
const body = document.body;
body.classList.toggle('light-theme');
ThemeBtn.checked = false;

// On clicking theme button it switch current mode to another and vice-verca
ThemeBtn.addEventListener('click', () => {
  // Toggle between dark-theme and light-theme
    body.classList.toggle('dark-theme');
});

// nav-links active ......

// select all section----------
let sections = document.querySelectorAll('section');
// Select all anchor tags------------------
let navLinks = document.querySelectorAll('header nav a');
// on scrolling it changes active tag of nav links-------
window.onscroll = () =>{
  sections.forEach(sec => {
    let top = window.scrollY;
    let offSet = sec.offsetTop-150;
    let height = sec.offsetHeight;
    let id =  sec.getAttribute('id');

    if(top >= offSet && top < offSet+height){
      navLinks.forEach(links =>{
        links.classList.remove('active');
        document.querySelector('header nav a[href*=' + id +']').classList.add('active');
      })
    }
  })
}

// .........working of menu barr..........

let main = document.querySelector('.main');
let menuBr = document.getElementById('logo');
let sideBar = document.querySelector('.nav-links');
// show side bar when we click on menu 
menuBr.addEventListener("click", (e)=>{
  // Stops bubbling
  e.stopPropagation(); // prevent page click
  sideBar.classList.add("show");
});
sideBar.addEventListener("click", (e)=>{
  //prevent sidebar click from closing it
  e.stopPropagation();
});

// If we click on any link of the nav bar then it hides the sidebar
navLinks.forEach(links =>{
  links.addEventListener("click", ()=>{
    sideBar.classList.remove("show");
  });
});
// If we click at any portion of main area then the sidebar will close.......
main.addEventListener("click", ()=>{
  sideBar.classList.remove("show");
})


// ---------------------------------------------Message sending process------------------------------------

// select DOM using id and class------------
const msgBtn = document.querySelector('.btn');
const contactForm = document.getElementById("contact-form");

// Initiating the emailjs platform using  a public key-----------

(function () { // This is an ---- Immediately Invoked Function Expression.Why we use it ------- (Executes instantly) and( Run code immediately without polluting global scope)
  emailjs.init({
    publicKey: "KehskUc224X882-Vb",
  });
})();

// working on contact form when submit button is pressed
contactForm.addEventListener("submit", (e) => {
  // Stops default browser action
  // Keeps JS in control
  // Mandatory for JS-handled forms
  e.preventDefault();

  // disable the message button and change its inner text
  msgBtn.disabled = true;
  msgBtn.innerText = "Sending...";

  // handling exception-------------
  // the third parameter means FORM it-self will go to the reciever's gmail----
  emailjs.sendForm(
    "service_nxfz3a9",
    "template_i0ime84",
    e.target   // form
  ).then(() => {
    // showing a message to the sender if it is successfull.
    alert("Message sent successfully!");

    // after completing the message process reset the form using reset() function
    contactForm.reset();
  }).catch((error) => {
    // If an error occurs then show a message to the user-----
    alert("Failed to send message!");
    // print the error in the console pannel
    console.error(error);
  }).finally(() => {
    // finally enable the message button it works even if any error occurs and also change the inner text of the message button
    msgBtn.disabled = false;
    msgBtn.innerText = "Send Message";
  });
});
// console.log(contactForm.tagName);

  


