export const Routes = {
    home:{ 
        title: 'Dashboard',
        url: '/',
    },
    Immobilier: {
        main:{
            title: 'Immobilier',
            url: '/real-estate',
        },
        type:{
          title: "Type de propriété", 
          url: "#"
        },
        property:{
            title: "Autre sous-menu", 
            url: "#"
    }
    },
    Transport:{ 
        title: 'Transport',
        url: '/transport', 
    },
    users: {
        main:{
            title: 'Utilisateurs', 
            url: '/users',
        },
        list_user:{
            title: "Liste des utilisateurs", 
            url: "#"
        },
        add_user:{
            title: "Ajouter un utilisateur", 
            url: "#"
        }
    },
    setting:{
        main:{
            title: 'Paramètres', 
            url: '/settings', 
        }
    }
}