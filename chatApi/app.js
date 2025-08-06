const express = require('express')
const app = express()
const PORT = process.env.PORT || 2525
const {dbConnect, getData} = require('./dbController/dbConnect')

app.get('/', (req,res) => {
    res.send('This is Chat API')
})

app.get('/usersData', async (req,res) => {
    let query = {}
    let collection = 'users'
    let output = await getData(collection,query)
    res.send(output)
})

app.listen(PORT, (err) => {
    dbConnect
    if(err) throw err;
    console.log(`The server is running on port ${PORT}`);
})