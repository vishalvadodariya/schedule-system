
import type { BookingSlot } from '../types';

interface SlotChipsProps {
  slots: BookingSlot[];
  selectedSlot: BookingSlot | null;
  onSelect: (slot: BookingSlot) => void;
}

export const SlotChips = ({ slots, selectedSlot, onSelect }: SlotChipsProps) => {
  const availableSlots = slots.filter((slot) => slot.available);

  if (availableSlots.length === 0) {
    return <p className="no-slots">No available slots for this date.</p>;
  }

  return (
    <div className="slot-chips">
      {availableSlots.map((slot) => (
        <button
          key={`${slot.startTime}-${slot.endTime}`}
          className={`chip ${selectedSlot?.startTime === slot.startTime ? 'selected' : ''}`}
          onClick={() => onSelect(slot)}
        >
          {slot.startTime} - {slot.endTime}
        </button>
      ))}
    </div>
  );
};
