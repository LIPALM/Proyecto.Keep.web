import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LogoTituloInterface } from '../../interfaces/logo-titulo.interface';
import { AuthService } from 'src/app/core/services/auth.service';
import { LogOutInterface } from '../../interfaces/logout.interface';
import { MenuOptionsInterface } from '../../interfaces/menu-options.interface';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'navbar-google-keep',
  imports: [
    RouterLink,
    // RouterLinkActive
  ],
  templateUrl: './navbar-google-keep.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarGoogleKeepComponent {
  authService = inject(AuthService);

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
      titulo: 'Cerrar Sesión'
    }
  ];

  menuOptions : MenuOptionsInterface[] = [
    {
      id: 1,
      name: 'Notas',
      icon: '/assets/icons/notes-icons.svg',
      route: '/notes'
    },
    {
      id: 2,
      name: 'Recordatorios',
      icon: '/assets/icons/reminders-icons.svg',
      route: '/reminders'
    },
    {
      id: 3,
      name: 'Papelera',
      icon: '/assets/icons/bin-icons.svg',
      route: '/trash'
    },
  ]

  selectMenuOPtion( option: MenuOptionsInterface ) {
    this.selectMenuOptionId.set( option.id );
    console.log('menu id:', this.selectMenuOptionId() );
  }
}
