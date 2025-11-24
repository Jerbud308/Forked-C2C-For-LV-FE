import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface ProjectSectionProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}

export const ProjectSection = ({ title, icon: Icon, children, className = '' }: ProjectSectionProps) => {
  return (
    <section className={`mb-8 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-[#FF6B1A] p-2 rounded-lg">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-[#0A2240]">{title}</h2>
      </div>
      <Card className="p-6 bg-white shadow-md">
        {children}
      </Card>
    </section>
  );
};
