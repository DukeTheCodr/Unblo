function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Unblo Arcade")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
