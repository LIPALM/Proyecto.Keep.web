import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SearchInterface } from '../../interfaces/search.interface';

@Component({
  selector: 'header-google-keep',
  imports: [],
  templateUrl: './header-google-keep.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderGoogleKeepComponent {
  SearchQuery: SearchInterface[] = [
    {
      id: 1,
      query: 'Busca lo que quieras',
      icons: '/assets/icons/search-icnos.svg'
    }
  ];


}
