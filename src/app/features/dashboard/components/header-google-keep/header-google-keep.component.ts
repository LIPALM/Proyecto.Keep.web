import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SearchInterface } from '../../interfaces/search.interface';
import { ThemeService } from 'src/app/core/services/theme.service';
import { LucideAngularModule, Search, Moon, Sun } from 'lucide-angular';
import { AuthService } from 'src/app/core/services/auth.service';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'header-google-keep',
  imports: [
    LucideAngularModule,
    SlicePipe,
  ],
  templateUrl: './header-google-keep.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderGoogleKeepComponent {
  readonly Moon = Moon;
  readonly Sun = Sun;

  authService = inject(AuthService);
  themeService = inject(ThemeService);

  showDropdown = signal(false);

  SearchQuery: SearchInterface[] = [
    {
      id: 1,
      query: 'Busca lo que quieras',
      iconType: 'lucide',
      icons: Search,
    }
  ];

  openProfile (vale: boolean) {
    this.showDropdown.set(vale);
  }
  // closeProfile () {
  //   this.showDropdown.set(false);
  // }
}
