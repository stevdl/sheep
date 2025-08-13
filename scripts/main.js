const listItems = document.querySelectorAll("li");

function toggleDone(e) {
  if (!e.target.className) {
    e.target.className = "done";
  } else {
    e.target.className = "";
  }
}

listItems.forEach((item) => {
  item.addEventListener("click", toggleDone);
});

const myImage = document.getElementById("my-id");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/sheep.png") {
    myImage.setAttribute("src", "images/sheep3.png");
  } else {
    myImage.setAttribute("src", "images/sheep.png");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  const namePattern = /^ma+te$/;

  if (!myName || !namePattern.test(myName)) {
    alert(
      "C'mon mate, you know the only name allowed is mate, mate.\n\nYou can have as many 'a's as you want tho maaate."
    );
    return setUserName(); // Try again
  }

  localStorage.setItem("name", myName);
  myHeading.textContent = `It's me bloody sheep page, ${myName}`;
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `It's me bloody sheep page, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
