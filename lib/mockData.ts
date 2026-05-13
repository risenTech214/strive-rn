export type Pro = {
  id: string;
  name: string;
  disciplines: string[];
  neighborhood: string;
  distance_mi: number;
  avg_rating: number;
  total_reviews: number;
  rate: number;
  bio: string;
  photos: string[];
  verified: boolean;
  background_checked: boolean;
  availability: string;
};

export type Session = {
  id: string;
  proId: string;
  proName: string;
  proAvatar: string;
  discipline: string;
  datetime: string;
  location: string;
  status: 'requested' | 'confirmed' | 'completed' | 'cancelled';
  reviewed: boolean;
};

export type Message = {
  id: string;
  text: string;
  fromMe: boolean;
  timestamp: string;
};

export type Thread = {
  id: string;
  proId: string;
  proName: string;
  proAvatar: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  messages: Message[];
};

export const CURRENT_USER = {
  name: 'Alex Rivera',
  email: 'alex@example.com',
  avatar: 'https://i.pravatar.cc/150?img=33',
  neighborhood: 'Brickell, Miami',
  memberSince: 'January 2025',
  goals: ['Flexibility', 'Strength', 'Mindfulness'],
  disciplines: ['Yoga', 'Pilates'],
  sessionsCount: 14,
  streak: 5,
  budget: 300,
};

export const PROS: Pro[] = [
  {
    id: 'p1',
    name: 'Sofia Martinez',
    disciplines: ['Yoga', 'Pilates'],
    neighborhood: 'Wynwood',
    distance_mi: 1.2,
    avg_rating: 4.9,
    total_reviews: 48,
    rate: 80,
    bio: 'Certified yoga & Pilates instructor with 8 years of experience. I specialize in mind-body connection and functional movement for all levels.',
    photos: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
      'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600',
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600',
    ],
    verified: true,
    background_checked: true,
    availability: 'Mon – Fri, 7am – 7pm',
  },
  {
    id: 'p2',
    name: 'Marcus Johnson',
    disciplines: ['Strength', 'HIIT'],
    neighborhood: 'Brickell',
    distance_mi: 0.8,
    avg_rating: 4.8,
    total_reviews: 62,
    rate: 95,
    bio: 'Former D1 athlete turned personal trainer. I build programs that produce real results through progressive overload and smart programming.',
    photos: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600',
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600',
    ],
    verified: true,
    background_checked: true,
    availability: 'Daily, 6am – 8pm',
  },
  {
    id: 'p3',
    name: 'Elena Chen',
    disciplines: ['Pilates', 'Recovery'],
    neighborhood: 'Coral Gables',
    distance_mi: 2.4,
    avg_rating: 5.0,
    total_reviews: 31,
    rate: 110,
    bio: 'Clinical Pilates practitioner focused on rehabilitation and injury prevention. Perfect for post-injury recovery and chronic pain.',
    photos: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    ],
    verified: true,
    background_checked: false,
    availability: 'Tue, Thu, Sat',
  },
  {
    id: 'p4',
    name: 'James Okafor',
    disciplines: ['Outdoor', 'Strength'],
    neighborhood: 'Coconut Grove',
    distance_mi: 3.1,
    avg_rating: 4.7,
    total_reviews: 19,
    rate: 75,
    bio: 'Outdoor fitness coach specializing in functional training using parks, trails, and natural environments. No gym needed.',
    photos: [
      'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600',
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600',
      'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600',
      'https://images.unsplash.com/photo-1535743686920-55e4145369b9?w=600',
    ],
    verified: true,
    background_checked: true,
    availability: 'Weekends + Tue/Thu AM',
  },
  {
    id: 'p5',
    name: 'Priya Nair',
    disciplines: ['Yoga', 'Meditation'],
    neighborhood: 'Edgewater',
    distance_mi: 1.7,
    avg_rating: 4.9,
    total_reviews: 55,
    rate: 85,
    bio: 'Ashtanga yoga & mindfulness teacher trained in Mysore, India. I guide students toward a sustainable, life-changing practice.',
    photos: [
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
      'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600',
    ],
    verified: true,
    background_checked: true,
    availability: 'Mon – Sat, 6am – 6pm',
  },
  {
    id: 'p6',
    name: 'Carlos Ruiz',
    disciplines: ['Strength', 'Nutrition'],
    neighborhood: 'Little Havana',
    distance_mi: 2.0,
    avg_rating: 4.6,
    total_reviews: 27,
    rate: 70,
    bio: 'Certified strength & conditioning specialist + nutrition coach. I combine training and nutrition for maximum transformation.',
    photos: [
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600',
    ],
    verified: false,
    background_checked: true,
    availability: 'Mon – Fri, 8am – 6pm',
  },
  {
    id: 'p7',
    name: 'Aisha Williams',
    disciplines: ['Recovery', 'Mobility'],
    neighborhood: 'Design District',
    distance_mi: 1.4,
    avg_rating: 4.8,
    total_reviews: 41,
    rate: 90,
    bio: 'Licensed massage therapist & mobility specialist. I use evidence-based techniques to reduce pain and restore movement.',
    photos: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600',
      'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600',
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
    ],
    verified: true,
    background_checked: true,
    availability: 'Tue – Sat, 9am – 7pm',
  },
  {
    id: 'p8',
    name: 'Tom Nguyen',
    disciplines: ['HIIT', 'Outdoor'],
    neighborhood: 'Midtown',
    distance_mi: 0.9,
    avg_rating: 4.5,
    total_reviews: 14,
    rate: 65,
    bio: 'High-energy bootcamp and HIIT coach. Outdoor sessions in Midtown parks. Perfect for those who hate the gym.',
    photos: [
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600',
      'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600',
      'https://images.unsplash.com/photo-1535743686920-55e4145369b9?w=600',
      'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600',
    ],
    verified: true,
    background_checked: false,
    availability: 'Daily, 6am – 10am',
  },
];

export const SESSIONS: Session[] = [
  {
    id: 's1',
    proId: 'p1',
    proName: 'Sofia Martinez',
    proAvatar: 'https://i.pravatar.cc/150?img=5',
    discipline: 'Yoga',
    datetime: 'Tomorrow, 8:00 AM',
    location: 'Wynwood Arts District',
    status: 'confirmed',
    reviewed: false,
  },
  {
    id: 's2',
    proId: 'p2',
    proName: 'Marcus Johnson',
    proAvatar: 'https://i.pravatar.cc/150?img=12',
    discipline: 'Strength',
    datetime: 'Fri, May 16 · 7:00 AM',
    location: 'Brickell Key Park',
    status: 'requested',
    reviewed: false,
  },
  {
    id: 's3',
    proId: 'p5',
    proName: 'Priya Nair',
    proAvatar: 'https://i.pravatar.cc/150?img=47',
    discipline: 'Yoga',
    datetime: 'Mon, May 5 · 9:00 AM',
    location: 'Edgewater Bayfront',
    status: 'completed',
    reviewed: false,
  },
  {
    id: 's4',
    proId: 'p7',
    proName: 'Aisha Williams',
    proAvatar: 'https://i.pravatar.cc/150?img=25',
    discipline: 'Recovery',
    datetime: 'Sat, Apr 26 · 10:30 AM',
    location: 'Design District Studio',
    status: 'completed',
    reviewed: true,
  },
  {
    id: 's5',
    proId: 'p4',
    proName: 'James Okafor',
    proAvatar: 'https://i.pravatar.cc/150?img=8',
    discipline: 'Outdoor',
    datetime: 'Sat, Apr 19 · 7:00 AM',
    location: 'Coconut Grove Park',
    status: 'completed',
    reviewed: true,
  },
];

export const THREADS: Thread[] = [
  {
    id: 't1',
    proId: 'p1',
    proName: 'Sofia Martinez',
    proAvatar: 'https://i.pravatar.cc/150?img=5',
    lastMessage: 'See you tomorrow at 8! Bring a mat.',
    lastTime: '2m ago',
    unread: 1,
    messages: [
      { id: 'm1', text: 'Hi Sofia! Looking forward to our session tomorrow.', fromMe: true, timestamp: '9:10 AM' },
      { id: 'm2', text: 'So excited to work with you! We\'ll be doing a flow-focused class.', fromMe: false, timestamp: '9:14 AM' },
      { id: 'm3', text: 'Perfect, should I bring anything specific?', fromMe: true, timestamp: '9:15 AM' },
      { id: 'm4', text: 'See you tomorrow at 8! Bring a mat.', fromMe: false, timestamp: '9:16 AM' },
    ],
  },
  {
    id: 't2',
    proId: 'p2',
    proName: 'Marcus Johnson',
    proAvatar: 'https://i.pravatar.cc/150?img=12',
    lastMessage: 'Friday confirmed. We\'ll start with deadlifts.',
    lastTime: '1h ago',
    unread: 0,
    messages: [
      { id: 'm1', text: 'Hey Marcus, can we confirm Friday at 7?', fromMe: true, timestamp: '8:00 AM' },
      { id: 'm2', text: 'Friday confirmed. We\'ll start with deadlifts.', fromMe: false, timestamp: '8:45 AM' },
    ],
  },
  {
    id: 't3',
    proId: 'p5',
    proName: 'Priya Nair',
    proAvatar: 'https://i.pravatar.cc/150?img=47',
    lastMessage: 'Thank you for the review!',
    lastTime: 'Yesterday',
    unread: 0,
    messages: [
      { id: 'm1', text: 'That session was amazing, thank you Priya.', fromMe: true, timestamp: 'Mon 9:45 AM' },
      { id: 'm2', text: 'Thank you for the review!', fromMe: false, timestamp: 'Mon 10:00 AM' },
    ],
  },
];

export const DISCIPLINES = [
  'Yoga', 'Pilates', 'Strength', 'HIIT', 'Outdoor',
  'Recovery', 'Mobility', 'Meditation', 'Nutrition', 'Dance',
  'Boxing', 'Swimming',
];

export const REVIEWS: Record<string, { author: string; rating: number; text: string; date: string }[]> = {
  p1: [
    { author: 'Jordan K.', rating: 5, text: 'Sofia is absolutely incredible. Best yoga session I\'ve ever had.', date: 'Apr 2026' },
    { author: 'Maria L.', rating: 5, text: 'So calming and professional. I leave every session feeling brand new.', date: 'Mar 2026' },
    { author: 'David R.', rating: 5, text: 'Perfect pace, great cues, highly recommend!', date: 'Mar 2026' },
  ],
  p2: [
    { author: 'Chris M.', rating: 5, text: 'Marcus pushed me harder than I\'ve ever pushed myself. Results in 4 weeks!', date: 'Apr 2026' },
    { author: 'Tanya B.', rating: 4, text: 'Great trainer, very knowledgeable. Sessions fly by.', date: 'Mar 2026' },
  ],
  p3: [
    { author: 'Sam W.', rating: 5, text: 'After my back injury, Elena helped me move without pain again. Life-changing.', date: 'Apr 2026' },
  ],
};
