import { expect } from '@playwright/test';

import { BookingData } from './RestfulBookerApi';

export class BookingSchema {

  // Check whether a value is a plain JSON object
  private static isObject(
    value: unknown
  ): value is Record<string, unknown> {
    return (
      typeof value === 'object' &&
      value !== null &&
      !Array.isArray(value)
    );
  }

  // Validate YYYY-MM-DD date format and real calendar date
  private static isValidDate(
    value: unknown
  ): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

    if (!match) {
      return false;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const date = new Date(
      Date.UTC(year, month - 1, day)
    );

    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }

  // Validate booking response
  static validateBooking(
    data: unknown
  ): asserts data is BookingData {

    expect(this.isObject(data)).toBe(true);

    if (!this.isObject(data)) {
      throw new Error('Booking response must be an object');
    }

    // First name
    expect(typeof data.firstname).toBe('string');

    expect(
      (data.firstname as string).trim().length
    ).toBeGreaterThan(0);

    // Last name
    expect(typeof data.lastname).toBe('string');

    expect(
      (data.lastname as string).trim().length
    ).toBeGreaterThan(0);

    // Total price
    expect(typeof data.totalprice).toBe('number');

    expect(
      Number.isFinite(data.totalprice)
    ).toBe(true);

    expect(data.totalprice).toBeGreaterThanOrEqual(0);

    // Deposit paid
    expect(typeof data.depositpaid).toBe('boolean');

    // Booking dates object
    expect(this.isObject(data.bookingdates)).toBe(true);

    if (!this.isObject(data.bookingdates)) {
      throw new Error('bookingdates must be an object');
    }

    // Check-in
    expect(
      this.isValidDate(data.bookingdates.checkin)
    ).toBe(true);

    // Check-out
    expect(
      this.isValidDate(data.bookingdates.checkout)
    ).toBe(true);

    // Date order
    const checkin = data.bookingdates.checkin as string;
    const checkout = data.bookingdates.checkout as string;

    expect(
      new Date(checkout).getTime()
    ).toBeGreaterThan(
      new Date(checkin).getTime()
    );

    // Additional needs
    expect(typeof data.additionalneeds).toBe('string');

    console.log('Booking response schema validated');
    console.log('All booking field types verified');
  }

  // Validate Create Booking response
  static validateCreateBooking(
    data: unknown
  ): void {
    expect(this.isObject(data)).toBe(true);

    if (!this.isObject(data)) {
      throw new Error(
        'Create Booking response must be an object'
      );
    }

    // Booking ID
    expect(typeof data.bookingid).toBe('number');

    expect(
      Number.isInteger(data.bookingid)
    ).toBe(true);

    expect(data.bookingid).toBeGreaterThan(0);

    // Nested booking object
    this.validateBooking(data.booking);

    console.log('Create Booking response schema validated');
  }
}