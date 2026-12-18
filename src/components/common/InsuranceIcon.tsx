import React from 'react';
import {
  Bike,
  CarFront,
  Flame,
  HardHat,
  HeartHandshake,
  HeartPulse,
  House,
  Plane,
  ShieldCheck,
  ShieldPlus,
  Store,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import type { InsuranceIconName } from '@/types';

interface InsuranceIconProps {
  name: InsuranceIconName;
  className?: string;
}

const iconMap: Record<InsuranceIconName, LucideIcon> = {
  HeartHandshake,
  HeartPulse,
  CarFront,
  Bike,
  Truck,
  ShieldCheck,
  House,
  Plane,
  Store,
  HardHat,
  Flame,
  ShieldPlus,
};

export const InsuranceIcon: React.FC<InsuranceIconProps> = ({
  name,
  className = 'w-6 h-6',
}) => {
  const Icon = iconMap[name] ?? ShieldCheck;
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
};
