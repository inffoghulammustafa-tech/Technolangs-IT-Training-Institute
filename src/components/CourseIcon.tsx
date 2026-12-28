import React from 'react';
import {
  Briefcase,
  Code2,
  Globe,
  Laptop,
  Megaphone,
  Palette,
  Search,
  TrendingUp,
  Video,
} from 'lucide-react';
import { CourseItem } from '../data/instituteData';

interface CourseIconProps {
  iconKey: CourseItem['iconKey'];
  homeStyle?: boolean;
  className?: string;
}

export const CourseIcon: React.FC<CourseIconProps> = ({
  iconKey,
  homeStyle = false,
  className = 'w-11 h-11 text-[#05582D]',
}) => {
  if (homeStyle) {
    switch (iconKey) {
      case 'code':
      case 'globe':
        return <Globe className={className} strokeWidth={1.8} />;
      case 'palette':
        return <Palette className={className} strokeWidth={1.8} />;
      case 'megaphone':
        return <Megaphone className={className} strokeWidth={1.8} />;
      case 'briefcase':
      case 'laptop':
        return <Laptop className={className} strokeWidth={1.8} />;
      case 'search':
      case 'trending':
        return <TrendingUp className={className} strokeWidth={1.8} />;
      case 'video':
        return <Video className={className} strokeWidth={1.8} />;
    }
  }

  switch (iconKey) {
    case 'code':
    case 'globe':
      return <Code2 className={className} strokeWidth={2.2} />;
    case 'palette':
      return <Palette className={className} strokeWidth={2} />;
    case 'megaphone':
      return <Megaphone className={className} strokeWidth={2} />;
    case 'briefcase':
    case 'laptop':
      return <Briefcase className={className} strokeWidth={2} />;
    case 'search':
    case 'trending':
      return <Search className={className} strokeWidth={2.2} />;
    case 'video':
      return <Video className={className} strokeWidth={2} />;
  }
};
