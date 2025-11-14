import fs from "fs";

export function fullDateTime(time = new Date(), date = new Date()) {
    // time = new Date();
    // date = new Date();
    fs.appendFile("fullDateTime.txt", `${time.toLocaleTimeString()}, ${date.toLocaleDateString()}\n`,() => { });
}