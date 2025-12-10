function creerProjet(nom,description){
    return {
        id: Date.now(),
        nom: nom,
        description: description,
        taches: []
    };
}
const projetDemo = creerProjet("projet demo","projet de test pour projectmanager")
console.log("projet crée",projetDemo)