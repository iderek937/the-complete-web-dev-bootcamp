import { randomSuperhero } from "superheroes";
import  generateName  from "sillyname";

const sillyName = generateName();
console.log(`My name is ${sillyName}`);


const name = randomSuperhero();
console.log("Superhero name:", name);
