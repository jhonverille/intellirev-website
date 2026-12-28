# Intellirev launch checklist

The site is live as "Launching Soon". Finish these before taking on clients.

## Content
- [ ] Decide who Intellirev is for, and which services to offer first
- [ ] Update the services in the admin panel (`/admin`)
- [ ] Add results to the projects in the admin panel, only numbers you can prove
- [ ] Add real client quotes, with written permission, in the admin panel

## Business
- [ ] Check your employment contract for rules on outside work
- [ ] Register the business and sort out taxes before accepting payment
- [ ] Prepare a client contract
- [ ] Publish a privacy policy before collecting anyone's details

## Technical
- [ ] Confirm the email and booking link in the admin panel, under "Text and links"
- [ ] If you add a contact form: allow creating inquiries only, let only the admin read them, and add spam protection
- [ ] Do not reuse `exportInquiriesToCSV` from `functions/index.js`. It does not check who is asking

## Launch day
1. Set `launched: true` in `src/config/site.js`. In the admin panel, delete the "Are you taking on clients yet?" question and update the text beside the contact buttons
2. In `index.html`, change `noindex` to `index` and remove "Launching Soon" from the titles and descriptions
3. Run `npm run build`, then `firebase deploy --only hosting`
