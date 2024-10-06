const mongoose = require('mongoose');
const Chat = require('./models/chat.js');
main()
.then((req,res)=>{
    console.log("database connected succesfully");
}).catch((err) => console.log(err))

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp")
}

let allchat = ([
    {
    from: "harsh",
    to: "deepak",
    msg: "hii what are you doing",
    created_at: new Date()
    },
    {
        from: "durgesh",
        to: "himanshu",
        msg: "hey send me the exam paper",
        created_at: new Date()
        },
        {
            from: "cjirag",
            to: "deva",
            msg: "you are free after tommarow",
            created_at: new Date()
            }


]);


Chat.insertMany(allchat);