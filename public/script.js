
function showPage(id){
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
window.scrollTo(0,0);
}

function closeModal(){
document.getElementById('productModal').style.display='none';
}

function viewProduct(name,price,category,image,description){
document.getElementById('modalTitle').innerText=name;
document.getElementById('modalPrice').innerText=price;
document.getElementById('modalCategory').innerText=category;
document.getElementById('modalImage').src=image;
document.getElementById('modalDescription').innerText=description;

document.getElementById('productModal').style.display='flex';
}

async function signup(){
const name=document.getElementById('sname').value;
const email=document.getElementById('semail').value;
const password=document.getElementById('spassword').value;

const res=await fetch('/signup',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({name,email,password})
});

const data=await res.json();
document.getElementById('signupmsg').innerText=data.message;

if(data.success){
showPage('login');
}
}

async function login(){
const email=document.getElementById('lemail').value;
const password=document.getElementById('lpassword').value;

const res=await fetch('/login',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({email,password})
});

const data=await res.json();

if(data.success){
localStorage.setItem('user',data.name);

document.getElementById('loginBtn').classList.add('hidden');
document.getElementById('signupBtn').classList.add('hidden');
document.getElementById('welcome').innerText='Welcome '+data.name;

showPage('home');
}else{
document.getElementById('loginmsg').innerText='Invalid login';
}
}

async function loadProducts(){
const res=await fetch('/products');
const products=await res.json();

const container=document.getElementById('products');

products.forEach(p=>{
container.innerHTML+=`
<div class="card">
<img src="${p.image}">
<div class="card-content">
<h3>${p.name}</h3>
<p>${p.description}</p>
<h4>${p.price}</h4>
<button class="btn" onclick="viewProduct('${p.name}','${p.price}','${p.category}','${p.image}','${p.description}')">View Details</button>
</div>
</div>
`;
});
}

window.onload=()=>{
loadProducts();

const user=localStorage.getItem('user');

if(user){
document.getElementById('loginBtn').classList.add('hidden');
document.getElementById('signupBtn').classList.add('hidden');
document.getElementById('welcome').innerText='Welcome '+user;
}
}


function searchProducts(){
const value=document.getElementById('searchInput').value.toLowerCase();

document.querySelectorAll('#products .card').forEach(card=>{
const text=card.innerText.toLowerCase();

if(text.includes(value)){
card.style.display='block';
}else{
card.style.display='none';
}
});
}

function submitPart(){
alert('Your vehicle part request has been submitted successfully!');
}


function toggleSearch(){
const bar=document.getElementById('searchBar');

if(bar.style.display==='flex'){
bar.style.display='none';
}else{
bar.style.display='flex';
}
}

function sendMechanicAlert(){
alert('Mechanics have received your repair request!');
}
