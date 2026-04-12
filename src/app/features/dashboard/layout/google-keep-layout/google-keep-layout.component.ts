import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { NavbarGoogleKeepComponent } from "../../components/navbar-google-keep/navbar-google-keep.component";
import { HeaderGoogleKeepComponent } from "../../components/header-google-keep/header-google-keep.component";

@Component({
  selector: 'app-google-keep-layout',
  imports: [RouterOutlet, NavbarGoogleKeepComponent, HeaderGoogleKeepComponent],
  templateUrl: './google-keep-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoogleKeepLayoutComponent { }
