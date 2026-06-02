const express=require("express")
const cors=require("cors")
const mysql2=require("mysql2")
const bcrypt = require('bcrypt')
const session = require('express-session')
const app=express()
app.use(express.json())
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}))

app.use(session({
  secret: 'change_this_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}))

// simple auth middleware
function requireAuth(req, res, next) {
  if (req.session && req.session.user) return next()
  return res.status(401).json({ success: false, message: 'Unauthorized' })
}
const db=mysql2.createConnection({
  host:"localhost",
  user:"root",
  password:"",
  database:"sfpms"
}).promise()
console.log("database connected")
//insert into service
app.post("/services", requireAuth, async (req,res)=>{
  const{services_id,servicecode,servicename,serviceprice}=req.body
  try {
    // if services_id provided, ensure no conflict
    if (services_id) {
      const [existing] = await db.query('SELECT * FROM services WHERE services_id=?', [services_id])
      if (existing.length > 0) return res.status(409).json({ success: false, message: 'Service ID already exists' })
      await db.query(
        "INSERT INTO services(services_id,servicecode,servicename,serviceprice) VALUES(?,?,?,?)",
        [services_id,servicecode,servicename,serviceprice]
      )
    } else {
      await db.query(
        "INSERT INTO services(servicecode,servicename,serviceprice) VALUES(?,?,?)",
        [servicecode,servicename,serviceprice]
      )
    }
    return res.json({ success:true, message:"services inserted successful" })
  } catch (error) {
    console.error('Service insert error:', error)
    return res.status(500).json({ error: error.message })
  }
})
//selecting data service

app.get("/selectservice", requireAuth, async(req,res)=>{

  try{
    const [result]= await db.query(
      "SELECT * FROM services  ",
      
    )
    return res.json({
      message:"service selected successful",
      data: result
    })
    
  }
  catch(err){
    return res.status(500).json({
      err: err.message
    })
  }
})
//updates service
app.put("/updateservices/:services_id", requireAuth, async (req,res)=>{
  const{services_id}=req.params
  const{servicename,serviceprice}=req.body
  try {
    await db.query(
      "UPDATE services SET servicename=?, serviceprice=? WHERE services_id=?",
      [servicename,serviceprice,services_id]
    )
    return res.json({ success:true, message:"services updated successful" })
  } catch (error) {
    console.error('Service update error:', error)
    return res.status(500).json({ error: error.message })
  }
})

// delete service
app.delete('/services/:services_id', requireAuth, async (req, res) => {
  const { services_id } = req.params
  try {
    await db.query('DELETE FROM services WHERE services_id=?', [services_id])
    return res.json({ success: true, message: 'service deleted' })
  } catch (err) {
    console.error('Service delete error:', err)
    return res.status(500).json({ error: err.message })
  }
})
//insert into payment
app.post("/payment",async (req,res)=>{
  // require auth
  if (!req.session || !req.session.user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }

  const { payment_id, paymentnumber, amountpaid, payementdate } = req.body
  console.log('Payment create attempt by', req.session.user?.email, 'payload:', req.body)
  try {
    if (payment_id) {
      // check existing
      const [existing] = await db.query('SELECT * FROM payment WHERE payment_id=?', [payment_id])
      if (existing.length > 0) {
        return res.status(409).json({ success: false, message: 'Payment ID already exists' })
      }
      await db.query(
        "INSERT INTO payment(payment_id,paymentnumber,amountpaid,payementdate) VALUES(?,?,?,?)",
        [payment_id, paymentnumber, amountpaid, payementdate]
      )
    } else {
      // insert without payment_id (auto-increment)
      await db.query(
        "INSERT INTO payment(paymentnumber,amountpaid,payementdate) VALUES(?,?,?)",
        [paymentnumber, amountpaid, payementdate]
      )
    }
    return res.json({ success: true, message: "payment successful" })
  } catch (error) {
    console.error('Payment insert error:', error)
    return res.status(500).json({ error: error.message })
  }
})

//update payment
app.put("/updatepayment/:payment_id", requireAuth, async (req, res) => {
  const { payment_id } = req.params
  const { amountpaid, payementdate } = req.body
  try {
    await db.query(
      "UPDATE payment SET amountpaid=?, payementdate=? WHERE payment_id=?",
      [amountpaid, payementdate, payment_id]
    )
    return res.json({ success: true, message: "payment updated successful" })
  } catch (error) {
    console.error('Payment update error:', error)
    return res.status(500).json({ error: error.message })
  }
})

// delete payment
app.delete('/payment/:payment_id', requireAuth, async (req, res) => {
  const { payment_id } = req.params
  try {
    await db.query('DELETE FROM payment WHERE payment_id=?', [payment_id])
    return res.json({ success: true, message: 'payment deleted' })
  } catch (err) {
    console.error('Payment delete error:', err)
    return res.status(500).json({ error: err.message })
  }
})

//select payment
app.get("/selectpayment", requireAuth, async(req,res)=>{
  try{
    const [result]= await db.query(
      "SELECT * FROM payment"
    )
    return res.json({
      message:"payment selected successful",
      data: result
    })
  }
  catch(err){
    return res.status(500).json({
      err: err.message
    })
  }
})

//insert into student
app.post("/student",async (req,res)=>{
  const{student_id,studentname,classes,combination,academicyear, parentphone}=req.body
  try {
    await db.query(
      "INSERT INTO student(student_id,studentname,classes,combination,academicyear, parentphone) VALUES(?,?,?,?,?,?)",
      [student_id,studentname,classes,combination,academicyear, parentphone]
    )
    res.json({
      message:"students inserted successful"
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})
//updtae student
app.put("/updatestudent/:student_id",async (req,res)=>{
  const{student_id}=req.params
  const{studentname,classes,combination,academicyear,parentphone}=req.body
  try {
    await db.query(
      "UPDATE student SET studentname=?,classes=?,combination=?,academicyear=?,parentphone=? WHERE student_id=?",
      [studentname,classes,combination,academicyear,parentphone,student_id]
    )
    res.json({
      message:"student updated successful"
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})

//select student
app.get("/selectstudent", requireAuth, async(req,res)=>{
  try{
    const [result]= await db.query(
      "SELECT * FROM student"
    )
    return res.json({
      message:"student selected successful",
      data: result
    })
  }
  catch(err){
    return res.status(500).json({
      err: err.message
    })
  }
})
//insert into servicerecord
app.post("/servicerecord",async (req,res)=>{
  const{servicerecord_id,recordnumber, servicedate,services_id,student_id, payment_id}=req.body
  try {
    await db.query(
      "INSERT INTO servicerecord(servicerecord_id,recordnumber, servicedate,services_id,student_id, payment_id) VALUES(?,?,?,?,?,?)",
      [servicerecord_id,recordnumber, servicedate,services_id,student_id, payment_id]
    )
    res.json({
      message:"service recorded successful"
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})


// app.put("/servicerecord/:recordnumber", async (req, res) => {
//   const { recordnumber } = req.params;
//   const { servicerecord_id,recordnumber, servicedate,services_id,student_id, payment_id } = req.body;

//   try {
//     await db.query(
//       "UPDATE servicerecord SET recordnumber=?, servicedate=?,services_id=?,student_id=?, payment_id",
//       [servicerecord_id,recordnumber, servicedate,services_id,student_id, payment_id]
//     );

//     return res.json({
//       message: "service record is updated successfully"
//     });

//   } catch (error) {
//     return res.status(500).json({
//       error: err.message
//     });
//   }
// });

app.delete("/servicerecord/:recordnumber", async(req,res)=>{
  const { recordnumber } = req.params

  try {

    await db.query(
      "DELETE FROM servicerecord WHERE recordnumber=?",
      [recordnumber]
    )

    return res.json({
      message:"record deleted successfully"
    })

  } catch(err){

    return res.status(500).json({
      error: err.message
    })

  }
})

//select servicerecord
app.get("/selectservicerecord", requireAuth, async(req,res)=>{
  try{
    const [result]= await db.query(
      "SELECT * FROM servicerecord"
    )
    return res.json({
      message:"servicerecord selected successful",
      data: result
    })
  }
  catch(err){
    return res.status(500).json({
      err: err.message
    })
  }
})

app.post("/login",async (req,res)=>{
  const {email,password} = req.body
  console.log('Login attempt:', { email, password })
  try {
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' })
    }

    const emailRegex = /^\S+@\S+\.\S+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' })
    }

    const [rows] = await db.query(
      "SELECT * FROM user WHERE email=?",
      [email]
    )

    console.log('DB rows for email:', email, 'count:', rows.length)
    if (rows.length > 0) {
      // show whether stored password looks like a bcrypt hash (starts with $2)
      const stored = rows[0].password || ''
      console.log('Stored password snippet:', stored.substring(0, 10), 'len:', stored.length, 'looksHashed:', /^\$2[aby]\$/.test(stored))
    }

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: "invalid email or password" })
    }

    const user = rows[0]
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: "invalid email or password" })
    }

    // remove password before returning user
    delete user.password
    // set session
    req.session.user = user

    return res.json({ success: true, message: "login successful", user })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})


// registration route to create users with hashed passwords
app.post('/register', async (req, res) => {
  const { email, password } = req.body
  try {
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' })
    }

    const emailRegex = /^\S+@\S+\.\S+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' })
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' })
    }

    const [existing] = await db.query('SELECT * FROM user WHERE email=?', [email])
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Email already registered' })
    }

    const hashed = await bcrypt.hash(password, 10)
    await db.query('INSERT INTO user (email, password) VALUES(?, ?)', [email, hashed])

    return res.json({ success: true, message: 'User registered successfully' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

// debug: list users (email and whether password looks hashed)
app.get('/debug/users', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT email, password FROM user')
    const data = rows.map(r => ({
      email: r.email,
      passwordLength: (r.password || '').length,
      looksHashed: /^\$2[aby]\$/.test(r.password || '')
    }))
    return res.json({ success: true, data })
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message })
  }
})

// return current session user
app.get('/me', (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ success: true, user: req.session.user })
  }
  return res.status(401).json({ success: false, message: 'Unauthorized' })
})

// logout endpoint
app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to logout' })
    res.clearCookie('connect.sid')
    return res.json({ success: true, message: 'Logged out' })
  })
})








app.listen(4000,console.log("server is running on 4000"))