const mysql = require('mysql2');
const database = mysql. createConnection({
    host : "localhost" ,
     user : "root" ,
     password : "Kaushal@#12" ,
     port : 3307,
     database : "library_db" 
});


database.connect((err) => {
    if(err) 
    {
        console.log ("database error:" ,err);
    }
    else 
    {
      console.log("database is connect");
    }
});

module.exports = database;


