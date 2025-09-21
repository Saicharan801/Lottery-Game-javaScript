"use strict"
const button = document.getElementById("button");
const result = document.getElementById("result")
const lotteryElement=document.getElementById("lotterCont")
const sound = new Audio("sound.mp3");
const gifts = [
  "₹100 Cash",       // 1
  "Toy Car",         // 2
  "Chocolate Box",   // 3
  "₹500 Cash",       // 4
  "Smartphone Cover",// 5
  "Book",            // 6
  "Headphones",      // 7
  "₹50 Cash",        // 8
  "Gift Voucher",    // 9
  "Watch",           // 10
  "Teddy Bear",      // 11
  "Bluetooth Speaker",// 12
  "Movie Ticket",    // 13
  "₹200 Cash",       // 14
  "Puzzle Game",     // 15
  "Perfume",         // 16
  "Sunglasses",      // 17
  "₹1000 Cash",      // 18
  "Board Game",      // 19
  "Fitness Band",    // 20
  "Digital Clock",   // 21
  "Lamp",            // 22
  "Shopping Voucher",// 23
  "Laptop Bag",      // 24
  "Wireless Mouse",  // 25
  "Travel Mug",      // 26
  "Notebook Set",    // 27
  "Gaming Mousepad", // 28
  "₹250 Cash",       // 29
  "Keychain",        // 30
  "Water Bottle",    // 31
  "Portable Charger",// 32
  "Desk Organizer",  // 33
  "Cooking Set",     // 34
  "Action Figure",   // 35
  "₹300 Cash",       // 36
  "Travel Pillow",   // 37
  "Mini Backpack",   // 38
  "Personalized Mug",// 39
  "Gaming Controller",// 40
  "Camera Strap",    // 41
  "Toy Robot",       // 42
  "₹750 Cash",       // 43
  "Sports Equipment",// 44
  "Pen Set",         // 45
  "Bluetooth Earbuds",// 46 
  "Digital Photo Frame",// 47
  "Wallet",          // 48
  "Backpack",        // 49
  "Gift Hamper"      // 50
];
button.addEventListener('click', function () {
    
    gifts.forEach(function(value,i){
    document.getElementById(i+1).classList.remove("winningBox");
})
result.textContent ="" ;
let p=Math.floor(Math.random()*10)+1;
console.log(p);
let c=0;
    // let id=setTimeout(() => {
    //   result.textContent = `your num is ${random} you got ${gifts[random-1]}`;
    //   document.getElementById(random).classList.add("winningBox");
    // },3000);
    let id=setInterval(()=>{
      gifts.forEach((value, i) => {
        document.getElementById(i+1).classList.remove("winningBox");
    });
    let random = Math.floor(Math.random() * 50) + 1;
     document.getElementById(random).classList.add("winningBox");
     c++;
     if(c==p)
     {
        result.textContent = `your num is ${random} you got ${gifts[random-1]}`;
        sound.pause();
        sound.currentTime=0;
        sound.play();
        clearInterval(id);
         
     }

    //   result.textContent = `your num is ${random} you got ${gifts[random-1]}`;
    //   result.textContent ="please wait.." ;
    },1000)
    sound.play();
    
})
gifts.forEach(function(value,i){
    let bookelement = `<div class="box" id=${i+1}>${i + 1}. ${value}</div>`;
    console.log(bookelement);
    lotteryElement.insertAdjacentHTML("beforeend",bookelement)
})