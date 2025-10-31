const myPic = document.querySelector("img");

myPic.onclick = () => { //() => 箭头函数等价于 function(),适合匿名函数
  const mySrc = myPic.getAttribute("src"); //get attribute 传参内容是字符串要加""
  if (mySrc === "pics/VRChat_1.png") { //文件格式别忘了加
    myPic.setAttribute("src","pics/VRChat_2.png");
  } else {
    myPic.setAttribute("src","pics/VRChat_1.png");
  }
};

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myHeading.textContent = `Mozilla is cool, ${myName}`;
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}
myButton.onclick = function () {
  setUserName();
};