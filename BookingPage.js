export class BookingPage {

  constructor(page) {
    this.page = page;

    this.firstNameInput = '#firstname';
    this.lastNameInput = '#lastname';
    this.emailInput = '#email';
    this.phoneInput = '#phone';
    this.confirmBookingButton = 'button:has-text("Reserve Now")';
    this.successMessage = '.alert-success';
  }

  async fillGuestDetails(firstName, lastName, email, phone) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.phoneInput, phone);
  }

  async confirmBooking() {
    await this.page.click(this.confirmBookingButton);
  }

  async getSuccessMessage() {
    return await this.page.textContent(this.successMessage);
  }

}
