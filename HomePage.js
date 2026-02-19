export class HomePage {

  constructor(page) {
    this.page = page;

    this.checkInInput = '#checkin';
    this.checkOutInput = '#checkout';
    this.bookNowButton = 'button:has-text("Book Now")';
  }

  async navigate() {
    await this.page.goto('https://automationintesting.online/');
  }

  async selectDates(checkIn, checkOut) {
    await this.page.fill(this.checkInInput, checkIn).waitForTimeout(1000); // Wait for potential datepicker to process input
    await this.page.fill(this.checkOutInput, checkOut);
  }

  async clickBookNow() {
    await this.page.click(this.bookNowButton);
  }

}
