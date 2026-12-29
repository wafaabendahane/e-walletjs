const database = {
    clients: [
        {
            id: 1,
            nom: "Zakaria",
            prenom: "Zakaria",
            email: "zakaria@ilsi.ma",
            mdp: "123456",
            solde: 1500
        },
        {
            id: 2,
            nom: "Lina",
            prenom: "lina",
            email: "lina@ilsi.ma",
            mdp: "456789",
            solde: 3000
        },
        {
            id: 3,
            nom: "Yassine",
            prenom: "Yassine",
            email: "yassine@ilsi.ma",
            mdp: "789123",
            solde: 2500
        }
    ],

    operations: [
    {
        id: 1,
        clientId: 1,
        type: "Dépôt",
        montant: 2000,
        date: "2026-12-01",
        description: "Alimentation du portefeuille"
    },
    {
        id: 2,
        clientId: 1,
        type: "Retrait",
        montant: 300,
        date: "2026-12-03",
        description: "Retrait au guichet"
    },
    {
        id: 3,
        clientId: 1,
        type: "Paiement",
        montant: 200,
        date: "2026-12-05",
        description: "Facture Internet"
    },
    {
        id: 4,
        clientId: 2,
        type: "Dépôt",
        montant: 3500,
        date: "2026-12-06",
        description: "Alimentation du portefeuille"
    },
    {
        id: 5,
        clientId: 2,
        type: "Virement envoyé",
        montant: 500,
        date: "2026-12-08",
        description: "Virement vers Yassine"
    },
    {
        id: 6,
        clientId: 3,
        type: "Dépôt",
        montant: 2000,
        date: "2026-12-07",
        description: "Alimentation du portefeuille"
    },
    {
        id: 7,
        clientId: 3,
        type: "Virement reçu",
        montant: 500,
        date: "2026-12-08",
        description: "Virement de Lina"
    }
]

};


// logique metier


function verifier(email, mdp){
    let client =database.clients.find(c=>c.email===email && c.mdp===mdp);
    return client;
}



export {verifier,database}