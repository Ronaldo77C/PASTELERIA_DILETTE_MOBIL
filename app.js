const products = [
 {id:1,name:"Torta de chocolate",category:"Tortas y postres",price:78,image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",desc:"Bizcocho húmedo de chocolate, relleno cremoso y cobertura artesanal. Ideal para compartir."},
 {id:2,name:"Cheesecake de frutos rojos",category:"Tortas y postres",price:68,image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",desc:"Cheesecake suave con una capa de frutos rojos frescos y base crocante."},
 {id:3,name:"Torta tres leches",category:"Tortas y postres",price:65,image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80",desc:"Bizcocho esponjoso bañado en tres leches y decorado delicadamente."},
 {id:4,name:"Torta de zanahoria",category:"Tortas y postres",price:58,image:"https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=700&q=80",desc:"Con zanahoria, especias suaves y frosting cremoso."},
 {id:5,name:"Tarta de frutas",category:"Tortas y postres",price:62,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80",desc:"Masa delicada, crema pastelera y frutas de temporada."},
 {id:6,name:"Brownie artesanal",category:"Dulces",price:12,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",desc:"Brownie de chocolate intenso, suave por dentro y con corteza delicada."},
 {id:7,name:"Galletas surtidas",category:"Dulces",price:18,image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80",desc:"Selección de galletas horneadas en pequeños lotes."},
 {id:8,name:"Helado de fresa",category:"Helados",price:15,image:"https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=700&q=80",desc:"Helado cremoso de fresa, refrescante y lleno de sabor."},
 {id:9,name:"Mini cheesecakes",category:"Packs",price:42,image:"https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=700&q=80",desc:"Pack de mini cheesecakes variados para compartir."},
 {id:10,name:"Empanaditas",category:"Salados",price:24,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",desc:"Empanaditas horneadas con relleno casero."}
];
let cart = JSON.parse(localStorage.getItem("dilettoCart")||"[]");
let selectedCategory="Todos", selectedProduct=products[0], quantity=1, deliveryType="delivery", selectedDate="";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], money=n=>"S/ "+Number(n).toFixed(2);
function saveCart(){localStorage.setItem("dilettoCart",JSON.stringify(cart));renderCart()}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function addToCart(id,qty=1){const p=products.find(x=>x.id===id),found=cart.find(x=>x.id===id);if(found)found.qty+=qty;else cart.push({id,qty});saveCart();toast(`${p.name} agregado al carrito`)}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){
 const count=cart.reduce((a,x)=>a+x.qty,0),total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0);
 $("#cartCount").textContent=count;$("#miniCount").textContent=count;$("#miniTotal").textContent=money(total);$("#drawerTotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);
 const markup=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="drawer-product"><img src="${p.image}" alt=""><div><b>${p.name}</b><br><span>${x.qty} × ${money(p.price)}</span></div><button data-remove="${p.id}" aria-label="Eliminar">✕</button></div>`}).join("");
 $("#drawerItems").innerHTML=markup||'<p class="muted">Tu carrito está vacío por ahora.</p>';
 $("#miniCartItems").innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="mini-cart-item"><span>${x.qty} × ${p.name}</span><b>${money(p.price*x.qty)}</b></div>`}).join("")||'<p class="muted">Aún no agregaste productos.</p>';
 $("#checkoutItems").innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="summary-product"><img src="${p.image}" alt=""><div><b>${p.name}</b><br>${x.qty} × ${money(p.price)}</div><b>${money(p.price*x.qty)}</b></div>`}).join("")||'<p class="muted">No hay productos agregados.</p>';
 $$("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeFromCart(+b.dataset.remove)));
}
function productCard(p){return `<article class="product-card"><a href="#producto" data-detail="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="product-info"><h3><a href="#producto" data-detail="${p.id}">${p.name}</a></h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button></div></div></article>`}
function renderCatalog(){
 const q=$("#searchInput").value.toLowerCase(),filtered=products.filter(p=>(selectedCategory==="Todos"||p.category===selectedCategory)&&(p.name+" "+p.desc).toLowerCase().includes(q));
 $("#catalogList").innerHTML=filtered.map(p=>`<article class="catalog-item"><a href="#producto" data-detail="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div><h3><a href="#producto" data-detail="${p.id}">${p.name}</a></h3><p>${p.desc}</p><span class="price">${money(p.price)}</span></div><button class="add-btn" data-add="${p.id}">Agregar +</button></article>`).join("")||'<div class="empty-state">No encontramos productos con esa búsqueda.</div>';
 bindProductButtons();
}
function bindProductButtons(){
 $$("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(+b.dataset.add)));
 $$("[data-detail]").forEach(a=>a.addEventListener("click",()=>{selectedProduct=products.find(p=>p.id===+a.dataset.detail);quantity=1;renderDetail()}));
}
function renderDetail(){const p=selectedProduct;$("#productDetail").innerHTML=`<img src="${p.image}" alt="${p.name}"><div><span class="eyebrow">${p.category.toUpperCase()}</span><h1>${p.name}</h1><div class="detail-price">${money(p.price)}</div><p>${p.desc} Elaborado artesanalmente y preparado para acompañar tus momentos especiales.</p><p>• Preparación fresca<br>• Ingredientes seleccionados<br>• Presentación especial</p><div class="qty-control"><button id="qtyMinus">−</button><b id="qtyValue">${quantity}</b><button id="qtyPlus">+</button></div><button class="btn" id="detailAdd">Agregar al carrito</button></div>`;
 $("#qtyMinus").onclick=()=>{quantity=Math.max(1,quantity-1);$("#qtyValue").textContent=quantity};$("#qtyPlus").onclick=()=>{quantity++;$("#qtyValue").textContent=quantity};$("#detailAdd").onclick=()=>addToCart(p.id,quantity)}
function openCart(){$("body").classList.add("cart-open")}function closeCart(){$("body").classList.remove("cart-open")}
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=closeCart;$("#cartBackdrop").onclick=closeCart;
$("#drawerCheckout").onclick=closeCart;
$("#menuToggle").onclick=()=>$("#mainNav").classList.toggle("open");
$$(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
function route(){const id=location.hash.slice(1)||"inicio";$$(".page").forEach(p=>p.classList.toggle("active",p.id===id));if(id==="tipo-orden"){renderCart();$("#checkoutDate").value=selectedDate}window.scrollTo(0,0)}
window.addEventListener("hashchange",route);
$("#bestSellers").innerHTML=products.slice(0,4).map(productCard).join("");bindProductButtons();renderCatalog();renderCart();route();
$("#searchInput").addEventListener("input",renderCatalog);
$("#categoryChips").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;selectedCategory=b.dataset.category;$$(".chip").forEach(c=>c.classList.toggle("selected",c===b));renderCatalog()});
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){toast("Agrega al menos un producto antes de confirmar.");location.hash="#pedidos";return}if(!selectedDate){toast("Selecciona una fecha en el calendario.");location.hash="#calendario";return}const data=Object.fromEntries(new FormData(e.target));alert(`¡Gracias, ${data.name}! Tu pedido de ${money(cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0))} fue registrado como demostración. Fecha: ${selectedDate}.`);cart=[];saveCart();e.target.reset();location.hash="#inicio"});
$$(".choice").forEach(b=>b.addEventListener("click",()=>{deliveryType=b.dataset.delivery;$$(".choice").forEach(x=>x.classList.toggle("active",x===b));$("#deliveryFields").style.display=deliveryType==="delivery"?"block":"none"}));
let monthCursor=new Date();monthCursor.setDate(1);
function renderCalendar(){const y=monthCursor.getFullYear(),m=monthCursor.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate(),today=new Date();$("#monthLabel").textContent=new Intl.DateTimeFormat("es-PE",{month:"long",year:"numeric"}).format(monthCursor);let out=["D","L","M","M","J","V","S"].map(d=>`<span class="weekday">${d}</span>`).join("");for(let i=0;i<first;i++)out+="<span></span>";for(let d=1;d<=days;d++){const dt=new Date(y,m,d),past=dt.setHours(0,0,0,0)<new Date(today.getFullYear(),today.getMonth(),today.getDate()).getTime(),val=`${String(d).padStart(2,"0")}/${String(m+1).padStart(2,"0")}/${y}`;out+=`<button ${past?"disabled":""} class="${selectedDate===val?"selected":""}" data-date="${val}">${d}</button>`}$("#calendarGrid").innerHTML=out;$("#calendarGrid").querySelectorAll("[data-date]").forEach(b=>b.onclick=()=>{selectedDate=b.dataset.date;$("#selectedDateLabel").textContent="Fecha seleccionada: "+selectedDate;$("#checkoutDate").value=selectedDate;renderCalendar()});if(selectedDate)$("#selectedDateLabel").textContent="Fecha seleccionada: "+selectedDate}
$("#prevMonth").onclick=()=>{monthCursor.setMonth(monthCursor.getMonth()-1);renderCalendar()};$("#nextMonth").onclick=()=>{monthCursor.setMonth(monthCursor.getMonth()+1);renderCalendar()};renderCalendar();
const initialReviews=[["María Fernanda","La torta estuvo deliciosa, muy fresca y la presentación fue preciosa. ¡Volveré a pedir! ",5,products[0].image],["Andrea R.","Me encantó la atención y el cheesecake. Llegó muy bien presentado y a tiempo.",5,products[1].image],["Lucía T.","Los postres tienen un sabor increíble. Se nota el cuidado en cada detalle.",5,products[2].image],["Camila","Pedimos una caja surtida para compartir y todos quedaron felices.",5,products[8].image]];
function renderReviews(){const saved=JSON.parse(localStorage.getItem("dilettoReviews")||"[]"),all=[...saved,...initialReviews];$("#reviewList").innerHTML=all.map(r=>`<article class="review-card"><img src="${r[3]||products[0].image}" alt=""><div><h3>${r[0]}</h3><div class="stars">${"★".repeat(+r[2])}${"☆".repeat(5-+r[2])}</div><p>${r[1]}</p></div></article>`).join("")}
renderReviews();$("#reviewForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),r=[f.get("reviewer"),f.get("review"),f.get("rating"),products[0].image],saved=JSON.parse(localStorage.getItem("dilettoReviews")||"[]");saved.unshift(r);localStorage.setItem("dilettoReviews",JSON.stringify(saved));e.target.reset();renderReviews();toast("¡Gracias por compartir tu opinión!")});
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();toast("Inicio de sesión de demostración.")});
$("#registerForm").addEventListener("submit",e=>{e.preventDefault();const inputs=e.target.querySelectorAll("input");if(inputs[2].value!==inputs[3].value){toast("Las contraseñas no coinciden.");return}toast("¡Registro de demostración completado!");location.hash="#cuenta"});
$("#year").textContent=new Date().getFullYear();
