// const User = require('../models/userModal')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs') 
const db = require('../db')

exports.userlogin = async(req, resp) => {
  
  const {email, password} = req.body
  
  if (!email || !password) {
    return resp.status(400).json({ message: "Email and password are required" });
  }

  try {
    let [user] = await db.promise().query('SELECT * FROM users WHERE email = ?', [email])
    
    if(user.length === 0){
      resp.status(400).json({message: "Invalid Credential"})
    }

    const isMatch = await bcrypt.compare(password, user[0].password );

    if (!isMatch) return resp.status(400).json({ msg: "Invalid credentials" });
    
    const payload = { id: user[0].id};
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn : '1hr' })

    return resp.json({ token, email: user[0].email  })

  } catch (error) {
    resp.status(500).json({error: error.message})
  }
}

exports.userRegister = async(req, resp) => {
  
  const {email, password} = req.body
  
  if (!email || !password) {
    return resp.status(400).json({ message: "Email and password are required" });
  }

  try {
    let [existing] = await db.promise().query('SELECT * FROM users WHERE email = ?', [email])
    
    if(existing.length > 0){
      return resp.status(400).json({message: "User already exist"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await db.promise().query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword])

    return resp.status(201).json({ msg: 'User registered successfully'  })

  } catch (error) {
    resp.status(500).json({error: error.message})
  }
}