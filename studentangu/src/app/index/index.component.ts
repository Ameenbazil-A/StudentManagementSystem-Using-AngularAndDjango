import { AfterViewInit, Component } from '@angular/core';
import * as imagesLoaded from 'imagesloaded';
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Dynamically load main.js
    const script = document.createElement('script');
    script.src = 'assets/js/main.js';
    script.defer = true;
    document.body.appendChild(script);

    // Wait until images are loaded
    const container = document.querySelector('.your-selector') as HTMLElement;

    if (container) {
      imagesLoaded(container, () => {
        console.log('All images loaded!');
      });
    }
  }
}
