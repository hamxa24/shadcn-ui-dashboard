'use client';

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeaderSearchProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export default function HeaderSearch({ 
  onSearch, 
  placeholder = "Search...", 
  className = "" 
}: HeaderSearchProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    if (onSearch && query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-md ${className}`}>
      <div className="relative">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          name="search"
          placeholder={placeholder}
          className="pl-8 pr-16"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <kbd className="inline-flex items-center px-2 py-1 text-xs font-medium text-muted-foreground bg-muted border border-border rounded shadow-sm">
            ⌘K
          </kbd>
        </div>
      </div>
    </form>
  );
}