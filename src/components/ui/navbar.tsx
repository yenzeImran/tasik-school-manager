import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, ChevronDown, X } from "lucide-react";

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-teal-600">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Left section: Welcome message */}
        <div className="hidden md:block">
          <h1 className="text-lg font-semibold text-foreground">
            RTSARS
          </h1>
        </div>
        <div className="md:hidden">
          <h1 className="text-base font-medium">Akkhor SMS</h1>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {/* Search toggle */}
          <div className="relative">
            {!searchOpen ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </Button>
            ) : (
              <div className="absolute right-0 top-0 flex w-[calc(100vw-2rem)] items-center gap-2 bg-background sm:static sm:w-auto">
                <Input
                  ref={inputRef}
                  type="search"
                  placeholder="Search Here..."
                  className="w-full sm:w-[200px] md:w-[250px] lg:w-[300px]"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Language selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 px-2">
                <span>English</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>বাংলা</DropdownMenuItem>
              <DropdownMenuItem>हिन्दी</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User profile */}
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://github.com/shadcn.png" alt="Kazi Fahim" />
              <AvatarFallback>KF</AvatarFallback>
            </Avatar>
            <div className="hidden flex-col text-sm lg:flex">
              <span className="font-medium">Kazi Fahim</span>
              <span className="text-xs text-muted-foreground">Admin</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;