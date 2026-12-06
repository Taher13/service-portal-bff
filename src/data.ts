export interface Vehicle {
  vin: string;
  model: string;
  modelYear: number;
  dealerId: string;
}

export interface Appointment {
  id: string;
  vin: string;
  dealerId: string;
  slot: string;
  reason: string;
}

export const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;

export class PortalData {
  vehicles = new Map<string, Vehicle>([
    ['ZZZEV1A27RA000101', { vin: 'ZZZEV1A27RA000101', model: 'Sedan LR', modelYear: 2024, dealerId: 'D-100' }],
    ['ZZZEV1A29RA000102', { vin: 'ZZZEV1A29RA000102', model: 'Sedan LR', modelYear: 2024, dealerId: 'D-100' }],
    ['ZZZEV1A20RA000103', { vin: 'ZZZEV1A20RA000103', model: 'SUV AWD', modelYear: 2025, dealerId: 'D-200' }],
  ]);
  appointments: Appointment[] = [
    { id: 'APT-0001', vin: 'ZZZEV1A27RA000101', dealerId: 'D-100', slot: '2026-12-08T09:00:00Z', reason: '12-month inspection' },
  ];

  book(input: Omit<Appointment, 'id'>): Appointment {
    const appointment = { id: `APT-${String(this.appointments.length + 1).padStart(4, '0')}`, ...input };
    this.appointments.push(appointment);
    return appointment;
  }

  forDealer(dealerId: string): Appointment[] {
    return this.appointments.filter((a) => a.dealerId === dealerId).sort((a, b) => a.slot.localeCompare(b.slot));
  }
}
