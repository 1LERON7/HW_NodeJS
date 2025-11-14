import fs from "fs";

export function time(){
    const time = new Date();
    fs.appendFile("time.txt", `${time.toLocaleTimeString()}\n`, () => { });
}

