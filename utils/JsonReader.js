import path from 'path';
import fs from 'fs';
import { json } from 'stream/consumers';
import logger from '../utils/logger.js'


export default class JsonReader
{
    static readJson(jsonFileName)
    {   
        //logger.info(`Reading Test Data ${jsonFileName} file`);

        const file = path.join(__dirname, `../testdata/json/${jsonFileName}.json`);

        const jsonRawData = fs.readFileSync(file);
        
        //logger.info(`Convertin file into JSON Format`);

        return JSON.parse(jsonRawData);
    }
}