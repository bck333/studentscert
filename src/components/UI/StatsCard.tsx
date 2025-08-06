import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: 'blue' | 'yellow' | 'green' | 'red' | 'gray';
  onClick?: () => void;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, onClick }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    gray: 'bg-gray-50 text-gray-600 border-gray-200',
  };

  const hoverClasses = {
    blue: 'hover:bg-blue-100 hover:border-blue-300',
    yellow: 'hover:bg-yellow-100 hover:border-yellow-300',
    green: 'hover:bg-green-100 hover:border-green-300',
    red: 'hover:bg-red-100 hover:border-red-300',
    gray: 'hover:bg-gray-100 hover:border-gray-300',
  };

  return (
    <div
      className={`
        bg-white rounded-xl border-2 p-6 transition-all duration-300 shadow-sm
        ${colorClasses[color]} ${onClick ? `cursor-pointer ${hoverClasses[color]} hover:shadow-md transform hover:-translate-y-1` : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;