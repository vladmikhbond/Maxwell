import Controller from "./controller/Controller.js";
import { glo } from "./globals.js"; 
import Charge from './models/Charge.js';
import  Space  from "./models/Space.js";
import View from "./view/View.js";


const space = new Space();
const view = new View(space);
export const controller = new Controller(space, view);
export const KEY_PREFIX = "maxwell.";
view.draw();








