import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import user from "../models/userModel.js";

const generateToken = (userId) => {

  return jwt.sign({id : userId},process.env.JWT_SECRET,{expiresIn : '7d'});
}

export const registerUser = async (req,res) => {
 try {
  const {name,email,password} = req.body;

  const userExist = await user.findOne({email});

  if(userExist) {
    return res.status(400).json({success : false,message : "user already exist"});
  }

  if(password.length < 8) {
    res.status(400).json({success : false,error : "password must be at;eat of  8 characters "});
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password,salt);

  const User =  await user.create({name,email,password : hashedPassword});

  res.status(201).json({success : true,_id : User._id,name : User.name,email : User.email,token : generateToken(User._id)});

  }
  catch(error) {
    res.status(500).json({message : "server error",error : error.message})
  }
}

export const LoginUser = async (req,res) => {
  try {
    const {email,password} = req.body;
    const User = await user.findOne({email});

    if(!User) {
      return res.status(500).json({message : "user doesn't exists"});
    }

    const isMatch = await bcrypt.compare(password,User.password);

    if(!isMatch) {
        return res.status(500).json({message : "invalid credentials"});    
    }

    res.status(200).json({
      _id : User._id,
      email : User.email,
      token : generateToken(User._id)
    })
  }
  catch(error) {
    res.status(500).json({message : "server error",error : error.message})
  }
}

export const getUserProfile = async (req,res) => {

  try {
   const User = await user.findById(req.user.id).select('-password');
   if(!User) {
    return res.status(400).json({message : "user not found "});
   }
   res.json(user);
  }
  catch(error) {
    res.status(500).json({message : "server error",error : error.message});
  }
}