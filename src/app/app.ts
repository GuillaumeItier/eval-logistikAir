import { Component, signal, Service, inject } from '@angular/core';
import { FleetDispatchService } from './services/fleet-dispatch.service';
import { Vehicle, Parcel } from './models/logistics.model';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
    dispatchService = inject(FleetDispatchService);
    

}
