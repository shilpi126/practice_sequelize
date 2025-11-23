const {Sequelize} = require('sequelize');

const sequelize = new Sequelize('practice_db', 'root','greatJob108',{
    host:'localhost',
    dialect:'mysql',
    
});


(async () =>{
try{
await sequelize.authenticate();
}catch(err){
    console.log(err);
}
})();



module.exports = sequelize;