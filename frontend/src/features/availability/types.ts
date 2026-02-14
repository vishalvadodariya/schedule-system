export interface Availability {
  id: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  createdAt: string;
  message?: string;
}

export interface CreateAvailabilityData {
  date: string;
  startTime: string;
  endTime: string;
}

export interface BookingLink {
  id: string;
  userId: string;
  slug: string;
  url: string;
  createdAt: string;
  availabilities: Availability[];
}
