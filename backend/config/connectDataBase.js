
const mongoose=require('mongoose');
const connectDataBase=()=>
{
    mongoose.connect(process.env.DB_URL).then((con)=>
    {
        console.log("Mango DB connected to host:"+con.connection.host)
    })
};

module.exports=connectDataBase