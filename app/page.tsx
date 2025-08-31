'use client';

import Image from "next/image";

import { Input } from "@/components/ui/input"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button" 
import { Search ,TrendingDown ,TrendingUp, Download, DollarSign, } from "lucide-react"
import SalesOverviewCard from "@/components/SalesOverviewCard";
import SalesCard from "@/components/SalesCard";
import { EarningReportsCard } from "@/components/EarningReportsCard";


export default function Home() {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    console.log('Searching for:', query);
    // Add your search logic here
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h2 className="text-lg font-semibold">Shadcn Ui kit</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  Dashboards
                </SidebarMenuButton>
                <SidebarMenuButton>
                    Default
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                 ECommerce
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
             <SidebarMenuButton>
              Sales
                </SidebarMenuButton>
                  <SidebarMenuButton>
               CRM
                </SidebarMenuButton>
                  <SidebarMenuButton>
                Website Analytics
                </SidebarMenuButton>
                  <SidebarMenuButton>
              Project Management
                </SidebarMenuButton>
                  <SidebarMenuButton>
                File Manager
                </SidebarMenuButton>
                  <SidebarMenuButton>
               Crypto
                </SidebarMenuButton>
                    <SidebarMenuButton>
             Academy/School
                </SidebarMenuButton>
                
                    <SidebarMenuButton>
              Hospital/Management
                </SidebarMenuButton>
                
                    <SidebarMenuButton>
            Hotel Dashboard
                </SidebarMenuButton>
                    <SidebarMenuButton>
              Finance
                </SidebarMenuButton>
                    <SidebarMenuButton>
               Crypto
                </SidebarMenuButton>
                
                
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <p className="text-sm text-muted-foreground">Footer</p>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        

        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
           
          </div>
          
          {/* Shadcn Search Component */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                name="search"
                placeholder="Search..."
                className="pl-8 pr-16"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <kbd className="inline-flex items-center px-2 py-1 text-xs font-medium text-muted-foreground bg-muted border border-border rounded shadow-sm">
                  ⌘K
                </kbd>
              </div>
            </div>
          </form>
          
          {/* Right side of header */}
          <div className="flex items-center gap-2">
            {/* Add user menu, notifications, etc. here */}
          </div>
        </header>

        

        <div className="font-sans min-h-screen p-8">
          <main className="flex flex-row gap-[32px]">
            
            <Card className="w-[540px]">
              <CardHeader>
                <CardTitle className="">Website Analytics</CardTitle>
                <CardDescription>Total 28.5% Conversion Rate</CardDescription>
              </CardHeader>
          <CardContent>
  <div className="grid grid-cols-2 gap-2">
   <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="432" readOnly />
        <span className="text-sm">Direct</span>
    </div>
 <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="216" readOnly />
        <span className="text-sm">Organic</span>
    </div>

     <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="29%" readOnly />
        <span className="text-sm">Sessions</span>
    </div>
     <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="2.3K" readOnly />
        <span className="text-sm">Page Views  </span>
    </div>
  <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="1.6K" readOnly />
        <span className="text-sm">Leads </span>
    </div>
     <div className="flex items-center gap-2">
    
      <Input className="h-8 px-3 text-sm w-15" value="8%" readOnly />
        <span className="text-sm">Conversions</span>
    </div>
  </div>
</CardContent>



             
            </Card>
                  <SalesCard />
                  <SalesOverviewCard />
                
          </main>
<div className="w-[1076px] mt-8 h-24"> 
  <EarningReportsCard />
</div>
        </div>
      </SidebarInset>

    </SidebarProvider>
  );
}