export interface CreateAvailabilityRequest {
  date: string; // ISO date string
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
}

export interface AvailabilityResponse {
  id: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  createdAt: Date;
  message?: string;
}

export interface AvailabilityWithSlots extends AvailabilityResponse {
  slots: TimeSlot[];
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  available: boolean;
}
