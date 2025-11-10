
const mysql=require('mysql2');

const db=mysql.createConnection({
    
    host:"localhost",
    user:"root",
    password:"",
    database:"edugaon"
}); 
db.connect((error)=>{
    if(error){
        console.log("mysql connection failed"+error);
    }
    else{
        console.log("mysql connected successfully");
    }
});

module.exports=db;
