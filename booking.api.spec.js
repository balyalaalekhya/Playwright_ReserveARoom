import { test, expect } from '@playwright/test';

test('Create booking via API', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: {
      firstname: 'John',
      lastname: 'Doe',
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-03-01',
        checkout: '2026-03-05'
      }
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  console.log(response.json());
});
