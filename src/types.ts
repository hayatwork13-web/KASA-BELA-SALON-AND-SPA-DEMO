export interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  category: 'hair' | 'spa' | 'beauty';
}

export interface SignatureExperience {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  description: string;
  benefits: string[];
  gradient: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  service: string;
}

export interface BookingFormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}
