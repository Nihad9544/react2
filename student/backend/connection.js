const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://nihadckdr_db_user:nihad@cluster0.wmb5rrg.mongodb.net/kmctb2?appName=Cluster0')
  .then(() => {
    console.log('Connected!')})
.catch((err)=>{
    console.log(err)
})
