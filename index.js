import express from 'express';
const app = express();

app.set('view engine','ejs')

app.get('/',(req,resp)=>{
    resp.render('home',{name:"om",age:30,cast:"newari"})
});

app.listen(2000);