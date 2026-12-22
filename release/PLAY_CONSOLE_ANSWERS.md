# Google Play Console — answers for Spell Pals

Use these when Play Console asks. Check each against the real build before you submit.

## App content
- **App category:** Education
- **Target audience:** 5 and under, 6–8, 9–12 (the app is for ages 4–9). Appeals to children, so Designed for Families applies.
- **Ads:** No ads
- **In-app purchases:** None
- **Account / login:** None
- **Content rating (IARC):** no violence, no sexual content, no profanity, no gambling, no user-to-user contact, no sharing of location. Expect an "Everyone" rating.
- **News app / government / health app / financial features:** No

## Data safety
- Does the app collect or share user data? **No**
- Data stays on the device: child name, age, buddy, progress and any Star Word picture. Nothing is sent anywhere.
- Is all data encrypted in transit? Not applicable (nothing is sent).
- Can users ask for data deletion? Yes, Grown-ups → Settings → Reset This Child, or uninstall the app.
- Privacy policy URL: publish `release/PRIVACY_POLICY.md` on a web page, fill the three placeholders first, and paste the link.

## Families policy points
- No ads, no tracking, no third-party SDKs that collect data.
- Links that leave the app (the Bloom Focus and Hope Bridge pages and their email/website links) are only reachable from Grown-ups → Settings, behind the PIN.
- Permissions: camera, microphone, location, photo and storage are blocked in `app.json`.
- Tell the reviewer the default PIN is 1234 (put it in the "App access" notes) so they can open the Grown-ups area.

## Before the first upload
1. `npx eas login` then `npx eas project init` (replaces the all-zero project ID in `app.json`).
2. `npx eas build -p android --profile production` (gives the `.aab`).
3. New personal developer accounts must run a closed test with testers for about two weeks before production access. Check the current rule in Play Console.
