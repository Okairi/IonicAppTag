import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { IonApp, IonMenu, IonHeader, IonToolbar, IonContent, IonTitle, IonButtons, IonMenuButton, IonList, IonItem, IonLabel,   IonMenuToggle } from '@ionic/angular';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonMenu, IonHeader, IonToolbar, IonContent, IonTitle, IonButtons, IonMenuButton, RouterOutlet, IonList, IonItem, IonLabel, RouterModule,    IonMenuToggle],

})
export class AppComponent {
  constructor() {}
  /*  */
}
