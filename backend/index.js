const express =require("express")
require('dotenv').config()

const app=express();


app.get('/',(req,res)=>{
    res.send("hello world")
})

app.get('/api/jokes',(req,res)=>{
    const jokes=[
        {
          id: 1,
          title: 'A joke',
          content:'This is a joke'  
        },
        
        {
            id: 2,
          title: 'A joke',
          content:'This is second  joke'
        },
        
        {
            id: 3,
          title: 'A joke',
          content:'This is third joke'
        },
        
        {
            id: 4,
          title: 'A joke',
          content:'This is forth joke'
        },
        
        {id: 5,
          title: 'A joke',
          content:'This is fifth joke'
        }
    ]
    res.send(jokes);
})

const port=process.env.PORT || 3000

app.listen(port,()=>{
    console.log(`server at http://localhost:${port}`)
})