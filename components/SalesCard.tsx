import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { TrendingDown } from 'lucide-react';

export default function SalesCard() {
  return (
    <Card className="w-[500px] bg-white border border-gray-200">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-600">Average Daily Sales</h3>
          <TrendingDown className="h-4 w-4 text-red-500" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-3xl font-bold text-gray-900 mb-4">$28,450</div>
        
        {/* Chart Area */}
        <div className="relative h-20 overflow-hidden">
          <svg viewBox="0 0 400 80" className="w-full h-full">
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#f3f4f6" stopOpacity="0.2"/>
              </linearGradient>
            </defs>
            
            {/* Area fill */}
            <path
              d="M0,80 L0,45 L50,35 L100,50 L150,30 L200,40 L250,25 L300,35 L350,20 L400,15 L400,80 Z"
              fill="url(#areaGradient)"
            />
            
            {/* Line */}
            <path
              d="M0,45 L50,35 L100,50 L150,30 L200,40 L250,25 L300,35 L350,20 L400,15"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
}