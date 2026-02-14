export interface BookingSlot {
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface AvailableSlot {
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface LinkData {
  id: string;
  slug: string;
  availabilities: Array<{
    id: string;
    date: string;
    startTime: string;
    endTime: string;
  }>;
}

export interface BookingLink {
  id: string;
  userId: string;
  slug: string;
  url: string;
  createdAt: string;
  availabilities: Array<{
    id: string;
    date: string;
    startTime: string;
    endTime: string;
  }>;
}

export interface CreateBookingData {
  linkId: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
}
