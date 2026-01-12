let cart = JSON.parse(localStorage.getItem("cart")) || [];

function toggleMenu(){
 document.querySelector(".sidebar").classList.toggle("active");
 document.querySelector(".overlay").classList.toggle("active");
}

function saveCart(){
 localStorage.setItem("cart", JSON.stringify(cart));
 updateCartBadge();
 renderCart();
}

function addToCart(name, price){
 let item = cart.find(i=>i.name===name);
 item ? item.qty++ : cart.push({name,price,qty:1});
 saveCart();
 toast("Ditambahkan");
}

function changeQty(i,d){
 cart[i].qty+=d;
 if(cart[i].qty<=0) cart.splice(i,1);
 saveCart();
}

function clearCart(){
 cart=[];
 saveCart();
}

function renderCart(){
 let list=document.getElementById("cartList");
 let total=document.getElementById("totalHarga");
 if(!list) return;
 let t=0; list.innerHTML="";
 cart.forEach((i,n)=>{
  t+=i.price*i.qty;
  list.innerHTML+=`
  <div class="cart-item">
    ${i.name}
    <button onclick="changeQty(${n},-1)">−</button>
    ${i.qty}
    <button onclick="changeQty(${n},1)">+</button>
    <button onclick="cart.splice(${n},1);saveCart()">❌</button>
  </div>`;
 });
 total.innerText="Rp "+t;
}

function checkoutWhatsApp(){
 let msg="Pesanan:%0A";
 let total=0;
 cart.forEach(i=>{
  msg+=`${i.name} x${i.qty}%0A`;
  total+=i.price*i.qty;
 });
 msg+=`Total: Rp ${total}`;
 window.open("https://wa.me/62895413602029?text="+msg);
}

function updateCartBadge(){
 let b=document.getElementById("cartBadge");
 if(!b) return;
 b.innerText=cart.reduce((s,i)=>s+i.qty,0);
}

/* LOGIN */
function loginUser(){
 let u=username.value;
 localStorage.setItem("user",u);
 renderProfile();
}

function renderProfile(){
 let u=localStorage.getItem("user");
 if(!loginBox) return;
 loginBox.style.display=u?"none":"block";
 profileBox.style.display=u?"block":"none";
 userName.innerText=u||"";
}

function logoutUser(){
 localStorage.removeItem("user");
 renderProfile();
}

/* ADMIN */
function adminLogin(){
 if(adminUser.value==="admin"&&adminPass.value==="123"){
  localStorage.setItem("admin","yes");
  location.href="admin.html";
 } else alert("Salah");
}
if(location.pathname.includes("admin.html") && localStorage.getItem("admin")!=="yes"){
 location.href="admin-login.html";
}
function adminLogout(){
 localStorage.removeItem("admin");
 location.href="admin-login.html";
}

function toast(t){
 let d=document.createElement("div");
 d.className="toast"; d.innerText=t;
 document.body.appendChild(d);
 setTimeout(()=>d.remove(),2000);
}

document.addEventListener("DOMContentLoaded",()=>{
 renderCart(); updateCartBadge(); renderProfile();
});
