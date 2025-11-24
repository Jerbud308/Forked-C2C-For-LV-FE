import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AlertBoxProps {
  severity: 'urgent' | 'info' | 'pending' | 'success';
  icon: string;
  title: string;
  items: string[];
}

export const AlertBox = ({ severity, icon, title, items }: AlertBoxProps) => {
  const getBorderColor = () => {
    if (severity === 'urgent') return 'border-l-4 border-l-[#dc2626]';
    if (severity === 'info') return 'border-l-4 border-l-[#3b82f6]';
    if (severity === 'pending') return 'border-l-4 border-l-[#f59e0b]';
    return 'border-l-4 border-l-[#16a34a]';
  };

  const getBgColor = () => {
    if (severity === 'urgent') return 'bg-[#fef2f2]';
    if (severity === 'info') return 'bg-[#eff6ff]';
    if (severity === 'pending') return 'bg-[#fffbeb]';
    return 'bg-[#f0fdf4]';
  };

  const getTitleColor = () => {
    if (severity === 'urgent') return 'text-[#dc2626]';
    if (severity === 'info') return 'text-[#3b82f6]';
    if (severity === 'pending') return 'text-[#f59e0b]';
    return 'text-[#16a34a]';
  };

  return (
    <Card className={`${getBorderColor()} ${getBgColor()} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <span className="text-xl">{icon}</span>
          <span className={`font-bold ${getTitleColor()}`}>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="text-sm text-[#1f2937] flex items-start">
              <span className="mr-2 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
