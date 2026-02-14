export interface CreateBookingRequest {
  linkId: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
}

export interface BookingResponse {
  id: string;
  linkId: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
  createdAt: Date;
}
