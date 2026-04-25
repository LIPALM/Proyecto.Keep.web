import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LogoTituloInterface } from '../../interfaces/logo-titulo.interface';
import { AuthService } from 'src/app/core/services/auth.service';
import { LogOutInterface } from '../../interfaces/logout.interface';
import { MenuOptionsInterface } from '../../interfaces/menu-options.interface';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { ThemeService } from 'src/app/core/services/theme.service';
import { LucideAngularModule, Trash2, Bell, Lightbulb, LogOut, LucideIconData } from 'lucide-angular';

@Component({
  selector: 'navbar-google-keep',
  imports: [
    RouterLink,
    NgClass,
    LucideAngularModule
],
  templateUrl: './navbar-google-keep.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarGoogleKeepComponent {
  readonly Trash2 = Trash2;

  authService = inject(AuthService);
  themeService = inject(ThemeService);

  selectMenuOptionId = signal<number>(0);

  LogoTitulo: LogoTituloInterface[] = [
    {
      id: 1,
      logo: 'https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png',
      titulo: 'Google Keep'
    }
  ];

  LogOut: LogOutInterface[] = [
    {
      id: 1,
      logo: '/assets/icons/logout-icons.svg',
      titulo: 'Cerrar Sesión',
      iconType: 'lucide',
      icon: LogOut
    }
  ];

  menuOptions : MenuOptionsInterface[] = [
    {
      id: 1,
      name: 'Notas',
      iconType: 'lucide',
      icon: Lightbulb,
      route: '/notes',
    },
    {
      id: 2,
      name: 'Recordatorios',
      iconType: 'lucide',
      icon: Bell,
      route: '/reminders',
    },
    {
      id: 3,
      name: 'Papelera',
      iconType: 'lucide',
      icon: Trash2,
      route: '/trash',
    },
  ]

  selectMenuOPtion( option: MenuOptionsInterface ) {
    this.selectMenuOptionId.set( option.id );
    console.log('menu id:', this.selectMenuOptionId() );
  }
}
