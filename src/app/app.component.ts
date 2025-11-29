import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveFormsModule} from '@angular/forms';
import {UserRegistrationComponent} from './user-registration/user-registration.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    ReactiveFormsModule, UserRegistrationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'appcipherclient';
}
