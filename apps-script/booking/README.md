# Qubrex Career Connect: booking backend setup

This is a **separate** Google Apps Script from the enquiry form, so the enquiry
form is never touched. It runs the page at `qubrex.in/book-consultation`:
live slots, double-booking protection, emails, approvals and rescheduling.
Everything is kept in one private Google Sheet, **Qubrex Consultations**.

## One-time setup (about 10 minutes)

Sign in to Google as the account that should own the sheet and send the emails
(for example `qubrexedu@gmail.com`).

1. Open https://script.google.com and click **New project**.
2. Click the project name at the top and rename it **Qubrex Consultations**.
3. In the editor, delete everything in `Code.gs`, then paste the whole of
   `apps-script/booking/Code.gs` from this repository. Click the save icon.
4. In the toolbar, choose the function **setup** in the drop-down and click **Run**.
   - Google asks for permission. Click **Review permissions**, choose your account,
     then **Advanced** > **Go to Qubrex Consultations (unsafe)** > **Allow**.
     (The warning appears because the script is your own and unreviewed by Google.)
   - Open **Execution log**. It prints the link to your new sheet. Open it once and
     bookmark it.
5. Click **Deploy** > **New deployment**. Click the gear icon, choose **Web app**.
   - Description: `booking v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL** (it starts with
     `https://script.google.com/macros/s/` and ends with `/exec`).
6. Send that URL to your developer (or Claude). It goes into
   `src/data/booking.ts` as `BOOKING_ENDPOINT`, and the page goes live.

The URL is public by design. It can only show open slots and accept bookings. No
password or key is stored in the website.

If you change `Code.gs` later: **Deploy** > **Manage deployments** > pencil icon >
**Version: New version** > **Deploy**. The URL stays the same.

## Running it day to day

Open the **Qubrex Consultations** sheet. It has three tabs.

### Bookings
One row per booking. New ones arrive with Status **Pending**, and you get an email.

| You want to… | Do this | Student gets |
|---|---|---|
| Confirm a booking | Add the meeting link or venue in **Meeting Link / Venue**, then set **Status** to **Approved** | A "confirmed" email with the link or venue |
| Cancel a booking | Set **Status** to **Cancelled** | A cancellation email, and the slot is free again |
| Move a booking | Change **Date** (like `2026-12-20`) and/or **Time Slot** (like `4:00 PM`) | A "your session has moved" email |
| Close it after the session | Set **Status** to **Completed** or **No-show** | Nothing |

- If you move a booking onto a slot that is already taken, the sheet undoes the
  change and shows a message, so double-booking is impossible here too.
- Students can also reschedule or cancel themselves from the link in their email.
  Their change comes back as **Pending** and you are emailed.
- The **Email Log** column shows whether each email was sent.
- The **Source** column shows the ad campaign (from `utm_source` / `utm_campaign`
  in your ad link), so you can see which ads bring bookings.

### Availability
One row per weekday. Set **Open?** to `YES` or `NO`, and list the start times in
**Time slots**, separated by commas, for example `10:00 AM, 11:00 AM, 4:00 PM`.
Changes show on the website within a minute. A slot closes 3 hours before it starts,
and students can book up to 3 weeks ahead. The defaults are Monday to Saturday,
10 AM to 12 PM and 3 PM to 6 PM, Sunday closed. Change them to suit your timetable.

### Blocked Dates
Add a date like `2026-12-25` (one per row) for holidays or travel. No slots are
offered that day. Any booking already on that day stays, so move it by hand.

## Good to know

- **Email limit:** a free Gmail account can send about 100 emails a day. Each booking
  sends 3 (one to the student, two to the admin addresses), so roughly 30 bookings
  a day. Google Workspace allows far more.
- **Privacy:** the sheet is private to your Google account. The website never shows
  anyone's phone, email or goals. The manage link in a student's email works only for
  their own booking.
- **Change who gets admin emails:** edit `RECIPIENTS` at the top of `Code.gs`, then
  deploy a new version.
- **Never share the sheet publicly** and never paste its contents in public places.
