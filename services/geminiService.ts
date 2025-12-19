
import { Exercise, VerbData } from "../types";

/**
 * Generador local de ejercicios que no requiere API KEY.
 * Selecciona verbos del diccionario y construye retos B2 automáticamente.
 */
export const generateExercises = async (verbs: VerbData[]): Promise<Exercise[]> => {
  // Simulamos una pequeña carga para mantener la estética de la app
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mezclamos y seleccionamos 10 verbos
  const shuffledVerbs = [...verbs].sort(() => 0.5 - Math.random()).slice(0, 10);

  const prepositions = ["a", "de", "en", "con", "por", "para"];

  return shuffledVerbs.map(verb => {
    // Creamos la frase con el hueco
    // Buscamos la preposición en el ejemplo y la sustituimos por ___
    // Nota: El ejemplo ya está diseñado para contener la preposición correcta.
    const regex = new RegExp(`\\s${verb.preposition}\\s`, 'i');
    const sentenceWithGap = verb.example.replace(regex, " ___ ");

    // Generamos 4 opciones: la correcta + 3 aleatorias
    const otherOptions = prepositions
      .filter(p => p !== verb.preposition)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    const options = [verb.preposition, ...otherOptions].sort(() => 0.5 - Math.random());

    return {
      sentence: sentenceWithGap,
      answer: verb.preposition,
      options: options,
      explanation: `En español, el verbo "${verb.spanish}" rige la preposición "${verb.preposition.toUpperCase()}". ${verb.note}`
    };
  });
};
