import Student from "../models/student.js";
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_\-+=])[A-Za-z\d@$!%*?&^#()_\-+=]{8,}$/
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
export const regiseter = async (req, res) => {
    try {
        //  console.log(req.body)
        const { name, email, password, course, skills } = req.body
        if (!name) {
            return res.status(400).json({
                message: "Please provide name"
            })
        }
        if (!email) {
            return res.status(400).json({
                message: "Please provide email"
            })
        }

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid Email"
            })
        }

        const existEmail = await Student.findOne({ email })
        console.log(existEmail)

        if (existEmail) {
            return res.status(400).json({
                message: "User already registered login"
            })
        }

        if (!password) {
            return res.status(400).json({
                message: "please provide password"
            })
        }

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: `
            Requirements:

At least 8 characters
At least 1 uppercase letter
At least 1 lowercase letter
At least 1 digit
At least 1 special character
            `
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            course,
            skills
        });
        return res.status(200).json({
            success: true,
            message: "Student registered successfully",
            student: student
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const login=async(req,res)=>{
    try{
        const{email,password}=req.body
        if(!email){
            return res.status(400).json({
                message:"please provide email"
            })
        }

        if(!emailRegex.test(email)){
            return res.status(400).json({
                message:"Invalid Email"
            })
        }

        const existUser=await Student.findOne({email});
        if(!existUser){
            return res.status(404).json({
                message:"User not Found register first"
            })
        }

        let comparedPassword=await bcrypt.compare(password,existUser.password);

        if(!comparedPassword){
            return res.status(400).json({
                message:"Incorrect Password"
            })
        }

        let token=jwt.sign({email:email,id:existUser._id},
            "this is a secret key",
            {expiresIn:'2d'})


        return res.status(200).json({
            success:true,
            message:"Token generated successfully",
            token:token
        })
    }catch(error){
        return res.status(500).json(
            {
                success:false,
                message:error.message
            }
        )
    }
}