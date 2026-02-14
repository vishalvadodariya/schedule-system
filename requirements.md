You’re building a lightweight scheduling system where users can share their availability and allow others to book time with them — similar to Calendly, but much simpler. The goal is to cover authentication, availability logic, and conflict-free time-based booking

Core Requirements
1. User Availability
User can define one or more availability slots:

They will have a calendar or date picker, where they can select date.

After date is selected, we will allow user to select start and end time for that date.

.Once date, start time and end time is selected, there will be a save option. The data should be saved into the system.

On save, we will show the list of dates + their start and end time. There wont be any API for this, we would like you to show the data from the save API response, managing it offline.

In case user refreshes the page, the list will be gone, even though the data will be saved into the system.

There will be an option on this page, to ‘Generate link’. This should generate a dynamic link within system, where clients can come in to book.

2. Public Booking Link
Public visitor will be able to open the ‘generated booking link’.

Any invalid link should not work. I.e. someone tries to open a booking link that has yet to be generated, it should give 404 page error.

Following sections will be present on the link

View future available dates (With calendar)

When a date is selected, visitor will see the time slots which begins from start time for that date, up to end time. This should be based upon what was defined in the previous step.

This should be list of bubbles or chips. 

Once visitor selects a time, there will be option to ‘book’.

This book button will create a booking for the ‘booking link’ with selected date and time.

Next time when someone opens the same booking link, the already booked slots should not show up.

I.e. if someone has booked for 10:30 AM to 11:00 AM slot, it should not show up for same booking link.

For other booking links, the slot should be available.

Constraints:
Follow best practices for code structure, validation, and UI/UX.

Implement both client-side and server-side validation.

Proper error handling and user feedback should be provided

Performance and scaling should be considered when setting up the structure.

Instructions:

There is no time limit to finish the practical. 

You need to submit practicals on the same day through the Github link.

You can use any Database. But if you use MYSQL and GraphQL which is Pluspoint.

It’s not mandatory to finish the whole practical, your practical will be reviewed based on how much you have completed and time you have taken to finish it. 

For any concerns during your practical you can call us. 
