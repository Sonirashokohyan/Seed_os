import React, { useState, useEffect } from 'react';
import { ButtonComponent } from '@shared/styles/Button';
import { SelectionWrapper } from '@shared/styles/SelectionWrapper';
import { MainDiv, ButtonDiv } from '@shared/styles/Modals';
import { useAppDispatch, useAppSelector } from '@features/profile/hooks/hooks';
import { showNotification } from '@mantine/notifications';
import { patchProfileField } from '@features/profile/profileSlice';

interface ChangeLanguageProps {
  onCancel?: () => void;
}

const ChangeLanguage: React.FC<ChangeLanguageProps> = ({ onCancel }) => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.data);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English'); // Default to English
  const [isSaving, setIsSaving] = useState(false);

  // Initialize language from profile
  useEffect(() => {
    const initialLanguage = profile?.language || 'English';
    setSelectedLanguage(initialLanguage);
  }, [profile]);

  const handleCancel = () => onCancel?.();

  const handleLanguageSelect = (language: string) => {
    if (!isSaving) {
      setSelectedLanguage(language);
    }
  };

  const handleSave = async () => {
    if (!selectedLanguage) {
      showNotification({
        title: 'Invalid Input',
        message: 'Please select a language',
        color: 'red',
        position: 'top-center',
      });
      return;
    }

    setIsSaving(true);
    try {
      await dispatch(
        patchProfileField({ field: 'language', value: selectedLanguage })
      ).unwrap();
      showNotification({
        title: 'Success',
        message: 'Language updated successfully',
        color: 'green',
        position: 'top-center',
      });
      onCancel?.();
    } catch (error: any) {
      showNotification({
        title: 'Update Failed',
        message: error.message || 'Failed to update language.',
        color: 'red',
        position: 'top-center',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <MainDiv>
      <h3>Change Language</h3>

      <SelectionWrapper
        $active={selectedLanguage === 'Russian' ? 'true' : 'false'}
        $position="center"
        $borderRadius="20px"
        $padding="1rem"
        onClick={() => handleLanguageSelect('Russian')}
        style={{ pointerEvents: isSaving ? 'none' : 'auto' }}
      >
        Russian
      </SelectionWrapper>
      <SelectionWrapper
        $active={selectedLanguage === 'English' ? 'true' : 'false'}
        $position="center"
        $borderRadius="20px"
        $padding="1rem"
        onClick={() => handleLanguageSelect('English')}
        style={{ pointerEvents: isSaving ? 'none' : 'auto' }}
      >
        English
      </SelectionWrapper>

      <ButtonDiv>
        <ButtonComponent
          $backgroundColor="var(--color-third)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-black)"
          $width="48%"
          onClick={handleCancel}
          disabled={isSaving}
        >
          Cancel
        </ButtonComponent>
        <ButtonComponent
          $backgroundColor="var(--color-dark)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-background)"
          $width="48%"
          onClick={handleSave}
          loading={isSaving}
          disabled={isSaving || !selectedLanguage}
        >
          {isSaving ? 'Saving...' : 'Change Language'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv>
  );
};

export default ChangeLanguage;