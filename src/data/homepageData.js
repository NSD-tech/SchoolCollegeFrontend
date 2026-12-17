import { BookOpen, Bus, FlaskConical, GraduationCap, Laptop, Leaf, LibraryBig, Trophy, Users } from 'lucide-react';
import images from '../utils/imageUrls';

export const highlights = [
  { icon: Laptop, title: 'Smart Classrooms', description: 'Technology-enabled learning for all' },
  { icon: Users, title: 'Experienced Faculty', description: 'Qualified mentors who inspire' },
  { icon: Bus, title: 'Safe Transport', description: 'GPS-enabled buses for secure travel' },
  { icon: Leaf, title: 'Holistic Development', description: 'Mind · Body · Values' },
  { icon: FlaskConical, title: 'Modern Labs', description: 'Well-equipped labs for practical learning' },
];

export const academicFeatures = [
  { icon: BookOpen, title: 'UPBORD Curriculum', description: 'A comprehensive curriculum designed for holistic growth.' },
  { icon: GraduationCap, title: 'Experienced Faculty', description: 'Educators who inspire, mentor and bring out the best in every child.' },
  { icon: Leaf, title: 'Innovative Learning', description: 'Activity-based, experiential and technology-integrated learning.' },
  { icon: Trophy, title: 'Excellence Driven', description: 'Academics, sports, arts and life skills for all-round development.' },
];

export const facilities = [
  { image: images.classroom, icon: Laptop, title: 'Smart Classrooms', description: 'Digital classrooms with smart boards and audio-visual aids.' },
  { image: images.lab, icon: FlaskConical, title: 'Science Laboratories', description: 'Well-equipped labs to encourage curiosity and innovation.' },
  { image: images.library, icon: LibraryBig, title: 'Library', description: 'A rich collection of books to nurture reading and research.' },
  { image: images.bus, icon: Bus, title: 'Transport', description: 'Safe, reliable and GPS-enabled transport across routes.' },
];

export const galleryImages = [
  { src: images.sports, alt: 'Sports activities', category: 'Sports' },
  { src: images.lab, alt: 'Science learning', category: 'Academics' },
  { src: images.event, alt: 'School event', category: 'Events' },
  { src: images.culture, alt: 'Cultural programme', category: 'Events' },
  { src: images.activity, alt: 'Classroom activity', category: 'Academics' },
];
