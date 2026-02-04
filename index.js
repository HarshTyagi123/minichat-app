const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require('./models/chat.js');
const methodOverride = require("method-override");

//const { read } = require("fs");

const ejsLayouts = require('express-ejs-layouts');
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
//
app.use(ejsLayouts);
//
app.set('layout', 'layouts/boilerplate');
//
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"))
const session = require("express-session")
const passport = require("passport")
const LocalStrategy = require("passport-local")
const User = require("./models/user.js")
const userRouter = require("./routes/user.js")

let chat1 = new Chat({
    from: "harsh",
    to: "deepak",
    msg: "hii what are you doing",
    created_at: new Date()
})

chat1.save();

main()
.then(()=>{
    console.log("connection succesful");
}).catch(err => console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}


app.get("/",(req,res)=>{
    res.send("servver working");
})

const sessionOptions = {
    secret: "mysecretcode",
    resave: false,
    saveUninitialized: true
}
app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get("/demouser", async(req,res)=>{
    let fakeUser = new User({
        email: "user@123",
        username: "delta-student"
    })
    let registeredUser = await User.register(fakeUser,"helloworld")
    res.send(registeredUser)
})

app.use("/",userRouter)




// index route

app.get("/chats",async (req,res)=>{
    let chats = await Chat.find();
   // console.log(chats);
   res.render("index.ejs",{chats});
})

//new chat

app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
})



app.post("/chats",(req,res)=>{
    let {from,to,msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    })
    newChat.save()
    .then((res)=>{
        console.log("chat saved succesfully")
    }).catch((err)=> console.log(err));


    res.redirect('/chats');
    
})

app.get("/chats/:id/edit",async (req,res)=>{
    let {id} =req.params;
    let chat = await Chat.findById(id)
    res.render("edit.ejs",{chat});
})

app.put("/chats/:id",async (req,res)=>{
    let {id} = req.params;
    let {msg: newMsg} = req.body;
    let updatedChat =await Chat.findByIdAndUpdate(
        id,
        {msg: newMsg},
        {runValidators: true, new: true}
    )
    console.log(updatedChat);
    res.redirect("/chats");
})

app.delete("/chats/:id", async (req,res)=>{
    let {id} = req.params;
    let deletedchat = await Chat.findByIdAndDelete(id)
    console.log(deletedchat);
    res.redirect("/chats");
})

//

app.get('/signup', (req, res) => {
    res.render('users/signup', { title: 'Signup' });
});

//


app.listen(8080,(err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("server is running on port 8080");
    }
})