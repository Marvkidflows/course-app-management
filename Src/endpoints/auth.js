const express = require('express')
const fs = require('fs')
const authRoute = express.Router()

authRoute.post('login',(req,res)=>{
    const {email,password} = req.body || {email}
    if(!email|| !password){
        return res.status(400).json({
            status: false, 
            message:'invalid email or passwrord'
        })
    } 
    
    if (!(email=='admin@gmail.com '&& password == 'admin1234' )){
        return res.status(400).json({
            status:false,
            message:'incorrect'
        })
    }
    let authSecrets= fs.readFileSync('./../data/auth_keys.json','utf8')
    authSecrets= json.parse(authSecrets)

    const newSecret = `${email}.${Date.now()}`
    if(!authSecrets?.secrets){
        authSecrets = {secrets:[]}
    }
    const secrets = authSecrets.secrets.push({email : email,sec:newSecret})

    fs.writeFileSync('./../data/auth_keys.json',JSON.stringify({secrets}))

    return res.json({
        status:true,
        message:'login succeessfully'
    })
})

module.exports= authRoute