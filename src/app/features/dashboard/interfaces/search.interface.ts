import { LucideIconData } from "lucide-angular";

export interface SearchInterface {
  id: number;
  query: string;
  iconType: string;
  icons: string | LucideIconData;
}
