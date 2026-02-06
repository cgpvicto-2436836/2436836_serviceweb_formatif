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

    if(!req.params.code_langue || parseInt(req.params.code_langue) == null){
        res.status(400);
        res.send({
            message: "Le code_langue est obligatoire !!!"
        });
        return;
    }
    
};

export {
    getToutesSalutations,
    getListeParLangue

}