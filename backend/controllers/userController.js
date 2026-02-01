import userModel from '../models/userModel.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


const createToken =(id)=>{
    return jwt.sign({ id }, process.env.JWT_SECRET);
}
//user Login Route

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if user exists
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: 'User does not exist' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const token = createToken(user._id);
            res.json({success:true, token})
        }else{
            res.json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
      console.log(error);  
        res.json({ success: false, message: error.message });
    }
}

//user Register Route 
const registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body;
        // Check if user already exists
        const exits= await userModel.findOne({ email });
        if (exits) {
            return res.json({success: false, message: 'User already exists' });
        }
        // validate password and checking strong password
        if(!validator.isEmail(email)){
            return res.json({success: false, message: 'Please Enter a valid email' });
        }
        if(password.length < 8){
            return res.json({success: false, message: 'Password must be at least 6 characters long' });
        }
        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name,
            email,
            password: hashedPassword,
        })
        const user = await newUser.save();
        const token = createToken(user._id);

        res.json({success:true, token})


    }catch(error) {
        console.log(error);
        res.json({success:false,message :error.message});
    }
}

//Admin Login Rote
const adminLogin=async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if admin credentials are correct
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASS) {
            const token = jwt.sign(email+password, process.env.JWT_SECRET);
            res.json({ success: true, token });
        } else {
            return res.json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

export { loginUser, registerUser, adminLogin };
