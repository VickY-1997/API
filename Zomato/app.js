const express = require('express')
const app = express()
const port = 1000
const {dbConnect, getData} = require('./dbController/dbConnect')

app.get('/', (req,res) => {
    res.send('hi')
})

app.get('/location', async(req,res) => {
    let query = {}
    if(req.query.stateId){
        query = {state_id: Number(req.query.stateId)}
    }else{
        query = {}
    }
    let collection = 'location'
    let output = await getData(collection, query)
    res.send(output)
})

app.get('/restData', async (req,res) => {
    let query = {}
    let collection = 'restaurants'
    let output = await getData(collection, query)
    res.send(output)
})

app.get('/filter/:mealId', async(req,res) => {
    let mealId = Number(req.params.mealId)
    let query = {}
    if(req.query.cuisineId){
        query = {
            "mealTypes.mealtype_id": mealId,
            "cuisines.cuisine_id": Number(req.query.cuisineId)
        }
    }else{
        query = {}
    }
    let collection = 'restaurants'
    let output = await getData(collection, query)
    res.send(output)
})

app.get('/details/:id', async(req,res) => {
    let id = Number(req.params.id)
    let query = {restaurant_id:id}
    let collection = 'restaurants'
    let output = await getData(collection, query)
    res.send(output)
})

app.listen(port, (err) => {
    dbConnect
    if(err) throw err;
    console.log(`The server is running on port ${port}`);
})