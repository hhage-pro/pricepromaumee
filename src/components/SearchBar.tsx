import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SearchBar() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-background/80 backdrop-blur-xl border border-border/60 rounded-full p-1.5 flex items-center gap-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]">
        <SelectField
          defaultLabel="Any make"
          options={["Any make", "Ford", "Chevrolet", "Toyota", "Honda", "Jeep", "Ram", "Nissan", "Hyundai", "Kia"]}
        />
        <Divider />
        <SelectField
          defaultLabel="Any body"
          options={["Any body", "SUV", "Truck", "Sedan", "Coupe", "Hybrid", "EV"]}
        />
        <Divider />
        <SelectField
          defaultLabel="Any price"
          options={["Any price", "Under $15k", "$15k–$25k", "$25k–$40k", "$40k+"]}
        />
        <Button
          variant="default"
          className="h-11 px-6 rounded-full ml-1 gap-1.5"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="hidden sm:block w-px h-6 bg-border/60 shrink-0" />;
}

function SelectField({ defaultLabel, options }: { defaultLabel: string; options: string[] }) {
  return (
    <div className="relative flex-1 min-w-0">
      <select
        defaultValue={defaultLabel}
        className="w-full h-11 pl-4 pr-9 rounded-full bg-transparent text-foreground text-sm font-medium border-0 outline-none appearance-none cursor-pointer hover:bg-foreground/5 transition-colors truncate"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
    </div>
  );
}
