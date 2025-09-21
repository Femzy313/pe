

let menuBar = document.querySelector('.logo-container img');
let menuOptions = document.querySelector('.links-container');
menuBar.addEventListener('click', () => {
    menuOptions.classList.toggle('active')
})



const product = [
    {
        id: 0,
        image: '722e908801f4a2bdfe363a0a25a4ade2.jpg',
        title: 'Round Neck',
        price: 10000,
    },
    {
        id: 1,
        image: '529d04bc97dbed06345f403ecc18d09c.jpg',
        title: 'Round Neck',
        price: 15000,
    },
    {
        id: 2,
        image: '722e908801f4a2bdfe363a0a25a4ade2.jpg',
        title: 'Round Neck',
        price: 11000,
    },
    {
        id: 3,
        image: '46720dacf89fe86096d7157cddbf7ff8.jpg',
        title: 'Round Neck',
        price: 10500,
    },
    {
        id: 4,
        image: '924720f232ea063ead0e0bab398aa590.jpg',
        title: 'Round Neck',
        price: 16000,
    },
    {
        id: 5,
        image: 'ddb1fc9fd116194f637521160c70526c.jpg',
        title: 'Round Neck',
        price: 13000,
    },
    {
        id: 6,
        image: 'e9afc3bd25de00d9aaf9183e012ef7b9.jpg',
        title: 'Round Neck',
        price: 18000,
    },
    {
        id: 7,
        image: 'ea6b17d7e721158aa7b08f3925c8404d.jpg',
        title: 'Round Neck',
        price: 12500,
    },
    {
        id: 8,
        image: 'ebfd66967243f872a87152fc542ea309.jpg',
        title: 'Round Neck',
        price: 12000,
    },
    {
        id: 9,
        image: '5b6a8285f6f15454f251f51390cc6b77.jpg',
        title: 'Round Neck',
        price: 10500,
    },
    {
        id: 10,
        image: 'fff9f3e48f6cbfdcc4cfa431f47aebf1.jpg',
        title: 'Round Neck',
        price: 9000,
    },
    {
        id: 11,
        image: '45f5e25410f2c5b4cb4ce1199bb11ae0.jpg',
        title: 'Round Neck',
        price: 11500,
    }
]



const body = document.querySelector('body');
const cartItem = document.getElementById('cartItem');
const sideBar = document.querySelector('.sidebar');
products = document.getElementById('products'); let countno = document.getElementById('count');
products = document.getElementById('products'); 
let totalPrice = document.getElementById('total');
let removeCart = document.querySelector('.fa-trash');
let confirmButton = document.querySelector('.confirm-btn')
let orderFormIframe = document.getElementById('order-from-iframe');



function onInIt() {
    product.forEach((item, key) => {
        let div = document.createElement("div");
        div.classList.add("item")
        products.classList.add("item");
       

        
        div.innerHTML = `<div class=   'product-container' >
          <div class='product-container img'>
           <img class='images' 
            src=${item.image}>
           </div> 
           <div class='name-price-container'>
           <h1>${item.title}</h1>
           <p>$ ${item.price}.00 </p> </div> 
           "<button onclick='addtocart(${key})' class="button-add-to-cart">Add to cart</button>"  
           </div>`

           products.appendChild(div);
    })
}

onInIt();

let btn = document.querySelectorAll('.button-add-to-cart')

/*
btn.addEventListener('click', ()=>{
   
})*/

removeCart.addEventListener('click', () => {
    sideBar.classList.remove("active");
})

let total = 0;
const cartItems =[];
function addtocart (productid, index){
    sideBar.classList.add("active");
    const selectedProduct = product.find(p =>p.id===productid)
    if (!selectedProduct) return;
    selectedProduct.quantity = 1;
    let carts = document.createElement("div");
    carts.className = 'order';
        carts.innerHTML=`<img src="${selectedProduct.image}" class='order-image'>
        <div class='order-title'>${selectedProduct.title}</div>
        <div class='order-price'>${selectedProduct.price}</div>
        <img onclick='delElement(this)' src='icon-remove-item.svg' class='remove-item'></img>`;
        console.log(carts)
        cartItem.appendChild(carts);

       
        
        
        
         const cartItemsInput = document.getElementById('cart-items');
         cartItemsInput.value += (`Title: ${selectedProduct.title}, Price: ${selectedProduct.price}\n`);
        

        
        
         
        // number of items in the carts.
        const count =cartItem.children.length
         console.log(count)
         countno.innerHTML = `<p id="count">(${count})</p>`;

         console.log(typeof selectedProduct.price, selectedProduct.price)
         //console.log("price:", product.price)
         //console.log("Type:", typeof product.price)
         
         //const prices = (product.price.replace);
            total += selectedProduct.price
            console.log(total)
            totalPrice.innerHTML = `<p id="total"><strong>$ ${total}.00</strong></p>`;

            
            

           
         //totalprice = 0;
         //let lo = products[0].price + products[1].price
         //console.log(lo)
          
    
       

         //totalprice += parseInt(products.price * cartItem.children.length)
         //console.log(totalprice)
         
        //cartItems.push(products)

          
}



        


function delElement(btn){
    const itemRemove = btn.parentElement;
    itemRemove.remove();
    const count = cartItem.children.length;
    countno.innerHTML = `<p id="count">(${count})</p>`;
    const price = parseInt(itemRemove.querySelector('.order-price').textContent);
    total -= price;
    document.getElementById('total').innerText = `$ ${total}.00`;
}



function showForm () {
    document.querySelector('.overlay').style.display = 'block';
    document.getElementById('form').style.display = 'flex';
}
let names = document.getElementById('names').value;
let phoneNumber = document.getElementById('phoneNumber').value;
let whatsappumber = document.getElementById('whatsappumber').value;
let state = document.getElementById('state').value;
let address = document.getElementById('address').value;
let no = document.getElementById('no').value;
let size = document.getElementById('size').value;
let date = document.getElementById('date').value;
 function orderProduct (e){
        
    }
   
function hideForm (){
    document.querySelector('.overlay').style.display = 'none';
    document.getElementById('overlay2').style.display = 'none';
}



function orderReceived(e) {
    e.preventDefault();
    //document.querySelector('.overlay2').style.display = 'none';
    document.querySelector('.overlay').style.display = 'none';
    document.getElementById('overlay2').style.display = 'block';
    sideBar.classList.remove("active");

    
}
function successMessage(){
    document.getElementById('overlay2').style.display = 'none';

    //clearCart();
}
/*function clearCart(){
    console.log("clearing cart.....")
    document.getElementById("cartItem").innerHTML = "";
    cartItem = [];
    total = 0;
    document.getElementById('total').innerText =  `${total}.oo`;
    document.getElementById('count').innerHTML = "(0)";
}*/
/*
let productList = product.map((product) => {
            return `${product.title} & ${product.price}`;
        }).join("\n");
    let templateParams = {
        user_name: names,
        user_phone: phoneNumber,
        user_number: whatsappumber,
        user_state: state,
        user_address: address,
        user_no: no,
        user_size: size,
        deliver_date: date,
        products: productList,
}*/

/*
const formattedcart = product.map( (product)=>{
    `item.name (title:${product.title}, price: ${product.price})`
});
const cartItemsInput = document.getElementById('cart-items');
cartItemsInput.value = formattedcart;
*/

emailjs.init("N2IZgeaumsrzxbhNk");
document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_sv8oept", "template_prsvmke", form, "N2IZgeaumsrzxbhNk")
    .then(() => {
        document.getElementById('overlay2').style.display = 'none';
        alert("message sent successfully!");
        this.reset();
    }, (error) => {
        alert("Failed to send message. Try again.");
        console.log(error);
    })
})


//LINKING SOCIAL MEDIA
function openWhatsapp() {
    const phoneNumber = "2348145582190";
    const message = "Hello, I'm interested in your service!";
    const encodedMessage = encodeURIComponent(message);
  const whatsapplink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsapplink, "_blank")
}
document.getElementById("gmail")
gmail.addEventListener('click', ()=> {
    window.open(" https://mail.google.com/mail/?view=cm&to=atoyebipeter2002@gmail.com&su=Hello&body=I'd like to contact you.", "_blank")
   
})



/*
 function calculteTotal (){
    let total = 0;
    cartItems.forEach(product =>{
        total += cartItems.price * 1;
        console.log(total)
        //const price = parseFloat(products.price.replace(/[^]/g,'')) || 0;
        //console.log(total)
    })
 }*/
 
  

  
const quantity = document.getElementById('quantity')

cartItems.forEach(product => {
    
    //const priceString = product?.price??'#0';
    //const price = parseFloat(priceString.replace(/[^\d]/g, '')) || 0;
    
    //console.log(`product: product.title, price:{price}`);
    totalprice += product.price * product.quantity;
    console.log(totalprice)
});




   /* const total = cartItems.reduce((sum, item) =>{
       
         if (product && product.price){
            const price = parseFloat(priceString.replace(/[^\d]/g, ''));
            return sum + price;
        }
       
    }, 0);
    console.log(total)*/
   /* 
    let total = 0; 
    cartItems.forEach(product => {
        let priceString = product.price
        console.log(product.price)
        //const priceString = product?.price?? '0';
     const prices = parseFloat(priceString.replace(/[^\d]/g,''));
     console.log(prices)
    total += prices;
    });
    console.log(total)
    /*let totalPrice = document.getElementById('total');
if (!totalPrice){
    totalPrice= document.createElement('div');
    totalPrice.id = 'total';
    cartItem.appendChild(totalPrice);
}
  console.log(`total: ${total}`)*/



/*
let checkOutList = [];
function addtocart(id){
    //console.log(id);
    console.log(product[id])
    
   if (checkOutList[id] == null){
        checkOutList[id] = product[id];
    }
    //sideBar.classList.add("active");
             checkOutList.forEach((item, key)=>{
             //checkOutList.push(item)
             //alert(item.price)
             //const itemhtml = `<img src=${item.image} width=80px
             //<h5>${item.title}</h5>
             //<p>${item.price}</p>`
             
             
             //const hide = document.createElement('div')
             sideBar.innerHTML = `<div class='cart-item'> 
              <div class='row-img'>
               <img class='rowing' src=${item.image}>
              </div>
              <p style=font-size:12px;'>${item.title}</p>
              <h2 style='font-size: 15px;'>$ ${item.price}.00</h2>`+
             "<img class='fa-trash' onclick='delElement' src='icon-remove-item.svg'></img></div>"    
             console.log(sideBar)
             //sideBar.appendChild(hide.removeChild(hide.firstChild)) 
             //const existingItems = sideBar.querySelectorAll('.cart-item');
             //const exists = Array.from(existingItems).some(item =>
               // item.querySelector('cart-item').textContent === title
             //);
    
            //sideBar.appendChild(hide)
                
    })
 }*/
 
/*
 function reloadCart(){
    //console.log(cartItem.innerHTML)
     cartItem.innerHTML="";
      checkOutList.forEach((item, key) =>{
        let carts = document.createElement("div");
        carts.innerHTML=`<img src="${item.image}">
        <div>${item.title}</div>
        <div>${item.price}</div>
        <hr/>`;

         cartItem.appendChild(carts);
      })
   
 }
 reloadCart();

 /*
 checkOutList.forEach((item,key)=>{
        cartItem.innerHTML =  `<div class='cart-item'> 
              <div class='row-img'>
               <img class='rowing' src=${item.image}>
              </div>
              <p style=font-size:12px;'>${item.title}</p>
              <h2 style='font-size: 15px;'>$ ${item.price}.00</h2>`+
             "<img class='fa-trash' onclick='delElement' src='icon-remove-item.svg'></img></div>"
     })

 
/*
const categories = [... new Set (product.map((item) =>{
    return item
}))]
let i =0;
document.getElementById('products').innerHTML = categories.map((items) => {
    let {image, title, price} = items;
    
    return(
        
        `<div class= 'product-container' >
          <div class='product-container img'>
           <img class='images' 
            src=${image}>
           </div> 
           <div class='name-price-container'>
           <h1>${title}</h1>
           <p>$ ${price}.00 </p> </div> 
           "<button onclick='addtocart(" + (i++) +")' class="button-add-to-cart">Add to cart</button>"  
           </div>` 
    )
}).join('');
 */

/*
var cart =[];

function addtocart(a){
  cart.push({...categories[a]});
  displaycart();
}

function displaycart(a){
  let j = 0; 
  document.getElementById("count").innerHTML=cart.length;
  if(cart.length==0){
     document.getElementById('cartItem') = "Your cart is Empty---";
  } else{
    document.getElementById('cartItem').innerHTML = cart.map((items)=> 
      {
        var {image, title, price} = items;
        total=total+price;
        document.getElementById("total").innerHTML = "$ "+total+" .00";
      return(
         `<div class='cart-item'> 
         <div class='row-img'>
         <img class='rowing' src=${image}>
         </div>
         <p style=font-size:12px;'>${title}</p>
         <h2 style='font-size: 15px;'>$ ${price}.00</h2>`+
         "<img class='fa-trash' onclick='delElement("+ (j++) +")' src='icon-remove-item.svg'></img></div>"
      )
    }) .join('');
  }
}*/

/*
var cart = [];
function addtocart (id){
    console.log(id)
}
/*
function addtocart(a){
    cart.push({...categories[a]});
    displaycart()
}
console.log(addtocart)

function displaycart(a){
    let j = 0;
    document.getElementById("count").innerHTML=cart.length;
    if (cart.length==0){
        document.getElementById('cartItem').innerHTML  = "Your cart is Empty";
    } else{
       let myCart = document.getElementById('cartItem')
        myCart.innerHTML = cart.map((items)=> 
            {
             var {image, title, price} = items;
             console.log(items)

            return(
               `<div class='cart-item'> 
              <div class='row-img'>
               <img class='rowing' src=${image}>
              </div>
              <p style=font-size:12px;'>${title}</p>
              <h2 style='font-size: 15px;'>$ ${price}.00</h2>`+
             "<img class='fa-trash' onclick='delElement("+ (j++) +")' src='icon-remove-item.svg'></img></div>"
      )
        }).join('');
    }
} */
/*
let cart =[];


function addtocart(e){
let j = 0;

document.getElementById("count").innerHTML=cart.length;
if (cart.length == 0){
    document.querySelector('.cartItem') = "Your cart is Empty";
    document.getElementById('total').innerHTML ="$ "+0+".00";
} else{
    document.getElementById('cartItem').innerHTML = cart.map((items)=>{
        var {image, title, price} = items;
        total=total+price;
        document.getElementById("total").innerHTML = "$ "+total+" .00";
        return(
             `<div class='cart-item'> 
         <div class='row-img'>
         <img class='rowing' src=${image}>
         </div>
         <p style=font-size:12px;'>${title}</p>
         <h2 style='font-size: 15px;'>$ ${price}.00</h2>`+
         "<img class='fa-trash' onclick='delElement("+ (j++) +")' src='icon-remove-item.svg'></img></div>"
        )
    }).join('');
}
}
*/

//let button = document.querySelectorAll('.button-add-to-cart');
//let cartContainer = document.querySelector('.order-list');

/*button.forEach((button) => {
  button.addEventListener('click', ()=>{
    cartContainer.classList.add('cart')
    if (cart.length==0){

    }
})
})*/

/*const cart = [];
const button = document.querySelectorAll('.button-add-to-cart');
const productName = document.querySelector('.first-order .names');
const productName2 = document.querySelector('.second-order .names');
const resultDiv = document.querySelector('.first-order')
const resultDiv2 = document.querySelector('.second-order')



const orderContainer = document.querySelector('.order-list');
const removeOrderContainer = document.querySelector('.remove-cart img');
const newDiv = document.createElement('div')


removeOrderContainer.addEventListener('click', () => {
    orderContainer.classList.remove('cart');
})
button.forEach((button, index) => {
    button.addEventListener('click', () =>{
    orderContainer.classList.add('cart');
        if (index === 0){
            //resultDiv.innerHTML += 'round'
           productName.textContent += ('neck');
           resultDiv2.style.display = 'none'
        }
        else if(index === 1){ 
            //resultDiv.innerHTML += 'tshi'
            productName2.textContent += ('shirt')
            resultDiv2.style.display = 'block'
        } else if (index ===2){
            orderContainer.appendChild(newDiv)
        }
    
    });
})





/*
let show = ''
show = ''
myArray.forEach(item=>{
    show +=`<p>${myArray.name}</p>
    <p>${myArray.price}</p>


    <button class="case"    
     data-id="${item.id}"
     data-name="${item.name}"
     data-price="${item.price}"
     >Add to Cart</button>
     <button class="ham" data-id = "${item.id}">+</button>
    `
});

document.querySelector('.demo').innerHTML =show

*/
