

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppThunk } from '@shared/store/store';
import { getUserProfile, updateProfileField as apiUpdateProfileField, changePassword as apiChangePassword, deleteUser, getProfileAvatar, updateProfileAvatar as apiUpdateProfileAvatar } from '@shared/api/authService';

interface ProfileState {
  data: ProfileData | null;
  loading: boolean;
  error: string | null;
}

interface ProfileData {

  username: string;
  email: string;
  name?: string;
  phone?: string;
  language?: string;
  last_password_update?: string;
  avatar?: string;
  notifications?: boolean;

}

const initialState: ProfileState = {
  data: null,
  loading: false,
  error: null,
};

interface ApiError {
  code?: string;
  message: string;
  field?: string;
  errors?: Record<string, string[]>;
}

export const fetchAndSaveProfile = (): AppThunk => async (dispatch) => {
  try {
    dispatch(setProfileLoading(true));
    const profileData = await getUserProfile();
    const avatarData = await getProfileAvatar();
    const combinedProfile: ProfileData = {
      ...profileData,
      avatar: avatarData[0]?.download_url || undefined,
      notifications: profileData.notifications || false,
    };
    dispatch(setProfile(combinedProfile));
    console.log(combinedProfile)
  } catch (error: any) {
    dispatch(setProfileError(error.message || 'Failed to fetch profile'));
  } finally {
    dispatch(setProfileLoading(false));
  }
};

export const fetchProfileAvatar = createAsyncThunk<
  string | undefined,
  void,
  { rejectValue: ApiError }
>(
  'profile/fetchProfileAvatar',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getProfileAvatar();
      return response[0]?.download_url;
    } catch (error: any) {
      console.error('Failed to fetch avatar:', error);
      return rejectWithValue({
        code: error.code || 'avatar_fetch_failed',
        message: error.message || 'Failed to fetch avatar',
      });
    }
  }
);

export const updateProfileAvatar = createAsyncThunk<
  string,
  File,
  { rejectValue: ApiError }
>(
  'profile/updateProfileAvatar',
  async (file, { rejectWithValue }) => {
    try {
      const response = await apiUpdateProfileAvatar(file);
      return response.download_url;
    } catch (error: any) {
      console.error('Failed to update avatar:', error);
      return rejectWithValue({
        code: error.code || 'avatar_update_failed',
        message: error.message || 'Failed to update avatar',
      });
    }
  }
);

export const patchProfileField = createAsyncThunk<
  void,
  { field: string; value: string | boolean },
  { rejectValue: string }
>(
  'profile/patchProfileField',
  async ({ field, value }, { dispatch, rejectWithValue }) => {
    try {
      await apiUpdateProfileField(field, value);
      dispatch(updateProfileField({ field, value }));
    } catch (error: any) {
      console.error('Failed to update field:', error);
      return rejectWithValue(error.message || 'Failed to update profile field');
    }
  }
);

export const changePassword = createAsyncThunk<
  string,
  { oldPassword: string; newPassword: string },
  { rejectValue: string }
>(
  'profile/changePassword',
  async ({ oldPassword, newPassword }, { rejectWithValue }) => {
    try {
      await apiChangePassword(oldPassword, newPassword);
      return new Date().toISOString();
    } catch (error: any) {
      console.error('Failed to change password:', error);
      return rejectWithValue(error.message || 'Failed to change password');
    }
  }
);

export const deleteAccount = createAsyncThunk<
  void,
  string,
  { rejectValue: ApiError }
>(
  'profile/deleteAccount',
  async (password: string, { rejectWithValue }) => {
    try {
      await deleteUser(password);
    } catch (error: any) {
      console.error('Account deletion failed:', error);
      return rejectWithValue({
        code: error.code || 'account_deletion_failed',
        message: error.message || 'Failed to delete account',
      });
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfileLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setProfile(state, action: PayloadAction<ProfileState['data']>) {
      state.data = action.payload;
      state.error = null;
    },
    setProfileError(state, action: PayloadAction<string>) {
      state.error = action.payload;
    },
    updateProfileField(
      state,
      action: PayloadAction<{ field: string; value: string | boolean }>
    ) {
      if (state.data) {
        state.data = {
          ...state.data,
          [action.payload.field]: action.payload.value,
        };
      }
    },
    clearProfile(state) {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileAvatar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfileAvatar.fulfilled, (state, action) => {
        state.loading = false;
        if (state.data && action.payload) {
          state.data.avatar = action.payload;
        }
      })
      .addCase(fetchProfileAvatar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch avatar';
      })
      .addCase(updateProfileAvatar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfileAvatar.fulfilled, (state, action) => {
        state.loading = false;
        if (state.data) {
          state.data.avatar = action.payload;
        }
      })
      .addCase(updateProfileAvatar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to update avatar';
      })
      .addCase(patchProfileField.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(patchProfileField.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(patchProfileField.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update profile field';
      })
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.loading = false;
        if (state.data) {
          state.data.last_password_update = action.payload;
        }
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to change password';
      })
      .addCase(deleteAccount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.loading = false;
        state.data = null;
        state.error = null;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to delete account';
      });
  },
});

export const { setProfileLoading, setProfile, setProfileError, updateProfileField, clearProfile } = profileSlice.actions;

export default profileSlice.reducer;