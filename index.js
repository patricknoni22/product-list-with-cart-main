 //for all btn div
let addToCartBtns = document.querySelectorAll(".cart-btn");
let cartImgs = document.querySelectorAll(".cart-img");
let addBtns = document.querySelectorAll(".Add");

let minusBtns = document.querySelectorAll(".minus-btn");
let plusbtns = document.querySelectorAll(".plus-btn");

let countTxts = document.querySelectorAll(".count-txt");

let cartTotImg = document.querySelector(".cart-tot-img");

let cartTotalDiv = document.querySelector("#cartTotal2");

let totalBtn = document.querySelector("#total-btn")
totalBtn.addEventListener("click",totalFunction);


let toogleDiv = document.querySelector("main");


let count = 1;

let countTxt;

let total2 = document.querySelector(".Total2");

let main = document.querySelector("toogleDiv");

let orderArr = [ ]

addToCartBtns.forEach((addToCartBtn, index) => {

    addToCartBtn.addEventListener("click", () => {
        //using index to get th exact ones
        let cartImg = cartImgs[index];
        let addBtn = addBtns[index];
        let plusbtn = plusbtns[index];
        let minusBtn = minusBtns[index];
        countTxt = countTxts[index];
        
        
      
        total2.classList.add("Total3")


        //chaning the add cart div
        cartImg.classList.add("cart-btn1");
        addBtn.classList.add("cart-btn2");

        // plus btn & minus btn
          plusbtn.addEventListener("click", addCount);
        minusBtn.addEventListener("click", minusCount);



        if (cartImg.id === "one") {
            let createdDiv = divOne(count); 
            orderArr.push(createdDiv);
        }
        else if (cartImg.id === "two") {
            // divTwo()
            let createdDiv = divTwo();
            orderArr.push(createdDiv);
        }
        else if (cartImg.id === "three") {
            // divThree()
            let createdDiv = divThree();
            orderArr.push(createdDiv);
        }
        else if (cartImg.id === "four") {
            // divFour()
            let createdDiv = divFour();
            orderArr.push(createdDiv)
        }
        else if (cartImg.id === "five") {
            // divFive()
            let createdDiv = divFive();
            orderArr.push(createdDiv)
        } else if (cartImg.id === "six") {
            // divSix()
            let createdDiv = divSix();
            orderArr.push(createdDiv)
        } else if (cartImg.id === "seven") {
            // divSeven()
            let createdDiv = divSeven();
            orderArr.push(createdDiv)
        } else if (cartImg.id === "eight") {
            // divEight()
            let createdDiv = divThree();
            orderArr.push(createdDiv)
        } else if (cartImg.id === "nine") {
            // divNine()
            let createdDiv = divNine();
            orderArr.push(createdDiv)
        }
        else {
            console.log("No cartImg at selected");
        }

    });


});


function addCount(index) {
    count += 1; 
    countTxt.innerText = count;
     
}


function minusCount(index) {
   
    count -= 1;
    countTxt.innerText = count;
 
} 

function divOne(currentCount) {
    cartTotImg.classList.add("cart-btn1");
    let divOne1 = document.createElement("div");
    divOne1.innerHTML = `
        <div>
            <p> Waffle with Berries</p>
            <p> ${currentCount}x @$5.50 $ 
              ${currentCount * 5.50}</p>
        </div>
    `;
    //creating x img
    let divOneImg = document.createElement("img");
    divOneImg.src = './images/icon-remove-item.svg';
    divOneImg.classList.add("divOneImg");

    // add class to style the div
    divOne1.classList.add("jsdivs");

    // appending the x img
    divOne1.appendChild(divOneImg);

    // append to cart
    cartTotalDiv.prepend(divOne1);

    // delete logic
    divOneImg.addEventListener("click", () => {
        divOne1.remove();
    });

    return divOne1;  // return the created div
}



function divTwo() {
 
    cartTotImg.classList.add("cart-btn1");
    //creating a div
    let divTwo2 = document.createElement("div");
    divTwo2.innerHTML = `
        <div>
          <p> Vanilla Bean creme Brulee</p>
          <p> ${count}x  @$7.00  $
          ${count * 7.00}</p>
        </div>
        `;
    //remove img
    let divTwoImg = document.createElement("img");
    divTwoImg.src = './images/icon-remove-item.svg';
    divTwoImg.classList.add("divOneImg")
    divTwo2.appendChild(divTwoImg);

    divTwo2.classList.add("jsdivs");

    cartTotalDiv.prepend(divTwo2);


    divTwoImg.addEventListener("click", () => {
        divTwo2.remove()
    })
    return divTwo2;
}

function divThree() {
   
    cartTotImg.classList.add("cart-btn1");
    let divThree3 = document.createElement("div");
    divThree3.innerHTML = ` 
        <div>
        <p>Macaron Mix of Five</p>
        <p> ${count}x  @$8.00 $
        ${count * 8.00}</p>
        </div>
        `;
    //remove img
    let divThreeImg = document.createElement("img");
    divThreeImg.src = './images/icon-remove-item.svg'
    divThreeImg.classList.add("divOneImg");
    // append the img to the div
    divThree3.appendChild(divThreeImg);
    //adding class to the div 
    divThree3.classList.add("jsdivs");
    // append the div to the cart-total html
    cartTotalDiv.prepend(divThree3);
    //
    divThreeImg.addEventListener("click", () => {
        divThree3.remove();
    });
    return divThree3;
}

function divFour() {
    cartTotImg.classList.add("cart-btn1");
    let divFour4 = document.createElement("div");
    divFour4.innerHTML = `
    <div>
        <p>Classic Tiramisu</p>
        <p> ${count}x  @$5.50 $
        ${count * 5.50}</p>
        </div>
        `;

    //remove img
    let divFourImg = document.createElement("img");
    divFourImg.src = './images/icon-remove-item.svg';
    divFourImg.classList.add("divOneImg");
    divFour4.appendChild(divFourImg);

    divFour4.classList.add("jsdivs");

    cartTotalDiv.prepend(divFour4);
    //
    divFourImg.addEventListener("click", () => {
        divFourImg.remove();
    });
    return divFour4;
}

function divFive() {
    cartTotImg.classList.add("cart-btn1");
    let divFive5 = document.createElement("div");
    divFive5.innerHTML = ` 
        <div>
         <p>Pistachio Baklava</p>
         <p> ${count}x  @$4.00  $4.00</p>
        </div>
        `;

    //remove img
    let divFiveImg = document.createElement("img");
    divFiveImg.src = './images/icon-remove-item.svg';
    divFiveImg.classList.add("divOneImg")
    divFive5.appendChild(divFiveImg);
    divFive5.classList.add("jsdivs")

    cartTotalDiv.prepend(divFive5);
    //
    divFiveImg.addEventListener("click", () => {
        divFive5.remove();
    });
    return divFive5;
}

function divSix() {
    cartTotImg.classList.add("cart-btn1");
    let divSix6 = document.createElement("div");
    divSix6.innerHTML = ` 
       <div>
        <p>Lemon Merringue Pie</p>
        <p> ${count}x  @$5.00 $
        ${count * 5.00 }</p>
        </div>
        `;

    //remove img
    let divSixImg = document.createElement("img");
    divSixImg.src = './images/icon-remove-item.svg';
    divSixImg.classList.add("divOneImg")
    divSix6.appendChild(divSixImg);

    divSix6.classList.add("jsdivs");

    cartTotalDiv.prepend(divSix6);
    //
    divSixImg.addEventListener("click", () => {
        divSix6.remove();
    });
    return divSix6;
}

function divSeven() {
    cartTotImg.classList.add("cart-btn1");
    let divSeven = document.createElement("div");
    divSeven.innerHTML = ` 
       <div>
        <p>Red Velvet Cake</p>
        <p> ${count}x  @$4.50 $
        ${count * 4.50}</p>
        </div>
        `;

    //remove img
    let divSevenImg = document.createElement("img");
    divSevenImg.src = './images/icon-remove-item.svg';
    divSevenImg.classList.add("divOneImg")
    divSeven.appendChild(divSevenImg);
 
    divSeven.classList.add("jsdivs");

    cartTotalDiv.prepend(divSeven);
    //
    divSevenImg.addEventListener("click", () => {
        divSeven.remove();
    });
    return divSeven;
}

function divEight() {
    cartTotImg.classList.add("cart-btn1");
    let divEight8 = document.createElement("div");
    divEight8.innerHTML = ` 
       <div>
        <p>Salted Caramel Brownie</p>
        <p> ${count}x  @$4.50 $
        ${count * 4.50}</p>
        </div>
        `;

    //remove img
    let divEightImg = document.createElement("img");
    divEightImg.src = './images/icon-remove-item.svg';
    divEightImg.classList.add("divOneImg")
    divEight8.appendChild(divEightImg);

    divEight8.classList.add("jsdivs");

    cartTotalDiv.prepend(divEight8);
    //
    divEightImg.addEventListener("click", () => {
        divEight8.remove();
    });
    return divEight8;

}

function divNine() {
    cartTotImg.classList.add("cart-btn1");
    let divNine9 = document.createElement("div");
    divNine9.innerHTML = ` 
        <div>
          <p>Vanilla Panna Cotta</p>
          <p> ${count}x  $6.50 $
          ${count * 6.50}</p>
        </div>
        `;

    //remove img
    let divNineImg = document.createElement("img");
    divNineImg.src = './images/icon-remove-item.svg';
    divNineImg.classList.add("divOneImg")
    divNine9.appendChild(divNineImg);


    divNine9.classList.add("jsdivs");
    cartTotalDiv.prepend(divNine9);

    //
    divNineImg.addEventListener("click", () => {
        divNine9.remove();
    });
    return divNine9;
}



function totalFunction() {
    let confirmDiv = document.createElement("div");
    confirmDiv.innerHTML = `
        <div>
            <span><img src="./images/icon-order-confirmed.svg" alt="icon-order-confirmed" class="mo-total-img"></span>
            <h2>Order Confirmed</h2>
            <p>We hope u enjoy your food! </p>
        </div>
    `;

    confirmDiv.classList.add("toogleDiv");
    // append stored cart item(s)
    orderArr.forEach(item => {
        confirmDiv.appendChild(item.cloneNode(true)); //show saved divs 
    });

    // create button INSIDE confirmDiv
    let startOrder = document.createElement("button");
    startOrder.innerText = "Start new Order";
     // optional reload page
    startOrder.addEventListener("click", () => { location.reload() });
    //append startOrder btn
    confirmDiv.appendChild(startOrder);
    //add class to start order
    startOrder.classList.add("Startorder")

    // finally add confirmDiv to wrapper
    toogleDiv.appendChild(confirmDiv);
    //making background drop color
    toogleDiv.classList.add("tooglejs");
    
}


