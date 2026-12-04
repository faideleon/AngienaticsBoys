class News {
  constructor(date, headline, detail) {
    this.date = date;
    this.headline = headline;
    this.detail = detail;
  }
}

export const news = [
  new News(
    "Dec 3",
    "Water off Thursday, 9AM-3PM",
    "Pipe repairs. Fill a bucket the night before",
  ),
  new News(
    "Dec 10",
    "Electricity off Friday, 7AM-5PM",
    "NGCP Announcement. Charge your phones the night before",
  ),
  new News(
    "Dec 20",
    "Pay rent dues",
    "Before spending the holidays, pay monthly rent.",
  ),
];
