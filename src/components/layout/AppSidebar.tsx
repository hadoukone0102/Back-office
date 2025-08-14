"use client"

import { Home, Building, Truck, Users, Settings, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
//import { toast } from '@/hooks/use-toast';

const menuItems = [
  { title: 'Dashboard', url: '/', icon: Home },
  { title: 'Immobilier', url: '/real-estate', icon: Building },
  { title: 'Transport', url: '/transport', icon: Truck },
  { title: 'Utilisateurs', url: '/users', icon: Users },
  { title: 'Paramètres', url: '/settings', icon: Settings },
];

export function AppSidebar() {
  const { open, setOpen } = useSidebar();

  //   const handleSignOut = async () => {
  //     try {
  //       cleanupAuthState();
  //       try {
        
  //       // toast({
  //       //   title: 'Déconnexion réussie',
  //       //   description: 'Vous avez été déconnecté avec succès.',
  //       // });
  //       //window.location.href = '/auth';
  //     } catch (error) {
  //       // toast({
  //       //   title: 'Erreur de déconnexion',
  //       //   description: 'Une erreur est survenue lors de la déconnexion.',
  //       //   variant: 'destructive',
  //       // });
  //     }
  //   }
  // }


  return (
      <Sidebar>
      <SidebarHeader className="p-4 border">
        {open && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">BO</span>
            </div>
            <span className="font-semibold text-sidebar-foreground">Back-Office</span>
          </div>
        )}
      </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="space-y-2">
            <div className="text-sm text-sidebar-foreground">
              <p className="font-medium">konehadou0201@gmail.com</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              //onClick={handleSignOut}
              className="w-full"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Déconnexion
            </Button>
        </div>
      </SidebarFooter>
      </Sidebar>
    )
}