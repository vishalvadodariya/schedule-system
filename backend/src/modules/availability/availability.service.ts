import prisma from '../../config/database';
import { CreateAvailabilityRequest, AvailabilityResponse } from './availability.types';
import { AppError } from '../../core/errors/AppError';
import { errorCodes } from '../../core/errors/errorCodes';
import { ERROR_MESSAGES } from '../../shared/constants';

export const createAvailability = async (
  userId: string,
  data: CreateAvailabilityRequest
): Promise<AvailabilityResponse> => {
  // Validate that the slot is in the future
  const now = new Date();
  const startDateTime = new Date(`${data.date}T${data.startTime}:00`);

  if (startDateTime <= now) {
    throw new AppError(
      ERROR_MESSAGES.AVAILABILITY.FUTURE_ONLY,
      400,
      errorCodes.VALIDATION_ERROR
    );
  }

  // Also ensure end time is after start time
  if (data.endTime <= data.startTime) {
    throw new AppError(
      ERROR_MESSAGES.AVAILABILITY.END_AFTER_START,
      400,
      errorCodes.VALIDATION_ERROR
    );
  }

  // Check for conflicts/overlapping slots
  // Conflict if: NewStart < ExistingEnd AND NewEnd > ExistingStart
  const conflictingAvailability = await prisma.availability.findFirst({
    where: {
      userId,
      date: new Date(data.date),
      AND: [
        { startTime: { lt: data.endTime } },
        { endTime: { gt: data.startTime } }
      ]
    }
  });

  if (conflictingAvailability) {
    throw new AppError(
      `Time slot overlap detected. The requested slot (${data.startTime} - ${data.endTime}) overlaps with an existing slot: ${conflictingAvailability.startTime} - ${conflictingAvailability.endTime}.`,
      400,
      errorCodes.VALIDATION_ERROR
    );
  }

  const availability = await prisma.availability.create({
    data: {
      userId,
      date: new Date(data.date),
      startTime: data.startTime,
      endTime: data.endTime,
    },
  });

  // Auto-sync: If a booking link already exists for this date, connect it automatically
  const existingLinksForDate = await prisma.bookingLink.findMany({
    where: {
      userId,
      availabilities: {
        some: {
          date: new Date(data.date)
        }
      }
    }
  });

  if (existingLinksForDate.length > 0) {
    await Promise.all(
      existingLinksForDate.map(link =>
        prisma.bookingLink.update({
          where: { id: link.id },
          data: {
            availabilities: {
              connect: { id: availability.id }
            }
          }
        })
      )
    );
  }

  return {
    id: availability.id,
    userId: availability.userId,
    date: availability.date.toISOString().split('T')[0],
    startTime: availability.startTime,
    endTime: availability.endTime,
    createdAt: availability.createdAt,
    message: `Availability for ${availability.date.toLocaleDateString('en-GB')} from ${availability.startTime} to ${availability.endTime} has been saved successfully.`,
  };
};

export const getUserAvailabilities = async (userId: string): Promise<AvailabilityResponse[]> => {
  const availabilities = await prisma.availability.findMany({
    where: { userId },
    orderBy: [
      { date: 'asc' },
      { startTime: 'asc' }
    ],
  });

  return availabilities.map((a) => ({
    id: a.id,
    userId: a.userId,
    date: a.date.toISOString().split('T')[0],
    startTime: a.startTime,
    endTime: a.endTime,
    createdAt: a.createdAt,
  }));
};

export const getAvailabilityById = async (id: string) => {
  return prisma.availability.findUnique({
    where: { id },
  });
};
