
const express=require("express")
require("./connection")
var stModel=require("./model/student")
var cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello ')
})
app.get('/sample', (req, res) => {
  res.send('trial api')

})
app.post('/add', (req, res) => {
    stModel(req.body).save()
  res.send('data added')
})

app.get('/view', async (req, res) => {
   var data=await stModel.find()
  res.send(data)
})
app.delete('/remove/:id', async (req, res) => {
   await stModel.findByIdAndDelete(req.params.id)
  res.send('data deleted')
})
app.put('/update/:id', async (req, res) => {
   await stModel.findByIdAndUpdate(req.params.id,req.body)
  res.send('data Update')
})


app.listen(3004, () => {
  console.log('Server is running on http://localhost:3004')
})