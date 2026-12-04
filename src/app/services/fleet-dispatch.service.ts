import { Service, signal, computed } from '@angular/core';
import { MOCK_PARCELS, MOCK_VEHICLES, Vehicle, Parcel } from '../models/logistics.model';

@Service()
export class FleetDispatchService {
    vehicles = signal<Vehicle[]>(MOCK_VEHICLES);
    parcels = signal<Parcel[]>(MOCK_PARCELS);
    errorMessage = signal<string>("");

    normaliseParcels(): void {
        const currentParcels = this.parcels();
        const updatedParcels = currentParcels.map((parcel) => {
        if (parcel.weightKg <= 0 || Number.isNaN(parcel.weightKg)) {
        return { ...parcel, weightKg: 1 };
        }
        return parcel;
        });

        this.parcels.set(updatedParcels);
    }

    assignParcels(parcel: Parcel, vehicle: Vehicle): boolean {
        this.errorMessage.set("");
        const filteredParcelsList = this.parcels().filter((p)=> p.vehicleId === vehicle.id );
        const totalKg = filteredParcelsList.map((p)=> p.weightKg).reduce(((a,b)=>a+b),0); 
        if ( totalKg + parcel.weightKg > vehicle.maxPayloadKg){
            this.errorMessage.set("Assignation impossible, le poids dépasse la limite autorisé par le véhicule !");
            return false ;
        }else {
            const updatedParcels = this.parcels().map((p) => {
            if (p.id === parcel.id) {
                return { ...p, vehicleId: vehicle.id };
            }
            return p;
        });
        this.parcels.set(updatedParcels);

        return true;
        }
    }

    totalParcelNotAssigned = computed(() =>{
        const parcelsNotAssigned = this.parcels().filter((p)=> p.vehicleId === null);
        return parcelsNotAssigned.length ;
    })

    totalWeigthAssigned = computed(() => {
        const parcelsAssigned = this.parcels().filter((p)=> p.vehicleId !== null);
        return parcelsAssigned.map((p)=> p.weightKg ).reduce(((a,b) => a + b),0 );
    })
}