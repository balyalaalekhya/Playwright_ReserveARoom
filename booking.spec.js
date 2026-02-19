// tests/roomBooking.spec.js

import { test, expect } from '@playwright/test';
import { HomePage } from '../Booking/HomePage';
import { BookingPage } from '../Booking/BookingPage';

test.describe('Room Booking Flow - automationintesting.online', () => {

  test('User should successfully book a room', async ({ page }) => {

    const homePage = new HomePage(page);
    const bookingPage = new BookingPage(page);

    await homePage.navigate();

    // Select booking dates
    await homePage.selectDates('2026-04-10', '2026-04-15');
    await homePage.clickBookNow();

    // Fill guest details
    await bookingPage.fillGuestDetails(
      'John',
      'Doe',
      'john.doe@test.com',
      '9876543210'
    );

    await bookingPage.confirmBooking();

    // Validate booking success
    const message = await bookingPage.getSuccessMessage();
    expect(message).toContain('Booking confirmed');

  });

});
