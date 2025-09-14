
import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken"
import { ContentModel, LinkModel, UserModel } from "./db.js";
import { JWT_PASSWORD } from "./config.js";
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";
const app = express();
app.use(express.json());

app.post("/api/v1/signup",async(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    
    try{
        await UserModel.create({
            username:username,
            password:password
        })
        res.json({
            message:"user signed up"
        })
    
    
}catch(e){
    res.status(411).json({
        message:"user already exists "
    })
}
})


app.post("/api/v1/signin",async(req,res)=>{
        const username = req.body.username;
        const password = req.body.password;

        const existingUser = await UserModel.findOne({
            username,
            password
        })
        if(existingUser){
         const token = jwt.sign({
            id : existingUser.id
         } , JWT_PASSWORD)

          res.json({
            token
          })

        }else{
            res.status(403).json({
                message:"Incorrect credentials"
            })
        }
})

app.post("/api/v1/content",userMiddleware,async(req,res)=>{
    const link = req.body.link;
    const type = req.body.type; 
    await ContentModel.create ({
        link,
        type,
        //@ts-ignore
        userId:req.userId,
        tags:[]
    })
    res.json({
        message:"content Added"
    })

})

app.get("/api/v1/content",userMiddleware,async(req,res)=>{
        //@ts-ignore
        const userId = req.userId;
        const content = await ContentModel.find({
            userId:userId
        }).populate("userId","username")
        res.json({
            content
        })

})


app.delete("/api/v1/content",userMiddleware,async(req,res)=>{
            const contentId = req.body.contentId;
            await ContentModel.deleteMany({
                contentId,
                //@ts-ignore
                userId:req.userid
            })

            res.json({
                message:"message deleted"
            })

}) 


app.post("/api/v1/brain/share",userMiddleware,async(req,res)=>{
            const share = req.body.share
            if(share){
                const hash = random(10);
                await LinkModel.create({
                     //@ts-ignore
                   userId: req.userId,
                    hash: hash
                })
                 res.json({
                    messsage:"/share/" + hash
                 })
            }
                else{
                   await LinkModel.deleteOne({
                        //@ts-ignore
                        userId: req.userId
                    });
                }
                res.json({
                    messsage:"Removed link"
                })
            
})


app.get("/api/v1/brian/ShareLink/:hash",async (req,res)=>{
          const hash = req.params.hash;
          const link = await LinkModel.findOne({
            hash
          });
          if(!link){
            res.status(411).json({
                message:"Sorry incorrect input"
            })
            return;
          }
          const content = await ContentModel.find({
            userId: link.userId
          })
         
          const user = await UserModel.findOne({
            _Id: link.userId
          })
          res.json({
            username: user?.username,
            content:content
          })
          if(!user){
            res.status(411).json({
                message:"User not found error should ideally not happen"
            })
            return;
          }
})


app.listen(3000);