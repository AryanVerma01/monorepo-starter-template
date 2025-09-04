import express from 'express';
import cors from 'cors';
import "dotenv/config";
import { prisma } from '@repo/db/prisma';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/',(req,res)=>{
  res.status(401).json({
    msg :" hello world"
  })
})

app.listen(process.env.PORT,()=>{
  console.log(`Running at Port:${process.env.PORT}`)
})
