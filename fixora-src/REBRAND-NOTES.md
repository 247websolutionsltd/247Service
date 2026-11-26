# Fixora rebrand notes

Rebranded from the Verdi wallet app to **Fixora**, a home services marketplace. Rename the app in `src/constants/brand.ts`.

## Replace the `src` folder, then
1. Remove the Google sign-in package if you no longer need it:
   `npm uninstall @react-native-google-signin/google-signin` (and its plugin/config entries in `app.json`, plus any Google web client ID in `.env`).
2. Update `app.json`: name, slug, scheme, and icon/splash colours (primary blue `#1F55E0`).
3. Firestore: data now lives at `users/{uid}`, `users/{uid}/bookings`, `users/{uid}/notifications`. If your rules already allow a signed-in user to read/write `users/{uid}/**`, nothing to change. Old `transactions`, `goals`, `beneficiaries` data is simply no longer read.

## Sample data to replace
Providers, prices and reviews are sample data in `src/data/services.ts`. Bookings are saved to the customer's Firestore, but there is no provider-side app or backend yet, so providers are not notified.

## Booking lifecycle
`upcoming` -> customer taps "Job is done" -> `completed` -> customer can rate. Customers can cancel while upcoming.
Payment is cash or bank transfer after the job (no payment gateway). Promo code `FIRST20` = 20% off, first booking only, capped at ₦5,000 (client-side check; enforce server-side for production).
