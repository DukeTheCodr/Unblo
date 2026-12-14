# Unblo Arcade

## Embed in Google Sites

Google Sites does not run JavaScript pasted into its **Embed code** box. Serve the
arcade as a web app, then embed that app by URL:

1. Open [Google Apps Script](https://script.new) and create a project.
2. Replace `Code.gs` with the contents of this repository's `Code.gs`.
3. Add an HTML file named `index` and copy the contents of `index.html` into it.
4. Select **Deploy → New deployment → Web app**. Set **Execute as** to yourself
   and **Who has access** to **Anyone**, then deploy and authorize if prompted.
5. Copy the web app URL. In Google Sites, choose **Insert → Embed → URL**, paste
   the URL, and resize the embed to fit the arcade.

After changing the game, update the web app deployment to a new version before
reloading the Google Sites embed.