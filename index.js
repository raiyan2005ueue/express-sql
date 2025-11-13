const { faker } = require('@faker-js/faker');
const mysql = require("mysql2")
const express = require("express")
const app = express()
const path = require("path");
const methodoverride = require("method-override")

app.use(methodoverride("_method"));
app.use(express.urlencoded({extended: true}))
app.set("view engine" ,"ejs")
app.set("views", path.join(__dirname,"/views"))

const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    database: "delta_app",
    password: "00000000"
})

const createRandom = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),    
    faker.internet.email(),
    faker.internet.password(),        
  ];
};


// //inserting new data 
// let qu= "insert into user (id,username, email, password) values ?" ; // question mark is placeholders 
// //later they replaced with the user data 
// let data = [];

// for(let i=1; i <= 100; i++){
//    data.push(createRandom());
// }



// connection.end()
//home route
app.get("/",(req,res)=>{
    let qu = `select count(*)  from user`;
    try{
connection.query(qu,(err, result)=>{
    if(err) throw err;
    let count = result[0]["count(*)"]; 
    res.render('home.ejs',{count})
    })
    }catch(err){
    console.log(err);
    res.send("some erorr in database")
    }
    })

    //show route
    app.get("/user",(req,res)=>{
      let qu = "select * from user";
    try{
    connection.query(qu,(err, result)=>{
    if(err) throw err;
      res.render('users.ejs',{ result })
    })
    }catch(err){
    console.log(err);
    res.send("some erorr in database")
    }
    })

    //edit page route 
    app.get("/user/:id/edit",(req,res)=>{
      let {id} = req.params;
      let qu = `select * from user where id ='${id}'`
      // console.log(id);
      try{
    connection.query(qu,(err, result)=>{
    if(err) throw err;
    let user = result[0]
      res.render('edit.ejs',{user})
    })
    }catch(err){
    console.log(err);
    res.send("some erorr in database")
    }
  })


  //update route patch
  app.patch('/user/:id/', (req,res)=>{
     let {id} = req.params;
      let qu = `select * from user where id ='${id}'`
      const {password:formpassword, username:newusername} = req.body;
      try{
    connection.query(qu,(err, result)=>{
    if(err) throw err;
    let user = result[0];
    if(formpassword != user.password){
      res.send("wrong password")
    }else{
      let q2 = `update user set username='${newusername}' where id ='${id}'`;
      connection.query(q2,(err,result)=>{
        if(err) throw err;
        res.redirect('/user')
      })
    }
     
    })
    }catch(err){
    console.log(err);
    res.send("some erorr in database")
    }
    // res.send("updated")
  })
// console.log(createRandom());
app.listen(8080,(req, res)=>{
    console.log("sercer is started ");
    
})