import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReactNode } from "react";

interface SBAResourceWidgetProps {
  title: string;
  icon: ReactNode;
  placeholderContent: ReactNode;
  footer: string;
  isActive?: boolean;
}

export const SBAResourceWidget = ({
  title,
  icon,
  placeholderContent,
  footer,
  isActive = false
}: SBAResourceWidgetProps) => {
  return (
    <Card className={`relative border-2 ${isActive ? 'border-blue-500' : 'border-gray-200'} hover:border-blue-400 transition-all`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isActive ? 'bg-gradient-to-br from-blue-600 to-red-600 text-white' : 'bg-gray-200 text-gray-400'
            }`}>
              {icon}
            </div>
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
          {!isActive && (
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300">
              Coming Soon
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="min-h-[200px]">
        {placeholderContent}
      </CardContent>
      <CardFooter className="pt-0">
        <p className="text-xs text-muted-foreground italic">{footer}</p>
      </CardFooter>
    </Card>
  );
};
