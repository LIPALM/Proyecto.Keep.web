import { LucideIconData } from 'lucide-angular';

export interface MenuOptionsInterface {
  id: number;
  name: string;
  route: string;
  iconType: string;
  icon: string | LucideIconData;
}
