import express from "express";
import fs from "fs";
import winston from "winston";
import {levels} from "./variables.js";

const logger = winston.createLogger({
  levels: levels
});

let api = express();

api.get("/", (req, res) => {
    try{
        let json = JSON.parse(fs.readFileSync("countries.json"));
        let toSend = [];

        for(let i = 0; i < json.length; i++)
        {
            let toAdd = {
                name: "",
                cca2: "",
                cca3: "",
                currencies: "",
                languages: "",
                flag: "",
                capital: "",
                population: 0,
                continent: ""
            };
        
            let country = json[i];

            toAdd.name = country.name.common;
            toAdd.cca2 = country.cca2;
            toAdd.cca3 = country.cca3;
            toAdd.currencies = country.currencies;
            toAdd.languages = country.languages;
            toAdd.flag = country.flag;
            toAdd.capital = country.capital;
            toAdd.population = country.population;
            toAdd.continent = country.continent;

            toSend.push(toAdd);
        }

        res.status(200).send(toSend);
    }
    catch{
        res.status(404);
    }
});

api.get("/full", (req, res) => {
    try{
        res.status(200).send(JSON.parse(fs.readFileSync("countries.json")));
    }
    catch{
        res.status(404);
    }
});

api.get("/short", (req, res) => {
    try{
        let json = JSON.parse(fs.readFileSync("countries.json"));
        let toSend = [];

        for(let i = 0; i < json.length; i++)
        {
            let toAdd = {
                name: "",
                cca2: "",
                cca3: "",
                flag: ""
            };
            
            let country = json[i];

            toAdd.name = country.name.common;
            toAdd.cca2 = country.cca2;
            toAdd.cca3 = country.cca3;
            toAdd.flag = country.flag;

            toSend.push(toAdd);
        }

        res.status(200).send(toSend);
    }
    catch{
        res.status(404);
    }
});

api.listen(8080, () => {});