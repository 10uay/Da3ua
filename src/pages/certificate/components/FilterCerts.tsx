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
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

type FilterCertsProps = {
  onSearch: (filters: Filter) => void;
  loading: boolean;
};

export default function FilterCerts({ onSearch, loading }: FilterCertsProps) {
  const { t } = useTranslation()
  const [filters, setFilters] = useState<Filter>({
    name: "",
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
      {/* Name OF Certtificate */}
      <div className="flex flex-col space-y-1.5">
        <Input
          className="placeholder:text-gray-600 hover:cursor-pointer"
          placeholder={t("common.certificate_name")}
          type="text"
          autoComplete="off"
          value={filters.name}
          onChange={(e) => setFilters((prev) => ({
            ...prev,
            name: e.target.value,
          }))}
        />
      </div>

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
          <SelectValue placeholder={t("cert.accessibility")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("cert.accessibility")}</SelectLabel>
            <SelectItem value="private">{t("cert.my_certificates")}</SelectItem>
            <SelectItem value="public">{t("cert.public_certificates")}</SelectItem>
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
          <SelectValue placeholder={t("cert.classification")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("cert.classification")}</SelectLabel>
            {classificationItems.map((item) => (
              <SelectItem value={item} key={item}>
                {t(`cert.${item}`)}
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
          <SelectValue placeholder={t("cert.language")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{t("cert.language")}</SelectLabel>
            <SelectItem value="EN">{t("cert.english")}</SelectItem>
            <SelectItem value="AR">{t("cert.arabic")}</SelectItem>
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
            {t("common.please_wait")}...
          </>
        ) : (
          t("common.search")
        )}
      </Button>
    </div>
  );
}
