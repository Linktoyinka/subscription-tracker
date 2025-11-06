import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";
import { isSpoofedBot } from "@arcjet/inspect";
import express from "express";
import { ARCJET_KEY } from "./env.js";

const app = express();
const port = 3000;

const aj = arcjet({
  
  
  key: ARCJET_KEY,
  rules: [
    
    shield({ mode: "LIVE" }),
    
    detectBot({
      mode: "LIVE", 
      
      allow: [
        "CATEGORY:SEARCH_ENGINE", 
        
        
      ],
    }),

    tokenBucket({
      mode: "LIVE",
      
      
      
      refillRate: 5, 
      interval: 10, 
      capacity: 10, 
    }),
  ],
});

export default aj;