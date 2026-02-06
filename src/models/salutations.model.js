import db from '../config/db.js';

const getSalutations = async () => {
    const requete = 'SELECT * FROM salutations'; 

    try {
        const [resultats] = await db.query(requete);
        
        console.log(resultats);
        return resultats.length > 0 ? resultats : null;
    } catch (erreur) {
        console.error(`Erreur SQL : ${erreur.message}`);
        throw erreur;
    }
}
const liste_pour_langue  = async (code_langue) => {
    const requete = 'SELECT message FROM salutations WHERE code_langue = ?'; 

    try {
        const [resultats] = await db.query(requete, [code_langue]);
        
        return resultats; 
    } catch (erreur) {
        console.error(`Erreur SQL : ${erreur.message}`);
        throw erreur;
    }
}

export default {
    getSalutations,
    liste_pour_langue 
}