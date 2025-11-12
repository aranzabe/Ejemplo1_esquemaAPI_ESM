import { Persona } from '../models/Persona.js'

let valores = [new Persona('Juan',18), new Persona('Carlos',20), new Persona('Noelia',21), new Persona('Cristina',22), new Persona('Marta',19), new Persona('Ramón',23)];

export const addPersona = (p) => {
    valores.push(p);
}

export const addPersonaAt = (nuevoValor,i) => {
    valores.splice(i, 0, nuevoValor);
}

export const getPersonas = () => {
    return valores;
}

export const getPersona = (i) => {
    return valores[i];
}

export const removePersonaAt = (i) => {
    valores.splice(i, 1);
}

export const updatePersonaAt = (i, p) => {
    valores[i] = p;
}

export const size = () => {
    return valores.length
}

