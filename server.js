import express from 'express'
import mongoose from 'mongoose'

const app = express()
app.use(express.urlencoded({ extend: true}));


const url = 'mongodb://localhost:27017/';
mongoose.connect(url,{
    dbName:'Practice-FullStack',
})
.then(()=> console.log('MongoDB Connected.......'))
.catch((err) => console.log('Error :',err));



const port = 3000
app.listen(port,() => console.log(`Server is running on port ${port}`))