import {
  _id,
  _price,
  _times,
  _fullName,
  _postTitles,
  _description,
  _productNames,
} from './_mock';

// ----------------------------------------------------------------------

export const _myAccount = {
  displayName: 'Sriyansh Rajput',
  email: 'rajputsriyansh631@gmail.com',
  photoURL: '/assets/images/avatar/sriy.jpeg',
};

// ----------------------------------------------------------------------

     export const _users = [
  {
    id: '1',
    name: 'Portfolio Website',
    company: 'React JS + MUI',
    role: 'Frontend Project',
    isVerified: true,
    avatarUrl: '/assets/images/avatar/avatar-1.webp',
    status: 'Completed',
  },
  {
    id: '2',
    name: 'Task Manager',
    company: 'React JS',
    role: 'CRUD Application',
    isVerified: true,
    avatarUrl: '/assets/images/avatar/avatar-2.webp',
    status: 'Completed',
  },
  {
    id: '3',
    name: 'Weather App',
    company: 'JavaScript API',
    role: 'API Project',
    isVerified: true,
    avatarUrl: '/assets/images/avatar/avatar-3.webp',
    status: 'Completed',
  },
  {
    id: '4',
    name: 'E-Commerce UI',
    company: 'React + Tailwind',
    role: 'Frontend Project',
    isVerified: true,
    avatarUrl: '/assets/images/avatar/avatar-4.webp',
    status: 'In Progress',
  },
  {
    id: '5',
    name: 'Blog Website',
    company: 'React JS',
    role: 'Frontend Project',
    isVerified: true,
    avatarUrl: '/assets/images/avatar/avatar-5.webp',
    status: 'Completed',
  },
];

// ----------------------------------------------------------------------

export const _posts = [...Array(23)].map((_, index) => ({
  id: _id(index),
  title: _postTitles(index),
  description: _description(index),
  coverUrl: `/assets/images/cover/cover-${index + 1}.webp`,
  totalViews: 8829,
  totalComments: 7977,
  totalShares: 8556,
  totalFavorites: 8870,
  postedAt: _times(index),
  author: {
    name: _fullName(index),
    avatarUrl: `/assets/images/avatar/avatar-${index + 1}.webp`,
  },
}));

// ----------------------------------------------------------------------

const COLORS = [
  '#00AB55',
  '#000000',
  '#FFFFFF',
  '#FFC0CB',
  '#FF4842',
  '#1890FF',
  '#94D82D',
  '#FFC107',
];

export const _products = [...Array(24)].map((_, index) => {
  const setIndex = index + 1;

  return {
    id: _id(index),
    price: _price(index),
    name: _productNames(index),
    priceSale: setIndex % 3 ? null : _price(index),
    coverUrl: `/assets/images/product/product-${setIndex}.webp`,
    colors:
      (setIndex === 1 && COLORS.slice(0, 2)) ||
      (setIndex === 2 && COLORS.slice(1, 3)) ||
      (setIndex === 3 && COLORS.slice(2, 4)) ||
      (setIndex === 4 && COLORS.slice(3, 6)) ||
      (setIndex === 23 && COLORS.slice(4, 6)) ||
      (setIndex === 24 && COLORS.slice(5, 6)) ||
      COLORS,
    status:
      ([1, 3, 5].includes(setIndex) && 'sale') || ([4, 8, 12].includes(setIndex) && 'new') || '',
  };
});

// ----------------------------------------------------------------------

export const _langs = [
  {
    value: 'en',
    label: 'English',
    icon: '/assets/icons/flags/ic-flag-in.svg',
  },
  {
    value: 'de',
    label: 'German',
    icon: '/assets/icons/flags/ic-flag-in.svg',
  },
  {
    value: 'fr',
    label: 'French',
    icon: '/assets/icons/flags/ic-flag-in.svg',
  },
];

// ----------------------------------------------------------------------

      export const _timeline = [
  {
    id: '1',
    title: 'Started Learning HTML & CSS',
    type: 'order1',
    time: new Date(),
  },
  {
    id: '2',
    title: 'Learned JavaScript',
    type: 'order2',
    time: new Date(),
  },
  {
    id: '3',
    title: 'Built First React Project',
    type: 'order3',
    time: new Date(),
  },
  {
    id: '4',
    title: 'Completed 10+ Projects',
    type: 'order4',
    time: new Date(),
  },
  {
    id: '5',
    title: 'Preparing For Frontend Developer Role',
    type: 'order5',
    time: new Date(),
  },
]; 
      export const _traffic = [
  {
    value: 'github',
    label: 'GitHub',
    total: 30,
  },
  {
    value: 'linkedin',
    label: 'LinkedIn',
    total: 500,
  },
  {
    value: 'react',
    label: 'React Projects',
    total: 10,
  },
  {
    value: 'certificate',
    label: 'Certificates',
    total: 10,
  },
];

       export const _tasks = [
  {
    id: '1',
    name: 'Master React JS',
  },
  {
    id: '2',
    name: 'Learn Next.js',
  },
  {
    id: '3',
    name: 'Build Full Stack Projects',
  },
  {
    id: '4',
    name: 'Improve DSA Skills',
  },
  {
    id: '5',
    name: 'Get Frontend Developer Job',
  },
];

// ----------------------------------------------------------------------

export const _notifications = [
  {
    id: _id(1),
    title: 'Your order is placed',
    description: 'waiting for shipping',
    avatarUrl: null,
    type: 'order-placed',
    postedAt: _times(1),
    isUnRead: true,
  },
  {
    id: _id(2),
    title: _fullName(2),
    description: 'answered to your comment on the Minimal',
    avatarUrl: '/assets/images/avatar/avatar-2.webp',
    type: 'friend-interactive',
    postedAt: _times(2),
    isUnRead: true,
  },
  {
    id: _id(3),
    title: 'You have new message',
    description: '5 unread messages',
    avatarUrl: null,
    type: 'chat-message',
    postedAt: _times(3),
    isUnRead: false,
  },
  {
    id: _id(4),
    title: 'You have new mail',
    description: 'sent from Guido Padberg',
    avatarUrl: null,
    type: 'mail',
    postedAt: _times(4),
    isUnRead: false,
  },
  {
    id: _id(5),
    title: 'Delivery processing',
    description: 'Your order is being shipped',
    avatarUrl: null,
    type: 'order-shipped',
    postedAt: _times(5),
    isUnRead: false,
  },
];
