import { Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";
import { Link, useLocation } from "wouter";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [_, navigate] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/discover?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary cursor-pointer" data-testid="text-logo">
                EventHub
              </h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/discover">
                <Button variant="ghost" data-testid="link-events">Events</Button>
              </Link>
              <Link href="/create">
                <Button variant="ghost" data-testid="link-create">Create Event</Button>
              </Link>
            </nav>
          </div>

          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search events, venues, or organizers..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-menu">
              <Menu className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-user">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="default" className="hidden md:inline-flex" data-testid="button-signin">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
