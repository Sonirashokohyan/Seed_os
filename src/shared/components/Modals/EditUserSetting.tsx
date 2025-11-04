// import React, { useState, useRef,useEffect } from 'react';
// import { ButtonComponent } from '@shared/styles/Button';
// import { Grid, Image } from "@mantine/core";
// import { useAppDispatch , useAppSelector } from '@features/profile/hooks/hooks'
// import { patchProfileField } from '@features/profile/profileSlice';
// import { MainDiv2, ButtonDiv , StyledInput , HiddenFileInput , RoundedImageWrapper} from '@shared/styles/Modals';
// import { sampleImages } from '@shared/store/data/Modals';
// import { showNotification } from '@mantine/notifications';
// interface ProfileData {
//   username: string;
//   email: string;
//   name?: string;
//   phone?: string;
//   language?: string;
//   last_password_update?: string;
// }

// interface EditUserSettingProps { 
//   onCancel?: () => void;
//   currentProfile?: ProfileData | null;
// }

// interface ProfileImage { id: string; url: string; isGallery?: boolean; }

// const EditUserSetting: React.FC<EditUserSettingProps> = ({ onCancel , currentProfile }) => {
//   const dispatch = useAppDispatch()
//   const profile = useAppSelector((state)=>state.profile.data)

//   const [name, setName] = useState('');
//   const [isSaving, setIsSaving] = useState(false);
//   const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
//   const [uploadedImage, setUploadedImage] = useState<string | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);


//   useEffect(() => {
//     const initialName = currentProfile?.name || profile?.name || currentProfile?.username || '';
//     setName(initialName);
//   }, [currentProfile, profile]);


//   const handleCancel = () => onCancel?.();

//   const handleSave = async () => {
//     if (!name.trim()) {
//       showNotification({
//         title: 'Invalid Input',
//         message: 'Name cannot be empty',
//         color: 'red',
//       });
//       return;
//     }

//     setIsSaving(true);
//     try {
//       // Update name in Redux and backend
//       await dispatch(patchProfileField({field:'name',value:name})).unwrap();
//       showNotification({
//         title: 'Success',
//         message: 'Profile updated successfully',
//         color: 'green',
//       });
//       onCancel?.();
//     } catch (error: any) {
//       console.error('Failed to save profile:', error);
//       showNotification({
//         title: 'Update Failed',
//         message: error.message || 'Failed to update profile',
//         color: 'red',
//       });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // If you want to handle image saving:
//       // const selectedImage = sampleImages.find(img => img.id === selectedImageId);
//       // const imageUrl = uploadedImage || selectedImage?.url;
//       // if (imageUrl) {
//       //   await dispatch(patchProfileField('profileImage', imageUrl)).unwrap();
//       // }

//   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setName(e.target.value);
//   };

//   const handleImageClick = (image: ProfileImage) => {
//     if (image.isGallery) {
//       fileInputRef.current?.click();
//     } else {
//       setSelectedImageId(image.id);
//       setUploadedImage(null); // Clear any uploaded image when selecting from gallery
//     }
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         if (event.target?.result) {
//           setUploadedImage(event.target.result as string);
//           setSelectedImageId(null); // Clear any selected gallery image
//         }
//       };
//       reader.readAsDataURL(file);
//     }
//   };


//   return (
//     <MainDiv2>
//       <h3>User Settings</h3>

//       <p>Name</p>
//       <StyledInput
//         value={name}
//         onChange={handleNameChange}
//         placeholder="Enter your name"
//       />

//       <p>Profile Image</p>
//       <Grid>
//         {sampleImages.map((image) => (
//           <Grid.Col key={image.id} span={2}>
//             <RoundedImageWrapper
//               onClick={() => handleImageClick(image)}
//               style={{
//                 borderColor:
//                   (image.isGallery && uploadedImage)
//                     ? 'var(--color-primary)'
//                     : selectedImageId === image.id
//                     ? 'var(--color-primary)'
//                     : 'transparent',
//               }}
//               $isGallery={image.isGallery}
//               $hasUploadedImage={image.isGallery && !!uploadedImage}
//             >
//               {image.isGallery ? (
//                 uploadedImage ? (
//                   <Image src={uploadedImage} alt="Uploaded profile" />
//                 ) : (
//                   <Image src={image.url} alt="Upload your own photo" />
//                 )
//               ) : (
//                 <Image src={image.url} alt={`Profile option ${image.id}`} />
//               )}
//             </RoundedImageWrapper>
//           </Grid.Col>
//         ))}
//       </Grid>

//       <HiddenFileInput
//         type="file"
//         ref={fileInputRef}
//         onChange={handleFileChange}
//         accept="image/*"
//       />

//       <ButtonDiv>
//         <ButtonComponent
//           $backgroundColor="var(--color-third)"
//           $height="3rem"
//           $borderRadius="20px"
//           $textColor="var(--color-black)"
//           $width="48%"
//           onClick={handleCancel}
//           disabled={isSaving}
//         >
//           Cancel
//         </ButtonComponent>
//         <ButtonComponent
//           $backgroundColor="var(--color-dark)"
//           $height="3rem"
//           $borderRadius="20px"
//           $textColor="var(--color-background)"
//           $width="48%"
//           onClick={handleSave}
//           loading={isSaving}
//           disabled={isSaving || !name.trim()}
//         >
//           {isSaving ? 'Saving...' : 'Save'}
//         </ButtonComponent>
//       </ButtonDiv>
//     </MainDiv2>
    
//   );
// };

// export default EditUserSetting;

import React, { useState, useRef, useEffect } from 'react';
import { ButtonComponent } from '@shared/styles/Button';
import { Grid, Image } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '@features/profile/hooks/hooks';
import { patchProfileField, fetchProfileAvatar, updateProfileAvatar } from '@features/profile/profileSlice';
import { MainDiv2, ButtonDiv, StyledInput, HiddenFileInput, RoundedImageWrapper } from '@shared/styles/Modals';
import { sampleImages } from '@shared/store/data/Modals';
import { showNotification } from '@mantine/notifications';

interface ProfileData {
  username: string;
  email: string;
  name?: string;
  phone?: string;
  language?: string;
  last_password_update?: string;
  avatar?: string;
}

interface EditUserSettingProps {
  onCancel?: () => void;
  currentProfile?: ProfileData | null;
}

interface ProfileImage { 
  id: string; 
  url: string; 
  isGallery?: boolean; 
}

const EditUserSetting: React.FC<EditUserSettingProps> = ({ onCancel, currentProfile }) => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.data);
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Set initial name from either currentProfile or redux profile
    const initialName = currentProfile?.name || profile?.name || currentProfile?.username || '';
    setName(initialName);

    // If there's an avatar in the profile, set it as uploaded image
    if (profile?.avatar) {
      setUploadedImage(profile.avatar);
    }
  }, [dispatch, currentProfile, profile]);

  const handleCancel = () => {
    setError(null);
    onCancel?.();
  };

 const handleSave = async () => {
  setError(null);
  setIsSaving(true);

  try {
    // Validate name
    if (!name.trim()) {
      setError('Name cannot be empty');
      showNotification({
        title: 'Invalid Input',
        message: 'Name cannot be empty',
        color: 'red',
      });
      setIsSaving(false);
      return;
    }

    // Prepare promises array for all updates
    const updatePromises = [];

    // Update name if it has changed
    if (name.trim() !== (currentProfile?.name || profile?.name || '')) {
      updatePromises.push(
        dispatch(patchProfileField({ field: 'name', value: name.trim() })).unwrap()
      );
    }

    // Update avatar if a file is selected
    if (selectedFile) {
      // Validate file
      const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!validTypes.includes(selectedFile.type)) {
        setError('Invalid file type. Please upload a JPEG, PNG, or GIF image.');
        showNotification({
          title: 'Invalid File',
          message: 'Invalid file type. Please upload a JPEG, PNG, or GIF image.',
          color: 'red',
        });
        setIsSaving(false);
        return;
      }
      
      if (selectedFile.size > maxSize) {
        setError('File size exceeds 5MB limit.');
        showNotification({
          title: 'Invalid File',
          message: 'File size exceeds 5MB limit.',
          color: 'red',
        });
        setIsSaving(false);
        return;
      }

      // Dispatch with the File object directly
      updatePromises.push(dispatch(updateProfileAvatar(selectedFile)).unwrap());
    }

    // Execute all updates
    await Promise.all(updatePromises);

    showNotification({
      title: 'Success',
      message: 'Profile updated successfully',
      color: 'green',
    });
    onCancel?.();
  } catch (error: any) {
    console.error('Failed to save profile:', error);
    const errorMessage = error.message || 'Failed to update profile';
    setError(errorMessage);
    showNotification({
      title: 'Update Failed',
      message: errorMessage,
      color: 'red',
    });
  } finally {
    setIsSaving(false);
  }
};

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setError(null);
  };

  const handleImageClick = (image: ProfileImage) => {
    if (image.isGallery) {
      fileInputRef.current?.click();
    } else {
      setSelectedImageId(image.id);
      setUploadedImage(null);
      setSelectedFile(null);
      setError(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImage(event.target.result as string);
          setSelectedImageId(null);
          setError(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Determine which image to display
  const currentAvatar = uploadedImage || 
                       (selectedImageId && sampleImages.find(img => img.id === selectedImageId)?.url) || 
                       profile?.avatar;

  return (
    <MainDiv2>
      <h3>User Settings</h3>

      <p>Name</p>
      <StyledInput
        value={name}
        onChange={handleNameChange}
        placeholder="Enter your name"
        disabled={isSaving}
      />

      <p>Profile Image</p>
      <Grid>
        {sampleImages.map((image) => (
          <Grid.Col key={image.id} span={2}>
            <RoundedImageWrapper
              onClick={() => handleImageClick(image)}
              style={{
                borderColor:
                  (image.isGallery && uploadedImage) ||
                  (image.isGallery && profile?.avatar && !uploadedImage && !selectedImageId)
                    ? 'var(--color-primary)'
                    : selectedImageId === image.id
                    ? 'var(--color-primary)'
                    : 'transparent',
              }}
              $isGallery={image.isGallery}
              $hasUploadedImage={(image.isGallery && !!uploadedImage) || 
                               (image.isGallery && !!profile?.avatar && !uploadedImage && !selectedImageId)}
            >
              {image.isGallery ? (
                currentAvatar ? (
                  <Image src={currentAvatar} alt="Profile" />
                ) : (
                  <Image src={image.url} alt="Upload your own photo" />
                )
              ) : (
                <Image src={image.url} alt={`Profile option ${image.id}`} />
              )}
            </RoundedImageWrapper>
          </Grid.Col>
        ))}
      </Grid>
      {error && (
        <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          {error}
        </p>
      )}

      <HiddenFileInput
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/gif"
      />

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
          disabled={isSaving || (!name.trim() && !selectedFile)}
        >
          {isSaving ? 'Saving...' : 'Save'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv2>
  );
};

export default EditUserSetting;