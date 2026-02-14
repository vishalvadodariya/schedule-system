import prisma from '../../config/database';
import { CreateBookingRequest, BookingResponse } from './booking.types';
import { AppError } from '../../core/errors/AppError';
import { errorCodes } from '../../core/errors/errorCodes';
import { ERROR_MESSAGES } from '../../shared/constants';

export const createBooking = async (data: CreateBookingRequest): Promise<BookingResponse> => {
  // Validate that the booking is in the future
  const now = new Date();
  const bookingDateTime = new Date(`${data.date}T${data.startTime}:00`);

  if (bookingDateTime <= now) {
    throw new AppError(
      ERROR_MESSAGES.BOOKING.FUTURE_ONLY,
      400,
      errorCodes.VALIDATION_ERROR
    );
  }

  const link = await prisma.bookingLink.findUnique({
    where: { id: data.linkId },
    include: {
      bookings: {
        where: {
          date: new Date(data.date),
          startTime: data.startTime,
          endTime: data.endTime,
        },
      },
    },
  });

  if (!link) {
    throw new AppError(ERROR_MESSAGES.BOOKING.LINK_NOT_FOUND, 404, errorCodes.LINK_NOT_FOUND);
  }

  if (link.bookings.length > 0) {
    throw new AppError(ERROR_MESSAGES.BOOKING.SLOT_UNAVAILABLE, 409, errorCodes.SLOT_UNAVAILABLE);
  }

  const booking = await prisma.booking.create({
    data: {
      linkId: data.linkId,
      date: new Date(data.date),
      startTime: data.startTime,
      endTime: data.endTime,
      name: data.name,
      email: data.email,
    },
  });

  return {
    id: booking.id,
    linkId: booking.linkId,
    date: booking.date.toISOString().split('T')[0],
    startTime: booking.startTime,
    endTime: booking.endTime,
    name: booking.name,
    email: booking.email,
    createdAt: booking.createdAt,
  };
};

export const getUserBookings = async (userId: string): Promise<BookingResponse[]> => {
  const bookings = await prisma.booking.findMany({
    where: {
      link: {
        userId,
      },
    },
    orderBy: {
      date: 'asc',
    },
  });

  return bookings.map((b) => ({
    id: b.id,
    linkId: b.linkId,
    date: b.date.toISOString().split('T')[0],
    startTime: b.startTime,
    endTime: b.endTime,
    name: b.name,
    email: b.email,
    createdAt: b.createdAt,
  }));
};
