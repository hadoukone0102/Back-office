import React from "react";

export type MenuItem = {
  path: string;
  title: string;
  icon: React.ComponentType;
  children?: SubMenuItem[];
};

export type SubMenuItem = {
  path: string;
  title: string;
  icon: React.ComponentType;
};
