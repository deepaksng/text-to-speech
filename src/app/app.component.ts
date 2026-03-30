import { Component, NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoAvtarComponent } from './video-avtar/video-avtar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, VideoAvtarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  

}
