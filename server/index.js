require('dotenv').config()

const express = require('express') //to create the server for routing
const cors=require('cors') // to share the data b/w fend and bend
const db =require('./db.js')

const app = express();
const userRouts = require('./routs/users.js')
const authRouts = require('./routs/auth.js')
const auths = require('./middle/auth.js')
const {User} = require('./model/user.js')
app.use(cors());
app.use(express.json())

app.use('/api/users',userRouts)
app.use('/api/auth',authRouts)

// connect to database
db()

app.get('/',(_req,res)=>{
    res.send("Api is running")
})
app.get('/api/me',auths,async(req,res)=>{
    const me = await User.findById(req.user.id).select('-passwordHash');
    if(!me) return res.status(401).send("user not found")
    res.send(me)
})
const port = process.env.PORT || 5000
app.listen(port,()=>console.log(`Listening on port ${port}`))