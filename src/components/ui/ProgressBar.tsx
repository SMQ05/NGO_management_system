import { cn } from '@/lib/utils';

export function ProgressBar({ value, className }: { value: number, className?: string }) {
    return (
        <div className={cn('h-2 w-full bg-secondary/20 rounded-full overflow-hidden', className)}>
            <div
                className="h-full bg-secondary transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
            />
        </div>
    );
}
