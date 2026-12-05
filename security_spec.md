# Meridian Security Specification

## 1. Data Invariants
1. All user profiles (`/users/{userId}`) contain PII (`email`) and are readable and writable only by the owner (`request.auth.uid == userId`) or a verified admin.
2. Every venture (`/ventures/{ventureId}`) must declare an immutable `ownerId` matching `request.auth.uid` on creation and server-validated `createdAt` / `updatedAt` timestamps.
3. Every workflow (`/workflows/{workflowId}`) must reference an existing `ventureId` whose parent `/ventures/{ventureId}` document is owned by `request.auth.uid`.
4. Audit logs (`/auditLogs/{logId}`) are append-only by the verified owner (`allow update: if false;` except admin).
5. List queries across all collections enforce `resource.data.ownerId == request.auth.uid` at the rule level.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read of `/users/uid_1` -> DENIED (`request.auth == null`).
2. Authenticated User B reading `/users/uid_A` -> DENIED (PII isolation).
3. Creating `/ventures/v1` with `ownerId: "someone_else"` -> DENIED (Identity spoofing).
4. Creating `/ventures/v1` with extra ghost field `isVerified: true` -> DENIED (`hasOnly` check).
5. Creating `/ventures/v1` with oversized 2KB `name` -> DENIED (`name.size() <= 100`).
6. Creating `/ventures/v1` with client-forged `createdAt` not equal to `request.time` -> DENIED.
7. Updating `/ventures/v1` to mutate `ownerId` or `createdAt` -> DENIED (immutable fields).
8. Updating `/ventures/v1` from `status: "archived"` without admin -> DENIED (terminal state lock).
9. Creating `/workflows/w1` with non-existent `ventureId: "fake"` -> DENIED (Master Gate `exists()`).
10. Creating `/workflows/w1` referencing User A's venture while signed in as User B -> DENIED (Master Gate `get()`).
11. Unscoped `list` query on `/ventures` without `where('ownerId', '==', uid)` -> DENIED.
12. Creating `/users/uid_A` with unverified email (`email_verified: false`) -> DENIED.
