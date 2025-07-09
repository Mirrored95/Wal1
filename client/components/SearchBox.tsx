import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface SearchBoxProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBox({
  onSearch,
  placeholder = "What do you need?",
}: SearchBoxProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-14 pl-14 pr-20 text-lg border-2 border-primary/20 focus:border-primary rounded-full shadow-lg"
        />
        <Search className="absolute left-5 h-6 w-6 text-muted-foreground" />
        <Button
          type="submit"
          className="absolute right-2 h-10 px-6 rounded-full bg-primary hover:bg-primary/90"
        >
          Search
        </Button>
      </div>
    </form>
  );
}
