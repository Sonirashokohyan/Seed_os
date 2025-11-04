
import ChangeEmail from "@shared/components/Modals/ChangeEmail";
import ChangeLanguage from "@shared/components/Modals/ChangeLanguage";
import ChangePassword from "@shared/components/Modals/ChangePassword";
import ChangePhoneNumber from "@shared/components/Modals/ChangePhoneNumber";
import DeleteAccount from "@shared/components/Modals/DeleteAccount";
import EditUserSetting from "@shared/components/Modals/EditUserSetting";
import ProfPic from "@shared/Images/default-avatar.png";
import { FaPen } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdPhone, MdOutlineEmail } from "react-icons/md";
import { GoLock } from "react-icons/go";
import { FaClockRotateLeft } from "react-icons/fa6";
import { GiWorld } from "react-icons/gi";
import { RiDeleteBin6Line } from "react-icons/ri";

interface ProfileDataInput {
  username: string;
  email: string;
  name?: string;
  phone?: string;
  language?: string;
  password_updated?: string;
  avatar?: string;
  notifications?: boolean;
}

export const createProfileData = (data: ProfileDataInput| null) => ({
  left: [
    {
      withImage: true,
      imageSrc: data?.avatar || ProfPic,
      title: data?.name || data?.username || 'User',
      onEdit: <FaPen />,
      component: <EditUserSetting />,
    },
    {
      icon: <IoMdNotificationsOutline />,
      title: "Notifications",
      // withSwitch: true,
      component: null,
    },
    {
      icon: <MdPhone />,
      title: "Main Phone",
      subtitle: data?.phone || 'Not set',
      component: <ChangePhoneNumber />,
    },
    {
      icon: <MdOutlineEmail />,
      title: "Email",
      subtitle: data?.email || 'Not set',
      component: <ChangeEmail />,
    },
  ],
  right: [
    {
      icon: <GoLock />,
      title: "Password",
      subtitle: "********",
      component: <ChangePassword />,
    },
    {
      icon: <FaClockRotateLeft />,
      title: "Update Password",
      subtitle: data?.password_updated,
      component: null,
    },
    {
      icon: <GiWorld />,
      title: "Language",
      subtitle: data?.language || 'English',
      component: <ChangeLanguage />,
    },
    {
      icon: <RiDeleteBin6Line />,
      title: "Delete Account",
      subtitle: "Permanently Delete Data",
      component: <DeleteAccount />,
    },
  ],
});