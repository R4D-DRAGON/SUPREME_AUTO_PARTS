
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
const db = new sqlite3.Database('./database/store.db');

app.use(bodyParser.json());
app.use(express.static('public'));

db.serialize(() => {

db.run(`CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT UNIQUE,
password TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS products(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
price TEXT,
category TEXT,
image TEXT,
description TEXT
)`);

db.run(`INSERT OR IGNORE INTO products(id,name,price,category,image,description)
VALUES
(1,'Turbo Engine','$450','Engine','https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1000','Imported turbo engine system'),
(2,'LED Headlight','$150','Lights','https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000','Premium LED headlight'),
(3,'Brake System','$220','Brakes','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000','Heavy duty brake system'),
(4,'Alloy Wheel','$380','Wheels','https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000','Sport alloy wheel set')
`);

});

app.post('/signup',(req,res)=>{
const {name,email,password}=req.body;

db.run(
'INSERT INTO users(name,email,password) VALUES(?,?,?)',
[name,email,password],
function(err){
if(err){
return res.json({success:false,message:'User already exists'});
}
res.json({success:true,message:'Signup successful'});
});
});

app.post('/login',(req,res)=>{
const {email,password}=req.body;

db.get(
'SELECT * FROM users WHERE email=? AND password=?',
[email,password],
(err,user)=>{
if(user){
res.json({success:true,name:user.name});
}else{
res.json({success:false,message:'Invalid login'});
}
});
});

app.get('/products',(req,res)=>{
db.all('SELECT * FROM products',(err,rows)=>{
res.json(rows);
});
});

app.listen(3000,()=>console.log('Running on http://localhost:3000'));
