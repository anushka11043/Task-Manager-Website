import User from "../models/User.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


const generateToken = (userId) =>{
    return jwt.sign ({id: userId},
        process.env.JWT_SECRET,
        {expiresIn: "7d"}
    );
}

const registerUser = async(req, res) =>{
    try{
        const {name,email,password, profileImageURL,adminInviteToken} = req.body;


        //check if user already exists
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message: "User already exists"})
        }

        let role = 'member';
        if(adminInviteToken && adminInviteToken == process.env.ADMIN_INVITE_TOKEN){
            role = 'admin';
        }

        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        //create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            profileImageURL,
            role

        })

        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileImageURL: user.profileImageURL,
            token: generateToken(user._id),
        })
        
    }catch(error){
        res.status(500).json({message: "Server error", error:error.message})
    }


};

const loginUser = async(req, res) =>{
     
    try{
        const{email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message: "Email and password both are required"});

        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({message: "Invalid email or password"})
        }

        //compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({message: "Invalid email or password"});
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileImageURL: user.profileImageURL,
            token: generateToken(user._id),
        });
       

    }catch(error){
        res.status(500).json({message:"Server error", error: error.message})
    }

};

const getUserProfile = async(req, res)=>{
    try{
        const user = await User.findById(req.user.id).select("-password");
        if(!user){
            return res.status(404).json({message: "User not found"});
        }
        res.json(user);

    }catch(error){
        res.status(500).json({message:"Server error", error:error.message})
    }

};

const updateUserProfile = async(req,res)=>{
    try{

        const user = await User.findById(req.user.id);

        if(!user){
            return res.status(404).json({message: "User not found"})
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        if(req.body.password){
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(req.body.password, salt);
        };

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
             email: updatedUser.email,
             role: updatedUser.role,
             token: generateToken(updatedUser._id),
        });

    }catch(error){
        res.status(500).json({message:"Server error", error:error.message})
    }


}


export{registerUser,loginUser,getUserProfile,updateUserProfile};