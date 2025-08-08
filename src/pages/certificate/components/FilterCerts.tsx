import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import type { Filter } from "../types/filter.type";
import type {
  Accessibility,
  Classification,
  Language,
} from "../types/certificate.type";

type FilterCertsProps = {
  onSearch: (filters: Filter) => void;
  loading: boolean;
};

export default function FilterCerts({ onSearch, loading }: FilterCertsProps) {
  const [filters, setFilters] = useState<Filter>({
    classification: "congratulations",
    accessibility: "public",
    language: "AR",
  });

  const classificationItems: Classification[] = [
    "trainee",
    "appreciation",
    "congratulations",
    "event",
    "advertise",
    "other",
  ];

  return (
    <div className="select-none mb-5 flex gap-3 lg:flex-row flex-col justify-center items-center
                    relative container mx-auto w-fit bg-secondary-background shadow-lg rounded-lg lg:py-2 px-2 py-4">
      {/* ACCESSIBILITY */}
      <Select
        value={filters.accessibility}
        onValueChange={(value) =>
          setFilters((prev) => ({
            ...prev,
            accessibility: value as Accessibility,
          }))
        }
      >
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Accessibility" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Accessibility</SelectLabel>
            <SelectItem value="private">My own certificates</SelectItem>
            <SelectItem value="public">Public certificates</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* CLASSIFICATION */}
      <Select
        value={filters.classification}
        onValueChange={(value) =>
          setFilters((prev) => ({
            ...prev,
            classification: value as Classification,
          }))
        }
      >
        <SelectTrigger className="w-[170px]">
          <SelectValue placeholder="Classification" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Classification</SelectLabel>
            {classificationItems.map((item) => (
              <SelectItem value={item} key={item}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* LANGUAGE */}
      <Select
        value={filters.language}
        onValueChange={(value) =>
          setFilters((prev) => ({
            ...prev,
            language: value as Language,
          }))
        }
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Language</SelectLabel>
            <SelectItem value="EN">english</SelectItem>
            <SelectItem value="AR">arabic</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* SEARCH BTN */}
      <Button
        className="shadow-md w-[150px] hover:cursor-pointer dark:bg-main-color bg-secondary-color"
        onClick={() => onSearch(filters)}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            Please wait...
          </>
        ) : (
          "Search"
        )}
      </Button>
    </div>
  );
}
