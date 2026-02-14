import { randomBytes } from 'crypto';
import prisma from '../../config/database';
import { CreateLinkRequest, LinkResponse, AvailableSlot } from './link.types';
import { AppError } from '../../core/errors/AppError';
import { errorCodes } from '../../core/errors/errorCodes';
import { env } from '../../config/env';

export const createLink = async (
  userId: string,
  data: CreateLinkRequest
): Promise<LinkResponse> => {
  // 1. Get the dates of the requested availabilities
  const requestedAvailabilities = await prisma.availability.findMany({
    where: {
      id: { in: data.availabilityIds },
      userId,
    },
  });

  if (requestedAvailabilities.length === 0) {
    throw new AppError('No valid availability slots provided.', 400, errorCodes.VALIDATION_ERROR);
  }

  // 2. Identify all availabilities for the user on these dates (Consolidation)
  const uniqueDates = Array.from(new Set(requestedAvailabilities.map(a => a.date.toISOString())));

  const allAvailabilitiesInDates = await prisma.availability.findMany({
    where: {
      userId,
      date: { in: uniqueDates.map(d => new Date(d)) }
    },
    orderBy: { startTime: 'asc' }
  });

  const finalAvailabilityIds = allAvailabilitiesInDates.map(a => a.id);
  const sortedIds = [...finalAvailabilityIds].sort();

  // 3. Check if ANY of the final IDs are already in use in ANY existing link
  const existingLinksWithTheseSlots = await prisma.bookingLink.findFirst({
    where: {
      userId,
      availabilities: {
        some: {
          id: { in: finalAvailabilityIds }
        }
      }
    },
    include: { availabilities: true }
  });

  if (existingLinksWithTheseSlots) {
    // Find specifically which date is already in use for a better error message
    const usedDate = existingLinksWithTheseSlots.availabilities.find(a =>
      finalAvailabilityIds.includes(a.id)
    )?.date.toLocaleDateString('en-GB');

    throw new AppError(
      `A booking link for ${usedDate ? usedDate : 'one of these slots'} has already been created. You cannot reuse slots across different links.`,
      400,
      errorCodes.VALIDATION_ERROR
    );
  }

  // 4. If no duplicate found, create a new one
  const slug = randomBytes(8).toString('hex');
  const link = await prisma.bookingLink.create({
    data: {
      userId,
      slug,
      availabilities: {
        connect: finalAvailabilityIds.map((id) => ({ id })),
      },
    },
    include: {
      availabilities: true,
    },
  });

  return {
    id: link.id,
    userId: link.userId,
    slug: link.slug,
    url: `${env.FRONTEND_URL}/book/${link.slug}`,
    createdAt: link.createdAt,
    availabilities: link.availabilities.map((a) => ({
      id: a.id,
      date: a.date.toISOString().split('T')[0],
      startTime: a.startTime,
      endTime: a.endTime,
    })),
  };
};

export const getLinkBySlug = async (slug: string): Promise<LinkResponse | null> => {
  const link = await prisma.bookingLink.findUnique({
    where: { slug },
    include: {
      availabilities: true,
    },
  });

  if (!link) return null;

  return {
    id: link.id,
    userId: link.userId,
    slug: link.slug,
    url: `${env.FRONTEND_URL}/book/${link.slug}`,
    createdAt: link.createdAt,
    availabilities: link.availabilities.map((a) => ({
      id: a.id,
      date: a.date.toISOString().split('T')[0],
      startTime: a.startTime,
      endTime: a.endTime,
    })),
  };
};

export const getUserLinks = async (userId: string): Promise<LinkResponse[]> => {
  const links = await prisma.bookingLink.findMany({
    where: { userId },
    include: {
      availabilities: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  // For each link, we want to show ALL current availabilities for the dates it covers
  const resolvedLinks = await Promise.all(links.map(async (link) => {
    const uniqueDates = Array.from(new Set(link.availabilities.map(a => a.date.toISOString())));

    const allAvailabilitiesForTheseDates = await prisma.availability.findMany({
      where: {
        userId,
        date: { in: uniqueDates.map(d => new Date(d)) }
      },
      orderBy: [
        { date: 'asc' },
        { startTime: 'asc' }
      ]
    });

    return {
      id: link.id,
      userId: link.userId,
      slug: link.slug,
      url: `${env.FRONTEND_URL}/book/${link.slug}`,
      createdAt: link.createdAt,
      availabilities: allAvailabilitiesForTheseDates.map((a) => ({
        id: a.id,
        date: a.date.toISOString().split('T')[0],
        startTime: a.startTime,
        endTime: a.endTime,
      })),
    };
  }));

  return resolvedLinks;
};

export const getAvailableSlots = async (
  slug: string,
  date?: string
): Promise<AvailableSlot[]> => {
  const link = await prisma.bookingLink.findUnique({
    where: { slug },
    include: {
      availabilities: true,
      bookings: {
        where: date ? { date: new Date(date) } : undefined,
      },
    },
  });

  if (!link) {
    throw new AppError('Link not found', 404, errorCodes.LINK_NOT_FOUND);
  }

  // Identify unique dates this link covers
  const coveredDates = Array.from(new Set(link.availabilities.map(a => a.date.toISOString())));

  // Resolve ALL current slots for these dates for this user
  const effectiveAvailabilities = await prisma.availability.findMany({
    where: {
      userId: link.userId,
      date: { in: coveredDates.map(d => new Date(d)) },
      ...(date ? { date: new Date(date) } : {})
    },
    orderBy: { startTime: 'asc' }
  });

  const slots: AvailableSlot[] = [];

  for (const availability of effectiveAvailabilities) {
    const bookedSlots = link.bookings
      .filter((b) => b.date.toISOString().split('T')[0] === availability.date.toISOString().split('T')[0])
      .map((b) => ({ start: b.startTime, end: b.endTime }));

    // Generate 30-min slots
    const startMinutes = timeToMinutes(availability.startTime);
    const endMinutes = timeToMinutes(availability.endTime);

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    for (let i = startMinutes; i < endMinutes; i += 30) {
      const slotStart = minutesToTime(i);
      const slotEnd = minutesToTime(i + 30);

      const isBooked = bookedSlots.some(
        (b) => b.start === slotStart && b.end === slotEnd
      );

      // Check if slot is in the future
      const slotDateStr = availability.date.toISOString().split('T')[0];
      let isFuture = true;
      if (slotDateStr < todayStr) {
        isFuture = false;
      } else if (slotDateStr === todayStr) {
        const [slotHours, slotMins] = slotStart.split(':').map(Number);
        const slotDateTime = new Date(now);
        slotDateTime.setHours(slotHours, slotMins, 0, 0);
        isFuture = slotDateTime > now;
      }

      if (isFuture) {
        slots.push({
          startTime: slotStart,
          endTime: slotEnd,
          available: !isBooked,
        });
      }
    }
  }

  return slots.sort((a, b) => a.startTime.localeCompare(b.startTime));
};

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}
