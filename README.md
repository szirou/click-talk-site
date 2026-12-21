# Company Site Prototype

The site is static and needs no build step. Open `index.html` to view it locally; use an HTTP/HTTPS preview or hosted website to submit the contact form.

## Rebuild after code or style changes

The shipped page uses `app.min.js` and `site.bundle.min.css`. Edit `app.js`,
`visible-motion.js`, or the original CSS files, then run from the workspace root:

```sh
node scripts/build-site-runtime.cjs
node scripts/test-visible-motion.mjs
```

The build preserves stylesheet order, verifies the normalized CSS cascade is
unchanged by duplicate-rule cleanup, and syncs the runtime files to
`outputs/company-site-share`. It does not deploy the site. `runtime-build.json`
records bundle size and the source stylesheet order.

`visible-motion.js` is bundled before `app.js`. It suspends gallery timers,
animation frames and moving strips when their surface is offscreen, its detail
is closed, the document is backgrounded, or reduced motion is requested. The
existing manual playback state is retained. Team interactions are not registered
with this controller.

## Direct contact form

- `SEND YOUR BRIEF` submits in-page through FormSubmit to `yibangecommerce@outlook.com`.
- First-time setup: open the HTTP/HTTPS website, submit one enquiry, then click the activation link sent by FormSubmit to the recipient mailbox. Check spam if necessary. Future visitors can submit without opening an email app.
- The form displays pending, success and error messages in English or Chinese. Failed or unconfirmed submissions retain the entered details for retry.
- A successful browser response confirms acceptance by the form service, not delivery to the recipient inbox. Mailbox activation and actual email delivery still need to be verified by the owner.
- Reference: https://formsubmit.co/ajax-documentation

The work showcase moves automatically, pauses on hover, supports pointer/touch dragging with inertia, and can also be controlled with the arrow buttons or keyboard arrow keys.

The third cover card is a separate three-image carousel using the supplied screenshots. It auto-advances, pauses on hover/focus, and supports drag, arrows, dots and keyboard control.

The `Livestream Commerce` row in section 02 opens a full-screen dark feature-card detail page. It uses the three requested glowing gradient cards and can be closed with the X button, Escape, the backdrop, or the return button.

## Replace before launch

- Update `Click Talk` in `index.html` if the company name changes.
- Replace `hello@yourcompany.com` with the company email.
- Replace the geometric blocks in `.slot-art` and `.rail-art` with real `<img>` elements using the ratios shown on each card.
- Keep the image guide on during content production, then use the on-page toggle to preview the clean presentation.

## Suggested photography

- Slot A: 4:5 lifestyle campaign image with diverse talent and a bold crop.
- Slot B: 3:4 creator portrait with direct-flash energy and an authentic expression.
- Slot C: 16:9 livestream studio scene showing products and people in action.
- Editorial rail: campaign, creator, product detail, livestream and candid team imagery.
