const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password)
      return res.status(400).json({ msg: "All fields are required" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ msg: "User already exists" });

    const hash = await bcrypt.hash(password, 10);
    const profilephoto = "https://avatar.iran.liara.run/public";

    await User.create({ fullname, email, password: hash, profilephoto });
    return res.status(201).json({ msg: "Account created successfully" ,success:true});
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ msg: "All fields are required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ msg: "Incorrect email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ msg: "Incorrect email or password" });

    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });

    res
      .status(200)
      .cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
      })
      .json({ msg: "Logged in", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const logout = async(req,res) =>{
try{
return res.status(200).cookie("token","",{maxAge:0}).json({
  msg:"Logout succesfully"
})
}
catch(err){
  console.log(err);
  
}
}
module.exports = { register, login,logout };
