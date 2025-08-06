const mongo = require('mongodb')
const { MongoClient } = require('mongodb')
const url = "mongodb+srv://vigneshkumar3497:ONHOMzOwQQc6yXbe@cluster0.1hzqaxf.mongodb.net/"
const client = new MongoClient(url)

const dbConnect = async () => {
    await client.connect()
}

const db = client.db('chatApp')

const getData = async(colName,query) => {
    let output = [];
    try{
        const cursor = db.collection(colName).find(query)
        for await(const data of cursor){
            output.push(data)
            cursor.closed
        }
    }catch(error){
        output.push({"Error": error})
    }
    return output;
}

module.exports = {
    dbConnect,
    getData
}