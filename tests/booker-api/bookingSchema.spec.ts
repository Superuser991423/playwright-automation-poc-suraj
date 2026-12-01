import {
  test,
  expect,
} from '../../src/fixtures/restfulBooker.fixture';

import { BookingData } from '../../src/api/RestfulBookerApi';

import { BookingSchema } from '../../src/api/BookingSchema';

test.describe('Restful Booker - D3 Schema Validation', () => {

  test(
    '@api @regression D3_TC01 - Validate Create Booking response schema',
    async ({ bookerApi, authToken }) => {

      console.log('Starting D3_TC01');

      const bookingData: BookingData = {
        firstname: `Suraj${Date.now()}`,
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

      try {
        const response =
          await bookerApi.createBooking(bookingData);

        expect(response.status()).toBe(200);

        const body: unknown = await response.json();

        BookingSchema.validateCreateBooking(body);

        if (
          typeof body !== 'object' ||
          body === null ||
          !('bookingid' in body) ||
          typeof body.bookingid !== 'number'
        ) {
          throw new Error('Invalid booking ID in response');
        }

        bookingId = body.bookingid;

        console.log(
          'D3_TC01 PASSED: Create Booking schema validated'
        );

      } finally {
        if (bookingId !== undefined) {
          const cleanup = await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

          expect(cleanup.status()).toBe(201);
        }
      }
    }
  );

  test(
    '@api @regression D3_TC02 - Validate GET Booking response schema',
    async ({ bookerApi, authToken }) => {

      console.log('Starting D3_TC02');

      const bookingData: BookingData = {
        firstname: `QA${Date.now()}`,
        lastname: 'Tester',
        totalprice: 500,
        depositpaid: false,

        bookingdates: {
          checkin: '2026-12-12',
          checkout: '2026-12-18',
        },

        additionalneeds: 'Lunch',
      };

      let bookingId: number | undefined;

      try {
        // Create independent test booking
        const createResponse =
          await bookerApi.createBooking(bookingData);

        expect(createResponse.status()).toBe(200);

        const created: unknown = await createResponse.json();

        BookingSchema.validateCreateBooking(created);

        if (
          typeof created !== 'object' ||
          created === null ||
          !('bookingid' in created) ||
          typeof created.bookingid !== 'number'
        ) {
          throw new Error('Invalid created booking ID');
        }

        bookingId = created.bookingid;

        // Read booking
        const getResponse =
          await bookerApi.getBooking(bookingId);

        expect(getResponse.status()).toBe(200);

        const getBody: unknown = await getResponse.json();

        BookingSchema.validateBooking(getBody);

        console.log(
          'D3_TC02 PASSED: GET Booking schema validated'
        );

      } finally {
        if (bookingId !== undefined) {
          const cleanup = await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

          expect(cleanup.status()).toBe(201);
        }
      }
    }
  );

  test(
    '@api @regression D3_TC03 - Validate field types and date formats',
    async ({ bookerApi, authToken }) => {

      console.log('Starting D3_TC03');

      const bookingData: BookingData = {
        firstname: `Automation${Date.now()}`,
        lastname: 'QA',
        totalprice: 999,
        depositpaid: true,

        bookingdates: {
          checkin: '2026-12-20',
          checkout: '2026-12-25',
        },

        additionalneeds: 'Dinner',
      };

      let bookingId: number | undefined;

      try {
        const createResponse =
          await bookerApi.createBooking(bookingData);

        expect(createResponse.status()).toBe(200);

        const created: unknown = await createResponse.json();

        BookingSchema.validateCreateBooking(created);

        if (
          typeof created !== 'object' ||
          created === null ||
          !('bookingid' in created) ||
          typeof created.bookingid !== 'number'
        ) {
          throw new Error('Invalid booking ID');
        }

        bookingId = created.bookingid;

        const getResponse =
          await bookerApi.getBooking(bookingId);

        expect(getResponse.status()).toBe(200);

        const actual: unknown = await getResponse.json();

        BookingSchema.validateBooking(actual);

        expect(actual.firstname).toBe(
          bookingData.firstname
        );

        expect(actual.lastname).toBe(
          bookingData.lastname
        );

        expect(actual.totalprice).toBe(
          bookingData.totalprice
        );

        expect(actual.depositpaid).toBe(
          bookingData.depositpaid
        );

        expect(actual.bookingdates.checkin).toBe(
          bookingData.bookingdates.checkin
        );

        expect(actual.bookingdates.checkout).toBe(
          bookingData.bookingdates.checkout
        );

        expect(actual.additionalneeds).toBe(
          bookingData.additionalneeds
        );

        console.log(
          'D3_TC03 PASSED: Field types and values verified'
        );

      } finally {
        if (bookingId !== undefined) {
          const cleanup = await bookerApi.deleteBooking(
            bookingId,
            authToken
          );

          expect(cleanup.status()).toBe(201);
        }
      }
    }
  );

});