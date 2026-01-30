import express from "express";
import fs from "fs";

let api = express();

api.get("/", (req, res) => {
    
});

api.get("/full", (req, res) => {
    res.send(JSON.parse(fs.readFileSync("countries.json")));
});

api.get("/short", (req, res) => {

});

api.listen(8080, () => {});