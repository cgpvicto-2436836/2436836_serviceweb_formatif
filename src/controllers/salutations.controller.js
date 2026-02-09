import salutationsModel from '../models/salutations.model.js';

const getToutesSalutations = async(req, res) => {
    try{
        const salutations = await salutationsModel.getSalutations()
        res.status(200).json(salutations);
    }
     catch (erreur) {
        console.log('Erreur : ', erreur);
        res.status(500)
        res.send({
            message: "Erreur lors de la récupération des  "
        });
    };
};

const getListeParLangue = async (req, res) => {
    const { code_langue } = req.params;
    const languesValides = ['fr', 'en', 'es', 'de'];

    if (!languesValides.includes(code_langue)) {
        return res.status(400).json({ 
            erreur: "Code de langue non valide. Les options valides sont : fr, en, es, de." 
        });
    }
    try {
        const salutations = await salutationsModel.liste_pour_langue(code_langue);

        if (!salutations || salutations.length === 0) {
            return res.status(404).json({ 
                erreur: `Aucune salutation n'a été trouvée pour la langue : ${code_langue}` 
            });
        }

        res.status(200).json(salutations);

    } catch (erreur) {
        console.error(erreur); 
        res.status(500).json({ erreur: "Erreur lors de la récupération des données." });
    }
};
  

export {
    getToutesSalutations,
    getListeParLangue

}