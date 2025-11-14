import fs from "fs";

export function date() { 
    const date = new Date();
    fs.appendFile("date.txt", `${date.toDateString()}\n`, () => { });
}