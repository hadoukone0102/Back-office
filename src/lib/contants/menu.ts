import { MenuItem } from "@/entities/menu";
import { Routes } from "../route";
import { Home, Building, Truck, Users, Settings, User, Plus, Menu } from "lucide-react";

export const menuItems: MenuItem[] = [
  {
    path: Routes.home.url,
    title: Routes.home.title,
    icon: Home,
  },
    {
    path: Routes.Immobilier.main.url,
    title: Routes.Immobilier.main.title,
    icon: Building,
    children: [
      { path: Routes.Immobilier.type.url, title: Routes.Immobilier.type.title, icon:Building },
      { path: Routes.Immobilier.property.url, title: Routes.Immobilier.property.title,icon:Building },
    ],
  },
  {
    path: Routes.Transport.url,
    title: Routes.Transport.title,
    icon: Truck,
  },
   {
    path: Routes.users.main.url,
    title: Routes.users.main.title,
    icon: Users,
    children: [
      { path: Routes.users.add_user.url, title: Routes.users.add_user.title, icon:Plus },
      { path: Routes.users.list_user.url, title: Routes.users.list_user.title,icon:Menu },
    ],
  },
  {
    path: Routes.setting.main.url,
    title: Routes.setting.main.title,
    icon: Settings,
  },
];
