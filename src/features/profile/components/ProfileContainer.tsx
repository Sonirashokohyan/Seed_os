// ProfileContainer.tsx
import React, { useEffect, useState } from "react";
import { FaDownLeftAndUpRightToCenter } from "react-icons/fa6";
import { Modal, Loader } from "@mantine/core";
import { createProfileData } from "../data/CreateProfileData";
import { useProfile } from "../hooks/useProfile";
import ProfileItem from "./ProfileItem";
import {
  AbsoluteIcon, ProfileSecStyles, ProfileRightSecStyle, ProfileLeftSecStyle,
  ProfileContainerStyle
} from '../styles'

import { useAppDispatch } from '@features/profile/hooks/hooks';
import { patchProfileField } from '@features/profile/profileSlice';
import { showNotification } from '@mantine/notifications';

const ProfileContainer = () => {
  const dispatch = useAppDispatch()
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState<React.ReactNode | null>(null);
  const { profile, isLoading, error, refetch } = useProfile();
  const [notificationSwitch, setNotificationSwitch] = useState(false);

  useEffect(() => {
    if (profile?.notifications !== undefined) {
      setNotificationSwitch(profile.notifications);
    }
  }, [profile]);

  const handleSwitchChange = async (value: boolean) => {
    console.log('handleSwitchChange called with value:', value, typeof value);
    setNotificationSwitch(value);
    try {
      await dispatch(patchProfileField({ field: 'notifications', value })).unwrap();
      showNotification({
        title: 'Success',
        message: 'Notifications updated successfully',
        color: 'green',
      });
      console.log('Notification triggered: Notifications updated successfully');
    } catch (error: any) {
      setNotificationSwitch(!value); // Revert on error
      showNotification({
        title: 'Update Failed',
        message: error.message || 'Failed to update notifications',
        color: 'red',
      });
      console.log('Notification triggered: Failed to update notifications', error.message);
    }
  };

  const openModal = (component: React.ReactNode) => {
    setActiveComponent(React.cloneElement(component as React.ReactElement, {
      onCancel: closeModal,
      currentProfile: profile
    }));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setActiveComponent(null);
    setIsModalOpen(false);
  };

  if (error) {
    showNotification({
      title: 'error',
      message: error,
      color: 'red'
    })
  }

  if (isLoading && !profile) {
    return <Loader size="lg" />;
  }

  const profileData = createProfileData(profile);

  return (
    <ProfileContainerStyle>
      <h2>Your details</h2>
      <AbsoluteIcon>
        <FaDownLeftAndUpRightToCenter />
      </AbsoluteIcon>
      <ProfileSecStyles>
        <ProfileLeftSecStyle>
          {profileData.left.map((item, index) => (
            <div key={`left-${index}`} onClick={(e) => {
              if (item.component) {
                openModal(item.component);
              }
            }}>
              <ProfileItem {...item} withSwitch={item.title === 'Notifications'} switchValue={item.title === 'Notifications' ? notificationSwitch : undefined}
                onSwitchChange={item.title === 'Notifications' ? handleSwitchChange : undefined}
                onClick={(e) => {
                  if (item.title === "Notifications") {
                    e.stopPropagation(); // Prevent modal open on switch click
                    console.log('ProfileItem clicked, stopping propagation for switch');
                  }
                }} />
            </div>
          ))}
        </ProfileLeftSecStyle>

        <ProfileRightSecStyle>
          {profileData.right.map((item, index) => (
            <div key={`right-${index}`} onClick={() => item.component && openModal(item.component)}>
              <ProfileItem {...item} />
            </div>
          ))}
        </ProfileRightSecStyle>
      </ProfileSecStyles>

      <Modal opened={isModalOpen} onClose={closeModal} radius={20} size={"md"} withCloseButton={false} centered>
        {activeComponent}
      </Modal>
    </ProfileContainerStyle>
  );
};

export default ProfileContainer;