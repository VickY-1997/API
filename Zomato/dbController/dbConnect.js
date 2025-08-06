const mongo = require('mongodb')
const {MongoClient} = require('mongodb')
const mongoUrl = 'mongodb://127.0.0.1:27017'
const client = new MongoClient(mongoUrl)

const dbConnect = async () => {
    await client.connect()
}

const db = client.db('zomapp')

const getData = async (colName, query) => {
    let output = [];
    try{
        const cursor = db.collection(colName).find(query)
        for await(const data of cursor){
            output.push(data)
        }
        cursor.closed
    }catch(err){
        output.push({"Error" : "Error in getData"})
    }
    return output;
}

module.exports = {
    dbConnect,
    getData
}