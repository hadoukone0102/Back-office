import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Truck, Users, Activity } from 'lucide-react';

const stats = [
  {
    title: 'Propriétés',
    value: '24',
    description: '+12% depuis le mois dernier',
    icon: Building,
  },
  {
    title: 'Transports',
    value: '8',
    description: '+2 nouveaux véhicules',
    icon: Truck,
  },
  {
    title: 'Utilisateurs',
    value: '156',
    description: '+23 ce mois-ci',
    icon: Users,
  },
  {
    title: 'Activité',
    value: '89%',
    description: 'Taux d\'utilisation',
    icon: Activity,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble de votre back-office
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>
              Accédez rapidement aux fonctionnalités principales
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                <Building className="h-8 w-8 text-primary mr-3" />
                <div>
                  <h3 className="font-medium">Gestion Immobilier</h3>
                  <p className="text-sm text-muted-foreground">
                    Gérer les propriétés et réservations
                  </p>
                </div>
              </div>
              <div className="flex items-center p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                <Truck className="h-8 w-8 text-primary mr-3" />
                <div>
                  <h3 className="font-medium">Gestion Transport</h3>
                  <p className="text-sm text-muted-foreground">
                    Gérer la flotte et les plannings
                  </p>
                </div>
              </div>
              <div className="flex items-center p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                <Users className="h-8 w-8 text-primary mr-3" />
                <div>
                  <h3 className="font-medium">Gestion Utilisateurs</h3>
                  <p className="text-sm text-muted-foreground">
                    Gérer les comptes et permissions
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activité récente</CardTitle>
            <CardDescription>
              Dernières actions sur la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Nouvelle propriété ajoutée</p>
                  <p className="text-xs text-muted-foreground">Il y a 2 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Utilisateur inscrit</p>
                  <p className="text-xs text-muted-foreground">Il y a 4 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Réservation confirmée</p>
                  <p className="text-xs text-muted-foreground">Il y a 6 heures</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}