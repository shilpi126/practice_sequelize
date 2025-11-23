
const User = require('../modal/userModal');


const addUser = async(req,res)=>{
    const {email,name}=req.body;
    try{
        const user = await User.create({
            email:email,
            name:name
        })

        console.log(user);
        res.status(201).send(`User with name : ${name} is created`);

    }catch(err){
        res.status(500).send('Unable to make an entry.');
    }
}



const getData = async (req,res) => {

    try{
        const users = await User.findAll();

        if(!users){
            res.status(404).send("User not found");
        }
        
        
        //console.log(users);
        res.status(200).send(users);

    }catch(err){
        res.status(500).send(err.message);
    }
}



module.exports = {
    addUser,
    getData
};