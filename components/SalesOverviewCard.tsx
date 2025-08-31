import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

export default function SalesOverviewCard() {
  return (
    <Card className="w-[500px] bg-white border border-gray-200">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-600">Sales Overview</h3>
          <TrendingUp className="h-4 w-4 text-green-500" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-3xl font-bold text-gray-900 mb-6">$42.5K</div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded">62.2%</span>
              <span className="text-sm text-gray-600">Orders</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium bg-gray-100 text-gray-700 px-2 py-1 rounded">25.5%</span>
              <span className="text-sm text-gray-600">Visits</span>
            </div>
          </div>
          
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div className="flex h-full">
              <div 
                className="bg-orange-500 h-full" 
                style={{ width: '62.2%' }}
              ></div>
              <div 
                className="bg-green-500 h-full" 
                style={{ width: '25.5%' }}
              ></div>
              <div 
                className="bg-gray-100 h-full flex-1"
              ></div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}