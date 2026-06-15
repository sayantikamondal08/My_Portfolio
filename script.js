console.log("Javascript Connected!");

const themeBtn =
document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const texts = [
    "BTech CSE-AIML Student",
    "Frontend Developer",
    "ML Enthusiast",
    "Deep Learning Learner"
];
let textIndex = 0;
let charIndex = 0;
function typeText(){
    const currentText = texts[textIndex];
    if(charIndex < currentText.length){
        document.getElementById("typing-text")
        .textContent += currentText.charAt(charIndex);
        charIndex++;
        setTimeout(typeText,100);
    }
    else{
        setTimeout(() => {
            document.getElementById("typing-text")
            .textContent = "";
            charIndex = 0;
            textIndex =
            (textIndex + 1) % texts.length;
            typeText();
        },1500);
    }
}
typeText();

const projectBtn = document.querySelector(".btn");
console.log(projectBtn);
projectBtn.addEventListener("click", function() {
    document.querySelector("#project").scrollIntoView({
        behavior:"smooth"
    });
});

