import {
  TbHome, TbCalendar, TbChartBar, TbSettings,
  TbUser, TbHeadset, TbClipboardList, TbLogout,
  TbLeaf, TbRuler
} from 'react-icons/tb';

// Main navigation links with routes
export const mainNavLinks = [
  { icon: TbHome, label: 'Home', section: '' },
  { icon: TbCalendar, label: 'Calendar', section: 'calendar' },
  { icon: TbChartBar, label: 'Analysis', section: 'analysis' },
  { icon: TbSettings, label: 'Control', section: 'control' },
];

// Sub-navigation links with routes
export const subNavLinks = {
  analysis: [
    { icon: TbLeaf, label: 'Greenhouses', section: 'analysis/greenhouses' },
    { icon: TbRuler, label: 'Sensors', section: 'analysis/sensors' },
    { icon: TbRuler, label: 'Fields', section: 'analysis/fields' },
  ],
};

// Footer navigation links
export const footerNavLinks = [
  { icon: TbUser, label: 'Profile', section: 'profile' },
  { icon: TbHeadset, label: 'Support', section: 'support' },
  { icon: TbClipboardList, label: 'Management', section: 'management' },
];

// Logout link
export const logoutNavLink = {
  icon: TbLogout,
  label: 'Logout',
  section: 'logout'
};