# SHERU BHAI GAMEHUB — Firestore Security Specification

## Collections & Access Control

### 1. `/games/{gameId}`
- **Purpose**: Publicly browsable game catalog overrides, newly added games, verified official artwork/screenshots, and verification statuses. Contains zero user PII.
- **Read (`get`, `list`)**: Publicly readable (`isValidId(gameId)`) so all storefront visitors see verified game covers, logos, screenshots, and admin updates immediately.
- **Create / Update / Delete**: Restricted strictly to verified admins (`isAdmin()`).
- **Schema & Invariants**:
  - `gameId` must match document ID `{gameId}` and is immutable on update.
  - `externalProvider` must be one of `['Steam', 'IGDB', 'RAWG', 'Official', 'None']`.
  - `imageVerificationStatus` must be one of `['Verified', 'Pending verification', 'Rejected', 'Missing picture']`.
  - `updatedAt` must equal `request.time`.
  - Strict type & max length checks on every string and array (`screenshots.size() <= 6`, `platform.size() <= 12`).

### 2. `/users/{userId}`
- **Purpose**: Private user account data (email, displayName, saved game bookmarks).
- **Get**: Owner (`request.auth.uid == userId`) or verified Admin (`isAdmin()`).
- **List**: Restricted strictly to verified Admin (`isAdmin()`) to prevent scraping user PII.
- **Create / Update**: Owner (`request.auth.uid == userId`) with immutable `uid == userId`, bounded `bookmarks` array (`<= 500`), and `updatedAt == request.time`.
- **Delete**: Owner or verified Admin.

### 3. `/admins/{uid}`
- **Purpose**: Role-based admin allowlist keyed by Firebase Auth UID.
- **Get**: Owner (`request.auth.uid == uid`) so the client can check its own admin role, or verified Admin.
- **List / Create / Update / Delete**: Restricted strictly to verified Admins (`isAdmin()`).
- **Bootstrap Admin**: `sharankishore733@gmail.com` with `request.auth.token.email_verified == true`.

### 4. Default Deny Catch-All
- Any unspecified path `/{document=**}` is strictly denied for all reads and writes.
