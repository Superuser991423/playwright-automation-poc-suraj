import {
  APIRequestContext,
  APIResponse,
  expect,
} from '@playwright/test';

// Booking Data Interface
export interface BookingData {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

// Create Booking Response Interface
export interface CreateBookingResponse {
  bookingid: number;
  booking: BookingData;
}

export class RestfulBookerApi {
  readonly request: APIRequestContext;
  readonly baseUrl: string;

  constructor(
    request: APIRequestContext,
    baseUrl: string
  ) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  // ==========================================
  // D1: AUTHENTICATION
  // ==========================================

  async createToken(
    username: string,
    password: string
  ): Promise<string> {
    const response = await this.request.post(
      `${this.baseUrl}/auth`,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        data: {
          username,
          password,
        },
      }
    );

    console.log(
      'Authentication HTTP Status:',
      response.status()
    );

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();

    if (
      typeof body !== 'object' ||
      body === null ||
      !('token' in body) ||
      typeof body.token !== 'string' ||
      body.token.trim().length === 0
    ) {
      throw new Error(
        'Authentication response does not contain a valid token'
      );
    }

    console.log(
      'Authentication token generated successfully'
    );

    return body.token;
  }

  // ==========================================
  // D2: CREATE BOOKING
  // ==========================================

  async createBooking(
    bookingData: BookingData
  ): Promise<APIResponse> {
    return await this.request.post(
      `${this.baseUrl}/booking`,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        data: bookingData,
      }
    );
  }

  // ==========================================
  // D2: GET BOOKING
  // ==========================================

  async getBooking(
    bookingId: number
  ): Promise<APIResponse> {
    return await this.request.get(
      `${this.baseUrl}/booking/${bookingId}`,
      {
        headers: {
          Accept: 'application/json',
        },
      }
    );
  }

  // ==========================================
  // D2: UPDATE BOOKING USING PUT
  // ==========================================

  async updateBooking(
    bookingId: number,
    bookingData: BookingData,
    token: string
  ): Promise<APIResponse> {
    return await this.request.put(
      `${this.baseUrl}/booking/${bookingId}`,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Cookie: `token=${token}`,
        },
        data: bookingData,
      }
    );
  }

  // ==========================================
  // D2: PARTIAL UPDATE USING PATCH
  // ==========================================

  async partialUpdateBooking(
    bookingId: number,
    updates: Partial<BookingData>,
    token: string
  ): Promise<APIResponse> {
    return await this.request.patch(
      `${this.baseUrl}/booking/${bookingId}`,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Cookie: `token=${token}`,
        },
        data: updates,
      }
    );
  }

  // ==========================================
  // D2: DELETE BOOKING
  // ==========================================

  async deleteBooking(
    bookingId: number,
    token: string
  ): Promise<APIResponse> {
    return await this.request.delete(
      `${this.baseUrl}/booking/${bookingId}`,
      {
        headers: {
          Cookie: `token=${token}`,
        },
      }
    );
  }

  // ==========================================
  // D4: NEGATIVE API TESTING
  // ==========================================

  // Send incomplete or invalid booking payload
  async createBookingWithPayload(
    payload: Record<string, unknown>
  ): Promise<APIResponse> {
    return await this.request.post(
      `${this.baseUrl}/booking`,
      {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        data: payload,
      }
    );
  }
}