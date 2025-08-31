'use client';

import { Card as Card1, CardContent as CardContent1, CardHeader as CardHeader1, CardTitle as CardTitle1 } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, DollarSign, TrendingUp, Receipt } from "lucide-react";

export function EarningReportsCard() {
  const chartData = [
    { day: 'Mo', value: 60 },
    { day: 'Tu', value: 45 },
    { day: 'We', value: 80 },
    { day: 'Th', value: 35 },
    { day: 'Fr', value: 55 },
    { day: 'Sa', value: 70 },
    { day: 'Su', value: 95 }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <Card1 className="w-full max-w-none">
      <CardHeader1 className="flex flex-row items-start justify-between space-y-0 pb-2 px-6 pt-6">
        <div className="space-y-1">
          <CardTitle1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Earning Reports
          </CardTitle1>
          <p className="text-sm text-gray-500 mt-1 font-normal">Last 28 days</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 px-3 py-2 text-xs">
          <Download className="h-3 w-3 mr-1" />
          Export
        </Button>
      </CardHeader1>
      
      <CardContent1 className="pt-0 px-6 pb-6">
        <div className="flex items-start justify-between gap-8">
          {/* Left side - Chart and amount */}
          <div className="flex-1 max-w-md">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-bold text-gray-900 leading-none">$1,468</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                +4.2%
              </span>
            </div>
            
            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-32 min-h-32">
              {chartData.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div 
                    className="w-8 bg-gray-600 rounded-sm transition-all duration-300 hover:bg-gray-500 cursor-pointer"
                    style={{ 
                      height: `${(item.value / maxValue) * 100}px`,
                      minHeight: '20px'
                    }}
                  ></div>
                  <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right side - Earnings breakdown */}
          <div className="flex-1 max-w-sm space-y-0">
            <div className="flex items-center justify-between py-3 border-b border-gray-200 min-h-16">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <DollarSign className="h-3 w-3 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Earnings</span>
              </div>
              <span className="text-sm font-semibold text-gray-900 tabular-nums">$545.69</span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200 min-h-16">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="h-3 w-3 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Profit</span>
              </div>
              <span className="text-sm font-semibold text-gray-900 tabular-nums">$256.34</span>
            </div>
            
            <div className="flex items-center justify-between py-3 min-h-16">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <Receipt className="h-3 w-3 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Expense</span>
              </div>
              <span className="text-sm font-semibold text-gray-900 tabular-nums">$74.19</span>
            </div>
          </div>
        </div>
      </CardContent1>
    </Card1>
  );
}