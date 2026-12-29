# Security Specification & Payload-First TDD (`United Youth For Action (UYFA)`)

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path not explicitly matched is denied for both read and write.
2. **PII Isolation**: `membershipApplications`, `contactMessages`, and `newsletterSubscriptions` contain personal email addresses and applicant notes. Public visitors can only `create` valid new submissions; ONLY verified administrators (`isAdmin()`) can `get`, `list`, `update`, or `delete`.
3. **Admin Authorization & Email Verification**: Admin identity is granted solely when `request.auth != null && request.auth.token.email_verified == true` AND either the UID exists in `/admins/{uid}` or `request.auth.token.email == 'muneebrather1020@gmail.com'`. Unverified spoofed emails are strictly denied.
4. **Validation Synchronicity**: Every `create` and `update` calls its dedicated `isValid[Entity]()` helper enforcing strict types, length bounds matching `firebase-blueprint.json`, email regex, and array size limits (`sdgNumbers.size() <= 6`).
5. **Immutable & Server-Time Fields**: `createdAt` must equal `request.time` on `create` and remain unchanged on `update`; `updatedAt` must equal `request.time` on `update`.
6. **Public Form Initial Status Enforcement**: Public submissions must start with `status == 'submitted'` (`membershipApplications`) or `status == 'new'` (`contactMessages`). Applicants cannot self-accept.
7. **Shadow Field Prevention**: Strict `keys().hasAll(...) && keys().hasOnly(...)` checks on create and `affectedKeys().hasOnly(...)` on update block undeclared ghost fields.
8. **ID Poisoning Guard**: Every single-document operation validates `isValidId(docId)` (`<= 128` chars, `^[a-zA-Z0-9_\-]+$`).

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Accept Membership**: `membershipApplications` create with `status: "accepted"` -> DENIED.
2. **Shadow Field Injection**: `contactMessages` create adding `isAdmin: true` -> DENIED.
3. **Oversized Motivation Payload**: `membershipApplications` create with `motivation` length 5000 -> DENIED.
4. **Invalid Email Format**: `newsletterSubscriptions` create with `email: "not-an-email"` -> DENIED.
5. **Client Timestamp Spoofing**: `membershipApplications` create with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` -> DENIED.
6. **Unauthenticated PII Read**: Unauthenticated `get`/`list` on `membershipApplications`, `contactMessages`, or `newsletterSubscriptions` -> DENIED.
7. **Unverified Admin Email Spoof**: Signed-in user with `email: "muneebrather1020@gmail.com"` and `email_verified: false` writing to `/projects` -> DENIED.
8. **Non-Admin Content Tampering**: Standard signed-in user updating `/siteSettings/main` -> DENIED.
9. **ID Poisoning**: Creating `/projects/` with a 300-character ID containing slashes/spaces -> DENIED.
10. **Array Overflow on SDGs**: Creating a project with `sdgNumbers` of length 20 -> DENIED.
11. **Value Poisoning on Update**: Admin updating `projects.title` with a boolean `true` -> DENIED by `isValidProject()`.
12. **Privilege Escalation on Admins**: Non-admin creating `/admins/{ownUid}` with `role: "super_admin"` -> DENIED.
