# Terms content import

Migration `1798500000011-CreateTermsAndConsents` creates the `terms` table without seed rows. It does not contain or invent legal copy. `GET /terms` returns an empty array until approved content has been imported.

Import one row for each term version and locale with these fields:

- `term_key`: stable identifier shared by versions of the same term
- `version`: positive integer, incremented when that locale's term changes
- `locale`: locale tag returned by the API
- `is_required`: whether agreement is required by the product flow
- `title` and `content`: the approved display title and complete legal text

The database enforces uniqueness for `(term_key, version, locale)`. Import only content approved by the product/legal owner through the deployment's controlled database import process. Do not update a published version in place; insert the next version so existing consent history remains tied to the exact version. `GET /terms?locale=...` returns the newest version per term and locale. Without `locale`, it returns the newest version for every available locale.

`POST /users/me/consents` accepts `{ "value": [{ "termId": "<term UUID>", "version": 1, "agreed": true }] }`. Each `termId` and version must match a row in `terms`. The server records `agreed` and the PostgreSQL timestamp. Repeating a consent updates the same user/term record and timestamp. The `value` body is shared by APP and WEB.

This repository has no legal source content or term import artifact. Initial production data and the exact approved term keys, locale set, titles, text, and required flags must come from the product/legal owner.
