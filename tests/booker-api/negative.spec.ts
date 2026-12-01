import {
  test,
  expect,
} from '../../src/fixtures/restfulBooker.fixture';

import {
  BookingData,
} from '../../src/api/RestfulBookerApi';

test.describe(
  'Restful Booker - D4 Negative API Validation',
  () => {
    // Reusable booking test data
    const createTestBooking = (): BookingData => ({
      firstname: 'Suraj',
      lastname: 'Automation',
      totalprice: 250,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-10',
        checkout: '2026-12-15',
      },
      additionalneeds: 'Breakfast',
    });

    // ==========================================
    // D4_TC01: INVALID AUTHENTICATION TOKEN
    // ==========================================

    test(
      '@api @negative D4_TC01 - Reject invalid authentication token',
      async ({ bookerApi, authToken }) => {
        console.log('Starting D4_TC01');

        const booking = createTestBooking();

        const createResponse =
          await bookerApi.createBooking(booking);

        expect(createResponse.status()).toBe(200);

        const created = await createResponse.json();

        const bookingId: number = created.bookingid;

        expect(Number.isInteger(bookingId)).toBe(true);

        try {
          const response =
            await bookerApi.updateBooking(
              bookingId,
              booking,
              'invalid-auth-token-for-negative-test'
            );

          console.log(
            'Invalid token HTTP status:',
            response.status()
          );

          expect(response.status()).toBe(403);

          // Verify unauthorized update did not change booking
          const verifyResponse =
            await bookerApi.getBooking(bookingId);

          expect(verifyResponse.status()).toBe(200);

          expect(
            await verifyResponse.json()
          ).toEqual(
            expect.objectContaining({
              firstname: booking.firstname,
              lastname: booking.lastname,
            })
          );

          console.log(
            'D4_TC01 PASSED: Invalid token rejected'
          );
        } finally {
          // Delete booking with valid token
          const cleanupResponse =
            await bookerApi.deleteBooking(
              bookingId,
              authToken
            );

          expect(cleanupResponse.status()).toBe(201);
        }
      }
    );

    // ==========================================
    // D4_TC02: MISSING REQUIRED FIELD
    // ==========================================

    test(
      '@api @negative D4_TC02 - Reject missing required booking field',
      async ({ bookerApi, authToken }) => {
        test.fail(
          true,
          'Known API defect: Missing required fields may return HTTP 500 instead of 400'
        );

        console.log('Starting D4_TC02');

        // Intentionally missing lastname
        const incompleteBooking = {
          firstname: 'Suraj',
          totalprice: 250,
          depositpaid: true,
          bookingdates: {
            checkin: '2026-12-10',
            checkout: '2026-12-15',
          },
          additionalneeds: 'Breakfast',
        };

        const response =
          await bookerApi.createBookingWithPayload(
            incompleteBooking
          );

        console.log(
          'Missing field HTTP status:',
          response.status()
        );

        // Cleanup if API incorrectly creates the booking
        if (response.ok()) {
          const body = await response.json();

          if (Number.isInteger(body.bookingid)) {
            const cleanupResponse =
              await bookerApi.deleteBooking(
                body.bookingid,
                authToken
              );

            expect(cleanupResponse.status()).toBe(201);
          }
        }

        // Expected validation status
        expect(response.status()).toBe(400);

        console.log(
          'D4_TC02 PASSED: Missing required field rejected'
        );
      }
    );

    // ==========================================
    // D4_TC03: NON-EXISTENT BOOKING (GET)
    // ==========================================

    test(
      '@api @negative D4_TC03 - GET non-existent booking',
      async ({ bookerApi, authToken }) => {
        console.log('Starting D4_TC03');

        const createResponse =
          await bookerApi.createBooking(
            createTestBooking()
          );

        expect(createResponse.status()).toBe(200);

        const created = await createResponse.json();

        const bookingId: number = created.bookingid;

        expect(Number.isInteger(bookingId)).toBe(true);

        // Delete booking first to make ID non-existent
        const deleteResponse =
          await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

        expect(deleteResponse.status()).toBe(201);

        // Try to get deleted booking
        const response =
          await bookerApi.getBooking(bookingId);

        console.log(
          'Non-existent booking GET status:',
          response.status()
        );

        expect(response.status()).toBe(404);

        console.log(
          'D4_TC03 PASSED: Non-existent booking returned 404'
        );
      }
    );

    // ==========================================
    // D4_TC04: NON-EXISTENT BOOKING (DELETE)
    // ==========================================

    test(
      '@api @negative D4_TC04 - DELETE non-existent booking',
      async ({ bookerApi, authToken }) => {
        test.fail(
          true,
          'Known API defect: DELETE of a non-existent booking may return 405 instead of 404'
        );

        console.log('Starting D4_TC04');

        const createResponse =
          await bookerApi.createBooking(
            createTestBooking()
          );

        expect(createResponse.status()).toBe(200);

        const created = await createResponse.json();

        const bookingId: number = created.bookingid;

        expect(Number.isInteger(bookingId)).toBe(true);

        // First DELETE
        const firstDelete =
          await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

        expect(firstDelete.status()).toBe(201);

        // Second DELETE: Booking no longer exists
        const response =
          await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

        console.log(
          'Non-existent booking DELETE status:',
          response.status()
        );

        // Expected API behavior
        expect(response.status()).toBe(404);

        console.log(
          'D4_TC04 PASSED: Non-existent booking deletion rejected'
        );
      }
    );
  }
);