import { request, response } from "express"
import User from "..//model/userModel.js"

export const create=async(request,response)=>
{ 
    try{
        const newUser= new User(request.body);
        const {email}=newUser;

        const userExist=await User.findOne({email})
        if (userExist){
            return response.status(400).json({message:"User already exists"})
        }
        const savedData= await newUser.save();
        //response.status(200).json(savedData);
        response.status(200).json({message:"User created successfully."});


    }
    catch(error){
        response.status(500).json({errorMessage:error.message})
    }

};

export const getAllUser= async(request,response)=>{
    try{
        const userData=await User.find();
        if (!userData ||userData.length===0){
            return response.status(404).json({
                message:"User data not found"

            });
        }
        response.status(200).json(userData);
        
    }
    catch(error){
        response.status(500).json({errorMessage: error.message});
    }
};

export const getUserById= async (request,response)=>
{ 
    
    try{
        const id =request.params.id;
        const userExist= await User.findById(id);
        if (!userExist){
            return response.status(404).json({
                message:"User not found"

            });
        }
        response.status(200).json(userExist);

    }
    catch(error)
    {response.status(500).json({errorMessage:error.message});

    }
};

export const update=async(request,response)=>{

    try{
        const id =request.params.id;
        const userExist= await User.findById(id);
        if (!userExist){
            return response.status(404).json({
                message:"User not found"

            });
        }
        const updatedData= await User.findByIdAndUpdate(id,request.body,{
            new:true
        })
        //response.status(200).json(updatedData);
        response.status(200).json({message:"User updated successfully."});

    }

    catch(error)
    {response.status(500).json({errorMessage:error.message});

    }

};

export const deleteUser=async(request,response)=>{
    try{
        const id =request.params.id;
        const userExist= await User.findById(id);
        if (!userExist){
            return response.status(404).json({message:"User not found"});
        }
        await User.findByIdAndDelete(id);
        response.status(200).json({message:"User deleted successfully."});
    

    }
    catch(error){
        response.status(500).json({errorMessage:error.message});
    }
};