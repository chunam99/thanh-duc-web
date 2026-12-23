import type { IconType } from "react-icons";
import {
  FiBookOpen,
  FiBriefcase,
  FiDollarSign,
  FiFileText,
  FiGrid,
  FiPercent,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

const iconClass = "h-7 w-7 stroke-[1.7]";
const serviceIcons: Record<string, IconType> = {
  audit: FiFileText,
  accounting: FiBookOpen,
  tax: FiPercent,
  ma: FiBriefcase,
  law: FiFileText,
  cost: FiDollarSign,
  training: FiBookOpen,
};

const reasonIcons: Record<string, IconType> = {
  experts: FiUsers,
  training: FiBookOpen,
  law: FiFileText,
  cost: FiDollarSign,
};

function MappedIcon({
  name,
  icons,
  className = iconClass,
}: {
  name: string;
  icons: Record<string, IconType>;
  className?: string;
}) {
  const Icon = icons[name] ?? FiGrid;
  return <Icon aria-hidden="true" focusable="false" className={className} />;
}

export function ServiceIcon({ name }: { name: string }) {
  return (
    <MappedIcon
      name={name}
      icons={serviceIcons}
      className="h-8 w-8 stroke-[1.6]"
    />
  );
}

export function ReasonIcon({ name }: { name: string }) {
  return (
    <MappedIcon
      name={name}
      icons={reasonIcons}
      className="h-6 w-6 stroke-[1.7]"
    />
  );
}

export function GrowthIcon() {
  return (
    <FiTrendingUp
      aria-hidden="true"
      focusable="false"
      className="h-28 w-32 text-[#1F4E8C] md:h-36 md:w-40"
    />
  );
}
