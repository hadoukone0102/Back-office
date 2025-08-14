"use client"

import { Home, Building, Truck, Users, Settings, LogOut, icons } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';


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
  { 
    title: 'Immobilier',
   // url: '/real-estate',
    icon: Building,
    children: [
      { title: "Type de propriété", url: "/real-estate/type", icon: Building },
      { title: "Autre sous-menu", url: "/real-estate/autre", icon: Building }
    ]
  },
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
                {menuItems.map((item) => {
                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  const [openSub, setOpenSub] = useState(false);

                  return (
                    <SidebarMenuItem key={item.title}>
                      {item.children ? (
                        <>
                          <SidebarMenuButton onClick={() => setOpenSub(!openSub)}>
                            <item.icon />
                            <span>{item.title}</span>
                            {openSub ? <ChevronDown className="ml-auto h-4 w-4" /> : <ChevronRight className="ml-auto h-4 w-4" />}
                          </SidebarMenuButton>
                          {openSub && (
                            <div className="ml-6 mt-1 space-y-1">
                              {item.children.map((child) => (
                                <SidebarMenuButton asChild key={child.title} className="pl-6">
                                  <a href={child.url}>
                                    <child.icon />
                                    <span>{child.title}</span>
                                  </a>
                                </SidebarMenuButton>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <SidebarMenuButton asChild>
                          <a href={item.url}>
                            <item.icon />
                            <span>{item.title}</span>
                          </a>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  );
                })}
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