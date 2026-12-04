export interface Vehicle {
  id: string;
  name: string;
  maxPayloadKg: number;
}

export interface Parcel {
    id: string;
    recipient: string;
    weightKg: number;
    vehicleId: string | null;
}

export const MOCK_VEHICLES: Vehicle[] = [ 
    { 
        id: 'v1', 
        name: 'Cargo-Bike', 
        maxPayloadKg: 150 
    },
    {
        id: 'v2',
        name: 'e-Van',
        maxPayloadKg: 500
    }
];

export const MOCK_PARCELS: Parcel[] = [
    { 
        id: 'p1', 
        recipient: 'Boulangerie Tintin', 
        weightKg: 40, 
        vehicleId: null 
    },
    { 
        id: 'p2',
        recipient: 'Librairie Akira',
        weightKg: 20,
        vehicleId: null 
    },
    { 
        id: 'p3',
        recipient: 'Client <img src=x onerror=alert("XSS")>',
        weightKg: 20,
        vehicleId: null 
    },
    { 
        id: 'p4',
        recipient: 'Pizza Mario',
        weightKg: -10,
        vehicleId: null 
    },
];

