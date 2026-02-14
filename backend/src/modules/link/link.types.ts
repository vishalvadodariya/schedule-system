export interface CreateLinkRequest {
  availabilityIds: string[];
}

export interface LinkResponse {
  id: string;
  userId: string;
  slug: string;
  url: string;
  createdAt: Date;
  availabilities: Array<{
    id: string;
    date: string;
    startTime: string;
    endTime: string;
  }>;
}

export interface LinkAvailabilityRequest {
  linkId: string;
  date?: string;
}

export interface AvailableSlot {
  startTime: string;
  endTime: string;
  available: boolean;
}
