const User=require('../models/userModel')

const addEntries=async (req, res) => {
  try {
    const { email, name,phone } = req.body;

    const user = await User.create({
      email,
      name,
      phone
    });
    res.status(201).send(`User with name ${name} successfully added`);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
}
const getEntry =async (req, res) => {
  try {
    const users = await User.findAll();

    if (users.length === 0) {
      return res.status(404).send("No users found");
    }

    res.status(200).json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
}
const updateEntry = async (req,res)=>{
    try {
        const {id}= req.params;
        const { name, phone, email } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).send("User is not found");
    }

    user.name = name;
    user.phone = phone;
    user.email = email;
    await user.save();

        res.status(200).send("User has been updated!")
    } catch (error) {
        res.status(500).send("User cannot be updated");
    }
}
const deleteEntry= async(req,res)=>{
    try {
        const {id}= req.params;
        const user= await User.destroy({
            where:{
                id:id
            }
        });
        
        if(!user){
            res.status(404).send('User is not found');
        }
        res.status(200).send('User is deleted');
        
    } catch (error) {
        console.log(error);
        res.status(500).send('Error encountered while deleting.');
    }
}
module.exports={addEntries,getEntry,updateEntry,deleteEntry};