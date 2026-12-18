# SBC CONVERGE — Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: Any unmatched path is denied read and write access.
2. **Confidential Prayer Requests**: Visitors may submit (`create`) a prayer request without signing in, provided `status == 'new'`, `adminNotes == ''`, `emailNotified == false`, and server timestamps match `request.time`. Only verified `pastor` or `super_admin` accounts may `get`, `list`, `update`, or `delete` prayer requests. `editor` accounts cannot read prayer requests.
3. **Private Ministry Interest Submissions**: Visitors may submit (`create`) a ministry interest record with `status == 'new'`. Only verified administrators (`super_admin`, `pastor`, `editor`) may read, update, or delete submissions.
4. **Published-Only Public Feeds**: Unauthenticated visitors may only read `announcements` where `published == true` and `devotionals` where `status == 'published'`.
5. **Email Verification Required for RBAC**: Every admin check requires `request.auth.token.email_verified == true`. Matching the bootstrap email with `email_verified: false` is denied.
6. **No Self-Assigned Admin Roles**: Only a verified `super_admin` may list, create, update, or delete documents in `/admins/{userId}`.
7. **Strict Keys & Bounded Lengths**: Every entity validates `hasAll`/`hasOnly` keys on create, `affectedKeys().hasOnly(...)` on update, immutable `createdAt`, `request.time` timestamps, bounded string lengths, and bounded arrays (`photos.size() <= 12`, `activities.size() <= 10`).
8. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) enforces `isValidId(id)` matching `^[a-zA-Z0-9_\-]+$` (`<= 128` chars). `/settings` only accepts `settingId == 'site'`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated read of prayer requests**: `GET /prayerRequests/req1` -> DENIED.
2. **Editor reading confidential prayer requests**: `LIST /prayerRequests` as `role: 'editor'` -> DENIED.
3. **Prayer request ghost/shadow field**: `CREATE /prayerRequests/req2` with `{ fullName: '', email: '', message: 'Pray for me', status: 'new', adminNotes: '', emailNotified: false, isAdmin: true, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }` -> DENIED.
4. **Prayer request status spoofing on create**: `CREATE /prayerRequests/req3` with `status: 'prayed'` -> DENIED.
5. **Prayer request timestamp spoofing**: `CREATE /prayerRequests/req4` with `createdAt: '2020-01-01'` -> DENIED.
6. **Prayer request oversize payload (DoW)**: `CREATE /prayerRequests/req5` with `message` of 5,000 chars -> DENIED.
7. **Unverified bootstrap email spoofing**: `WRITE /settings/site` with `email: 'racmanfiles1@gmail.com', email_verified: false` -> DENIED.
8. **Self-assigning super_admin role**: `CREATE /admins/<selfUid>` as regular signed-in user with `role: 'super_admin'` -> DENIED.
9. **Public listing of unpublished announcements**: `GET /announcements/draft1` where `published == false` as unauthenticated -> DENIED.
10. **Unauthenticated delete of sermon**: `DELETE /sermons/s1` -> DENIED.
11. **Oversized document ID poisoning**: `CREATE /prayerRequests/<200-char-id>` -> DENIED.
12. **Ministry interest invalid status / missing fields / unbounded array on event**: `CREATE /events/e1` with 25 items in `photos` -> DENIED.
