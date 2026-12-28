import React from 'react';
import {
  Briefcase,
  Code2,
  Globe,
  Laptop,
  LayoutDashboard,
  Megaphone,
  Palette,
  PenTool,
  Search,
  TerminalSquare,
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
  className = 'w-6 h-6 text-white',
}) => {
  if (homeStyle) {
    switch (iconKey) {
      case 'code':
      case 'globe':
        return <Globe className={className} strokeWidth={1.8} />;
      case 'palette':
      case 'pen':
        return <Palette className={className} strokeWidth={1.8} />;
      case 'megaphone':
        return <Megaphone className={className} strokeWidth={1.8} />;
      case 'briefcase':
      case 'laptop':
        return <Laptop className={className} strokeWidth={1.8} />;
      case 'search':
      case 'trending':
        return <TrendingUp className={className} strokeWidth={1.8} />;
      case 'python':
        return <TerminalSquare className={className} strokeWidth={1.9} />;
      case 'uiux':
        return <LayoutDashboard className={className} strokeWidth={1.9} />;
      case 'video':
        return <Video className={className} strokeWidth={1.8} />;
    }
  }

  switch (iconKey) {
    case 'code':
    case 'globe':
      return <Code2 className={className} strokeWidth={2.4} />;
    case 'pen':
      return <PenTool className={className} strokeWidth={2.2} />;
    case 'palette':
      return <Palette className={className} strokeWidth={2.2} />;
    case 'python':
      return <TerminalSquare className={className} strokeWidth={2.2} />;
    case 'megaphone':
      return <Megaphone className={className} strokeWidth={2.2} />;
    case 'uiux':
      return <LayoutDashboard className={className} strokeWidth={2.2} />;
    case 'briefcase':
    case 'laptop':
      return <Briefcase className={className} strokeWidth={2.2} />;
    case 'search':
    case 'trending':
      return <Search className={className} strokeWidth={2.2} />;
    case 'video':
      return <Video className={className} strokeWidth={2.2} />;
  }
};
