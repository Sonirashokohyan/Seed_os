// @shared/components/ProfileItem.tsx
import React from 'react';
import { Switch } from "@mantine/core";
import { ProfilecompoStyle, ProfileInlineStyle } from '../styles';
import {  IoIosArrowForward } from "react-icons/io";
interface ProfileItemProps {
  withImage?: boolean;
  imageSrc?: string;
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  withSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onEdit?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

const ProfileItem: React.FC<ProfileItemProps> = ({
 withImage,
  imageSrc,
  icon,
  title,
  subtitle,
  withSwitch,
  switchValue,
  onSwitchChange,
  onEdit,
  onClick,
}) => {

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.checked;
    console.log('Switch changed to:', value);
    onSwitchChange?.(value);
  };

  return (
    <ProfilecompoStyle>
      {withImage ? (
        <img src={imageSrc} alt="user-profile" />
      ) : (
        <span>{icon}</span>
      )}
      
      <ProfileInlineStyle>
        {subtitle ? (
          <div>
            <h5>{title}</h5>
            <p>{subtitle}</p>
          </div>
        ) : (
          <h5>{title}</h5>
        )}
        
        {withSwitch ? (
          <span>
            <Switch checked={switchValue} onChange={handleSwitchChange} color="green" size="md" />
          </span>
        ) : (
          <span>{onEdit || <IoIosArrowForward />}</span>
        )}
      </ProfileInlineStyle>
    </ProfilecompoStyle>
  );
};

export default ProfileItem;