import {
  test,
  expect,
} from '../../src/fixtures/restfulBooker.fixture';

import {
  BookingData,
  CreateBookingResponse,
} from '../../src/api/RestfulBookerApi';

test.describe('Restful Booker - D2 Booking CRUD', () => {

  test(
    '@api @regression D2_TC01 - Create Read Update Patch and Delete Booking',
    async ({ bookerApi, authToken }) => {

      console.log('Starting D2 Booking CRUD Test');

      // Unique booking data
      const uniqueId = Date.now().toString();

      const bookingData: BookingData = {
        firstname: `Suraj${uniqueId}`,
        lastname: 'Maurya',
        totalprice: 250,
        depositpaid: true,

        bookingdates: {
          checkin: '2026-12-10',
          checkout: '2026-12-15',
        },

        additionalneeds: 'Breakfast',
      };

      let bookingId: number | undefined;
      let deleted = false;

      try {
        // STEP 1: CREATE BOOKING
        const createResponse =
          await bookerApi.createBooking(bookingData);

        expect(createResponse.status()).toBe(200);

        const createBody =
          await createResponse.json() as CreateBookingResponse;

        expect(createBody.bookingid).toBeGreaterThan(0);

        bookingId = createBody.bookingid;

        expect(createBody.booking.firstname).toBe(
          bookingData.firstname
        );

        console.log('Booking created successfully');
        console.log('Booking ID:', bookingId);

        // STEP 2: READ BOOKING
        const getResponse =
          await bookerApi.getBooking(bookingId);

        expect(getResponse.status()).toBe(200);

        const getBody =
          await getResponse.json() as BookingData;

        expect(getBody.firstname).toBe(
          bookingData.firstname
        );

        expect(getBody.lastname).toBe(
          bookingData.lastname
        );

        console.log('Booking retrieved successfully');

        // STEP 3: FULL UPDATE (PUT)
        const updatedBooking: BookingData = {
          firstname: 'UpdatedSuraj',
          lastname: 'Maurya',
          totalprice: 350,
          depositpaid: false,

          bookingdates: {
            checkin: '2026-12-12',
            checkout: '2026-12-18',
          },

          additionalneeds: 'Lunch',
        };

        const putResponse =
          await bookerApi.updateBooking(
            bookingId,
            updatedBooking,
            authToken
          );

        expect(putResponse.status()).toBe(200);

        const putBody =
          await putResponse.json() as BookingData;

        expect(putBody.firstname).toBe('UpdatedSuraj');

        expect(putBody.totalprice).toBe(350);

        expect(putBody.depositpaid).toBe(false);

        console.log('Booking fully updated using PUT');

        // STEP 4: PARTIAL UPDATE (PATCH)
        const patchResponse =
          await bookerApi.partialUpdateBooking(
            bookingId,
            {
              firstname: 'PatchedSuraj',
              additionalneeds: 'Dinner',
            },
            authToken
          );

        expect(patchResponse.status()).toBe(200);

        const patchBody =
          await patchResponse.json() as BookingData;

        expect(patchBody.firstname).toBe('PatchedSuraj');

        expect(patchBody.additionalneeds).toBe('Dinner');

        // Unchanged fields should remain unchanged
        expect(patchBody.lastname).toBe('Maurya');

        expect(patchBody.totalprice).toBe(350);

        console.log('Booking partially updated using PATCH');

        // STEP 5: VERIFY FINAL BOOKING DATA
        const finalGetResponse =
          await bookerApi.getBooking(bookingId);

        expect(finalGetResponse.status()).toBe(200);

        const finalBooking =
          await finalGetResponse.json() as BookingData;

        expect(finalBooking.firstname).toBe('PatchedSuraj');

        expect(finalBooking.totalprice).toBe(350);

        expect(finalBooking.additionalneeds).toBe('Dinner');

        console.log('Updated booking data verified');

        // STEP 6: DELETE BOOKING
        const deleteResponse =
          await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

        expect(deleteResponse.status()).toBe(201);

        deleted = true;

        console.log('Booking deleted successfully');

        // STEP 7: VERIFY DELETION
        const deletedBookingResponse =
          await bookerApi.getBooking(bookingId);

        expect(deletedBookingResponse.status()).toBe(404);

        console.log('Deleted booking returned HTTP 404');

        console.log(
          'D2_TC01 PASSED: Booking CRUD operations successful'
        );

      } finally {
        // Cleanup if test fails after booking creation
        if (bookingId !== undefined && !deleted) {
          console.log('Attempting test booking cleanup');

          const cleanupResponse =
            await bookerApi.deleteBooking(
              bookingId,
              authToken
            );

          console.log(
            'Cleanup HTTP Status:',
            cleanupResponse.status()
          );
        }
      }
    }
  );

});