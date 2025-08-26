var randomNumber = Math.floor(Math.random() * 6) + 1;
var images="./images/dice"+randomNumber+".png";
document.getElementsByClassName("img1")[0].setAttribute("src",images);

var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var images="./images/dice"+randomNumber1+".png";
document.getElementsByClassName("img2")[0].setAttribute("src",images);

if(randomNumber>randomNumber1){
    document.querySelector("h1").innerHTML="Player 1 wins";
}
else if(randomNumber===randomNumber1){
    document.querySelector("h1").innerHTML="Draw ra howle ga";
}
else{
    document.querySelector("h1").innerHTML="Player 2 wins";
}