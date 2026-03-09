// const express= require("express");
// const app= express();
// app.get("/",(req,res)=>{
//     res.send("This API is running");
// })
// app.listen(3000,()=>{
//     console.log("Server listening on port 3000 ")
// ;})

//GET API on localHost


// const express=require("express");
// const app=express();
// app.get("/",(req,res)=>{
// res.send("API is running");
// })

// app.get("/getApi",(req,res)=>{
//     const result={
//         "name":"Rishi",
//         "age":23
//     }
//     res.send(result);
// })
// app.listen(3000,()=>{
//     console.log("Server is listening on port 3000");
// })

//POST API on Local Host

// const express= require("express");
// const app=express();

// app.use(express.json());

// app.get("/",(req,res)=>{
//     res.send("Api is running");
// })

// const user=[
//     {id :1 , name: "Rishi"},
//     {id:2 ,name :"Rohan"},
// ]
// app.get("/users",(req,res)=>{
    
//     res.send(user);
// })

// app.post("/users",(req,res)=>{
//     const newUser= req.body;
//     user.push(newUser);

//     res.status(201).json({
//         message:"Your user is created successfully",
//         user:newUser
//     });
// });

// app.post("/addedUsers",(req,res)=>{
//     const newUser=req.body;
//     user.push(newUser);

//     res.status(201).json({
//         message:"User added successfully",
//         user:user
//     })
// })
// app.listen(3000,(req,res)=>{
//     console.log("Server is running on port 3000");
// })

// Route Paramenter (Dynamic routes)

const express = require("express");
const app = new express();
app.use(express.json());
const users= [
    {
        id: 1, "name":"Rishi"
    },
    {
        id: 2 , "name":"Ankur"
    },
    {
        id: 3, "name":"Krishna"
    }
]
app.get("/",(req,res)=>{
    res.send("Api is live");
})
app.get("/users",(req,res)=>{
    res.send(users);
})

app.post("/users",(req,res)=>{
const newUser=req.body;
users.push(newUser);
res.status(201).json({
    message:"User created Successfully",
    user: newUser
});
});

app.get("/users/:id",(req,res)=>{
    const userId= parseInt(req.params.id);
    const user= users.find(u=>
        u.id===userId
    );

    if(!user){
        res.status(404).json({
            message:"user not found"
        });
    }
    res.json(user);
    
});

app.listen(3000,(req,res)=>{
    console.log("Server listening to port : 3000");
})