# Adding the real room and surf catalogue

Edit [src/data/catalog.json](../src/data/catalog.json) for room names, descriptions, capacities, features, programme durations, inclusions, prices and room-gallery photo descriptions. English and French versions belong together in the same entry. Five rooms now contain owner-supplied photographs and details visible in them. Programmes remain demonstration concepts; capacities, rates and inclusions remain unconfirmed.

The accommodation page, homepage room preview, surf programmes, booking choices, stay summary and API ID validation all read this catalogue. Keep each `id` stable so existing links such as `/book?room=room-1` keep working. Removing an entry removes its ID from valid enquiry selections. Room links such as `/accommodation#room-5` open the matching room in the animated selector.

## Room fields

| Field | What to provide |
| --- | --- |
| `name`, `description` | Public text as an object with `en` and `fr` values. Replace demonstration names and descriptions with the owner-approved wording. |
| `approved` | Set to `true` when the owner has approved this room's catalogue details. This enables display of its capacity, features and price. |
| `capacity` | Verified maximum occupants for this room, or `null` while unknown. This describes a room; it does not change the enquiry form's group-size limit or prove availability. |
| `features` | An array of verified features, each with `en` and `fr` text. Use `[]` while unknown. Beds, bathroom arrangements and amenities can be described here. |
| `priceMAD` | The confirmed MAD amount, or `null` while unknown. Use a number with no more than two decimal places. |
| `priceDetails` | Required when an amount is entered. Provide `en` and `fr` text explaining the rate basis, period, occupancy, inclusions and any applicable charges. Use `null` when there is no price. |
| `images` | One or more image names from the `photos` section, without file extensions. |

Names and descriptions are public even when `approved` is false. Approval flags control the display of the additional facts; they are not a private draft-storage system. Room and photo approval are independent, so stock-photo warnings remain until actual photos replace them.

## Programme fields

Programme names, descriptions, approval, prices and price details follow the same rules. `category` must be `learn`, `progress` or `balance` to match the surf filters. `duration` contains verified English/French text, or `null`. `inclusions` is an array of verified English/French inclusions, or `[]`.

The `approved` flag enables display of duration, inclusions and price. Published amounts remain in MAD. Selecting EUR or GBP requests a quote in that currency; the website does not invent or apply an exchange rate. Availability and the final enquiry still require confirmation.

## Room photographs

1. Put an owner-approved image in `public/images/rooms/`, using a unique descriptive filename with lowercase letters, digits and hyphens, such as `ocean-nomad-balcony-room-imsouane.jpg`. Include a location only when it is confirmed for the photograph. Existing stock/mood images in `src/assets/images/` use subject descriptions with an `illustration` suffix, without an unverified place name. Supported formats are JPEG, PNG, WebP and AVIF.
2. Under `photos`, add the filename without its extension as the key. Give it an `alt` object containing accurate `en` and `fr` descriptions, and an `illustrative` boolean.
3. Keep `illustrative: true` for stock or mood photographs. Set it to `false` only for an actual property photograph that the owner has approved for use. A gallery containing any illustrative photo retains its warning.
4. Add the image name to the room's `images` array in the desired order. Do not enter file paths or remote URLs.
5. Run `npm run images`, then `npm run content:check`. The first command creates hashed responsive WebP images; the second checks descriptions and references.

The source filename becomes the image key and the prefix of each public WebP filename. If you rename a source, update its `photos` key, room `images` arrays, any direct component references and [photo provenance](photo-sources.json), then regenerate. Booking room IDs such as `room-5` are separate and should stay stable. Keep alt text accurate in each language; a filename does not replace the description.

The `photos` section currently describes room galleries. Other page photographs and their descriptions remain in the corresponding Astro sections. Global development notices, founder copy, facilities, activities and privacy text still require their own owner review; approving a catalogue entry does not approve the whole website.

## Check and review

Run `npm run content:check` for a quick catalogue check. It reports the exact field path for missing translations, duplicate IDs, invalid amounts, missing price explanations and missing photo references. No real prices are required to run the development site.

`npm run dev`, `npm run check` and `npm run build` also validate the catalogue. Builds generate images before validating. After editing, review the affected English and French pages using `npm run dev`; public changes require a rebuild before production deployment.

Contact details and the real domain are configured separately through `.env.example`. See [content-needed.md](content-needed.md) for outstanding owner information and [deployment.md](deployment.md) for hosting.
