import { Checkbox } from "@/components/ui/checkbox";

interface ActionChecklistItemProps {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'admin';
  completed: boolean;
  dueDate?: string;
  onToggle: () => void;
}

export const ActionChecklistItem = ({
  text,
  priority,
  completed,
  dueDate,
  onToggle
}: ActionChecklistItemProps) => {
  const getPriorityColor = () => {
    if (priority === 'high') return 'border-l-[#dc2626]';
    if (priority === 'medium') return 'border-l-[#f59e0b]';
    return 'border-l-[#6b7280]';
  };

  return (
    <div className={`flex items-start gap-3 p-3 border-l-4 ${getPriorityColor()} bg-[#f8fafc] rounded hover:bg-[#f1f5f9] transition-colors`}>
      <Checkbox 
        checked={completed}
        onCheckedChange={onToggle}
        className="mt-1"
      />
      <div className="flex-1">
        <span className={`text-sm ${completed ? 'line-through text-[#6b7280]' : 'text-[#1f2937]'}`}>
          {text}
        </span>
        {dueDate && !completed && (
          <span className="text-xs text-[#6b7280] ml-2">
            (due {dueDate})
          </span>
        )}
      </div>
    </div>
  );
};
