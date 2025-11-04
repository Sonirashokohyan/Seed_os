
import {  ReactElement, ComponentType } from 'react';
import { IconType } from 'react-icons';


export interface ProfileItemData {
    icon?: ReactElement | IconType | ComponentType; // Adjusted type for icon
    title: string;
    subtitle?: string;
    withSwitch?: boolean;
    withImage?: boolean;
    imageSrc?: string;
    onEdit?: ReactElement | IconType | ComponentType | null;
}

export interface ProfileItemProps {
  icon?: ReactElement | IconType | ComponentType;  // This will allow for React elements, icons, or components
  title: string;
  subtitle?: string;
  withSwitch?: boolean;
  withImage?: boolean;
  imageSrc?: string;
  onEdit?: ReactElement | IconType | ComponentType | null; // Allow for components or JSX as onEdit
}