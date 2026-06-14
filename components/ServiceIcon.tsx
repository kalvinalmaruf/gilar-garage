import {
  BatteryCharging,
  Disc3,
  Droplets,
  Gauge,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

type ServiceIconProps = {
  name: ServiceIconName;
  className?: string;
};

const icons: Record<ServiceIconName, LucideIcon> = {
  wrench: Wrench,
  oil: Droplets,
  gauge: Gauge,
  brake: Disc3,
  battery: BatteryCharging,
  electric: Zap,
};

export default function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = icons[name];

  return <Icon className={className} strokeWidth={2.4} />;
}