const moongose=require('mongoose');
async function connectDB(){
    moongose.set('strictQuery',false);

    try{
        await moongose.connect(process.env.MONGO_URI)
        console.log('Database is Connected Successfully');
    }catch(err){
        console.log('Database connection error: ',err);
    }
}
module.exports=connectDB;