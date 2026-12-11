# @capgo/capacitor-app-attest

Prove to your backend that requests come from your genuine app on a real device: Apple App Attest on iOS and Google Play Integrity on Android, behind one API. Block bots, modified apps and API abuse.

<a href="https://capgo.app/?ref=plugin_app_attest"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-app-attest" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_app_attest">➡️ Get started for free</a></h2>
  <p>14-day unlimited free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_app_attest) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-app-attest` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-app-attest to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_app_attest) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_app_attest)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-app-attest/main/assets/github-social-preview.png" alt="@capgo/capacitor-app-attest for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Attestation**: `createAttestation()` creates a registration token bound to a challenge issued by your backend.
- **Request assertions**: `createAssertion()` signs a request payload so the server can verify each call.
- **Key handling**: `prepare()` creates an App Attest key on iOS and prepares a Play Integrity token provider on Android. `storeKeyId()`, `getStoredKeyId()` and `clearStoredKeyId()` manage the key ID, which persists on iOS and lasts for the process on Android.
- **Capabilities**: `isSupported()` and `getCapabilities()` report what the current device offers.
- **Extra fraud signals**: `getDeviceCheckToken()` for iOS DeviceCheck and `getWidevineFingerprint()` on Android.
- **Platforms**: iOS and Android. iOS uses App Attest and DeviceCheck, Android uses the Play Integrity Standard API. Attestation calls throw on web.

Cross-platform device attestation for Capacitor:
- iOS: Apple App Attest (`DeviceCheck`) and optional DeviceCheck tokens
- Android: Google Play Integrity Standard API token attestation
- Optional Android fraud signal: Widevine DRM fingerprint

## Why this plugin

This plugin gives you one JavaScript API for both platforms while using only the native attestation systems:

- iOS uses Apple App Attest.
- Android uses Google Play Integrity Standard API.
- Optional Android Widevine support is exposed separately for apps that need a DRM-backed fraud signal.
- No custom cryptography, no random app-side security scheme.
- Same JS methods and same output shape on both platforms (`platform`, `format`, `token`, `keyId`).

Use it to harden login, account recovery, payments, promo abuse checks, and other high-risk endpoints.

## Security model

Attestation only adds value when validated on your backend.

- Never trust client-side success alone.
- Always verify App Attest / Play Integrity payloads server-side.
- Reject tokens/assertions that fail signature, nonce, app identity, or environment checks.
- Treat Widevine values as sensitive identifiers. Use them only for fraud/security, disclose the use in your privacy policy, and do not bridge them with advertising identifiers.
- iOS does not expose a stable device fingerprint. Use App Attest and DeviceCheck instead.

## Unified API design

Recommended JS API:

- `prepare()`
- `createAttestation()`
- `createAssertion()`

Optional fraud-signal methods:

- `getCapabilities()`
- `getWidevineFingerprint()` (Android only, optional)
- `getDeviceCheckToken()` (iOS only)

On both iOS and Android, results include:

- `platform`: `ios` or `android`
- `format`: `apple-app-attest` or `google-play-integrity-standard`
- `token`: normalized token field for backend verification

## Documentation

The most complete doc is available here: https://capgo.app/docs/plugins/app-attest/

## Compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.*.* | v9.*.* | ✅ |
| v8.*.* | v8.*.* | On demand |
| v7.*.*         | v7.*.*                  | On demand  |
| v6.*.*         | v6.*.*                  | ❌          |
| v5.*.*         | v5.*.*                  | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (for example, plugin v9 for Capacitor 9).

## Migrating from v8 to v9

v9 of `@capgo/capacitor-app-attest` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-app-attest@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

APIs that were deprecated in v8 are removed in v9:

- `generateKey()`: use `prepare()`.
- `attestKey()`: use `createAttestation()` (read `token` instead of `attestation`).
- `generateAssertion()`: use `createAssertion()` (read `token` instead of `assertion`).
- Types `GenerateKeyOptions`, `GenerateKeyResult`, `AttestKeyResult` and `GenerateAssertionResult`: use `PrepareOptions`, `PrepareResult`, `CreateAttestationResult` and `CreateAssertionResult`.

## Install (Capacitor 9)

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-app-attest` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
npm install @capgo/capacitor-app-attest
npx cap sync
```

## Platform setup

### iOS

1. Open your app target in Xcode.
2. Enable the `App Attest` capability (under `Signing & Capabilities`).
3. Run on a physical device (App Attest is not available in all simulator contexts).

### Android

1. Enable **Play Integrity API** in your Google Cloud project.
2. In Play Console, configure integrity access for your app.
3. Set `cloudProjectNumber` in Capacitor config:

```ts
// capacitor.config.ts
plugins: {
  AppAttest: {
    cloudProjectNumber: '123456789012'
  }
}
```

You can also pass `cloudProjectNumber` directly in method options.
This plugin uses the **Standard Integrity API** flow on Android (`prepareIntegrityToken` + `request`).
On Android, `prepare()` prepares the native Standard Integrity provider and returns a handle (`keyId`) for subsequent calls.

Widevine fingerprinting is optional. It does not require extra Android permissions or extra setup, and it is not used by `prepare()`, `createAttestation()`, or `createAssertion()`. Only call `getWidevineFingerprint()` if your app needs that signal.

## Usage

```ts
import { AppAttest } from '@capgo/capacitor-app-attest';

const support = await AppAttest.isSupported();
if (!support.isSupported) {
  return;
}

const prepared = await AppAttest.prepare();
const keyId = prepared.keyId;

const registration = await AppAttest.createAttestation({
  keyId,
  challenge: 'server-registration-challenge',
});

const assertion = await AppAttest.createAssertion({
  keyId,
  payload: 'request-payload-or-nonce-from-backend',
});

// registration.token and assertion.token are verified server-side.
console.log(registration, assertion);

const capabilities = await AppAttest.getCapabilities();

if (capabilities.platform === 'android' && capabilities.widevine.supported) {
  const widevine = await AppAttest.getWidevineFingerprint();
  await api.storeWidevineFingerprint(widevine.widevineIdSha256);
}

if (capabilities.platform === 'ios' && capabilities.deviceCheck.supported) {
  const deviceCheck = await AppAttest.getDeviceCheckToken();
  await api.verifyDeviceCheckToken(deviceCheck.token);
}
```

## Backend handling

Your backend must branch by `platform`/`format` and run the native verification flow for that platform.

### iOS backend (Apple App Attest)

Registration (`createAttestation`):

1. Generate a one-time random challenge on your backend.
2. Send that challenge to the app.
3. App calls `prepare()` once, then `createAttestation({ keyId, challenge })`.
4. Backend verifies attestation with Apple App Attest rules:
   - Certificate chain is valid and anchored to Apple App Attest.
   - App identity matches your bundle/team.
   - `clientDataHash` corresponds to `SHA256(challenge)`.
5. Store key material state for this device/user (`keyId`, public key, counter metadata from your verifier).

Request protection (`createAssertion`):

1. Backend builds a per-request one-time payload/nonce (or canonical request hash input).
2. App calls `createAssertion({ keyId, payload })`.
3. Backend verifies assertion signature using the stored iOS App Attest key context.
4. Enforce replay protection (single-use nonce + expiration + monotonic counter checks from verifier output).

DeviceCheck (`getDeviceCheckToken`):

1. App calls `getDeviceCheckToken()`.
2. Backend sends the token to Apple's DeviceCheck server API.
3. Backend maintains the two fraud/risk bits for that device in Apple's DeviceCheck service.

### Android backend (Play Integrity Standard API)

Registration (`createAttestation`):

1. Generate a one-time random challenge on your backend.
2. App calls `createAttestation({ keyId, challenge })`.
3. Backend decodes the returned Play Integrity token with Google Play Integrity server API (`decodeIntegrityToken`).
4. Validate at minimum:
   - `requestDetails.requestHash` equals `base64url(SHA256(challenge))`.
   - `appIntegrity.packageName` matches your app id.
   - `appIntegrity.certificateSha256Digest` contains your release signing cert digest.
   - `appIntegrity.appRecognitionVerdict` meets your policy (commonly `PLAY_RECOGNIZED`).
   - `deviceIntegrity.deviceRecognitionVerdict` meets your policy (for example includes `MEETS_DEVICE_INTEGRITY`).
5. Persist attestation decision/state tied to user/device session.

Request protection (`createAssertion`):

1. Backend issues a one-time request payload/nonce.
2. App calls `createAssertion({ keyId, payload })`.
3. Backend decodes token and checks `requestHash === base64url(SHA256(payload))`.
4. Reject reused/expired payloads and enforce your integrity verdict policy.

Widevine (`getWidevineFingerprint`):

1. Call only when your fraud policy needs a DRM-backed identifier signal.
2. Store `widevineIdSha256` by default.
3. Request `widevineIdBase64` only with `includeRawId: true` when you explicitly need the raw identifier.
4. Do not use Widevine values for advertising, attribution, or cross-app tracking.

## Workflow schemas

### Unified cross-platform flow

```mermaid
flowchart TD
  A[Backend creates one-time challenge/payload] --> B[App calls AppAttest plugin]
  B --> C{platform}
  C -->|iOS| D[Apple App Attest]
  C -->|Android| E[Play Integrity Standard]
  D --> F[token + format + platform + keyId]
  E --> F
  F --> G[App sends token + context to backend]
  G --> H{backend verification by format}
  H -->|apple-app-attest| I[App Attest verification]
  H -->|google-play-integrity-standard| J[Play Integrity decode + policy checks]
  I --> K[allow or deny]
  J --> K
```

### iOS workflow schema (registration + assertion)

```mermaid
sequenceDiagram
  participant App as Mobile App (iOS)
  participant Plugin as @capgo/capacitor-app-attest
  participant Apple as Apple App Attest
  participant BE as Backend

  BE->>App: registrationChallenge
  App->>Plugin: prepare()
  Plugin->>Apple: generateKey()
  Apple-->>Plugin: keyId
  Plugin-->>App: keyId

  App->>Plugin: createAttestation(keyId, challenge)
  Plugin->>Apple: attestKey(keyId, SHA256(challenge))
  Apple-->>Plugin: attestationObject
  Plugin-->>App: token + platform + format + keyId + challenge
  App->>BE: token + keyId + challenge
  BE->>BE: verify cert chain + app identity + clientDataHash
  BE-->>App: registration accepted/rejected

  BE->>App: requestPayload/nonce
  App->>Plugin: createAssertion(keyId, payload)
  Plugin->>Apple: generateAssertion(keyId, SHA256(payload))
  Apple-->>Plugin: assertion
  Plugin-->>App: token + platform + format + keyId + payload
  App->>BE: token + keyId + payload
  BE->>BE: verify signature + counter + replay policy
  BE-->>App: request allowed/denied
```

### Android workflow schema (registration + assertion)

```mermaid
sequenceDiagram
  participant App as Mobile App (Android)
  participant Plugin as @capgo/capacitor-app-attest
  participant PlaySDK as Play Integrity SDK
  participant BE as Backend
  participant Google as Google decodeIntegrityToken API

  Note over App,BE: One-time provider preparation
  App->>Plugin: prepare({ cloudProjectNumber })
  Plugin->>PlaySDK: prepareIntegrityToken(...)
  PlaySDK-->>Plugin: tokenProvider handle (keyId)
  Plugin-->>App: keyId

  BE->>App: registrationChallenge
  App->>Plugin: createAttestation(keyId, challenge)
  Plugin->>PlaySDK: request(requestHash=base64url(SHA256(challenge)))
  PlaySDK-->>Plugin: integrityToken
  Plugin-->>App: token + platform + format + keyId + challenge
  App->>BE: token + keyId + challenge
  BE->>Google: decodeIntegrityToken(token)
  Google-->>BE: decoded integrity payload
  BE->>BE: verify requestHash + packageName + cert digest + verdict policy
  BE-->>App: registration accepted/rejected

  BE->>App: requestPayload/nonce
  App->>Plugin: createAssertion(keyId, payload)
  Plugin->>PlaySDK: request(requestHash=base64url(SHA256(payload)))
  PlaySDK-->>Plugin: integrityToken
  Plugin-->>App: token + platform + format + keyId + payload
  App->>BE: token + keyId + payload
  BE->>Google: decodeIntegrityToken(token)
  Google-->>BE: decoded integrity payload
  BE->>BE: verify requestHash + replay/ttl + verdict policy
  BE-->>App: request allowed/denied
```

### Suggested backend payload contract

Registration payload from app to backend:

```json
{
  "platform": "ios | android",
  "format": "apple-app-attest | google-play-integrity-standard",
  "keyId": "string",
  "challenge": "string",
  "token": "string"
}
```

Assertion payload from app to backend:

```json
{
  "platform": "ios | android",
  "format": "apple-app-attest | google-play-integrity-standard",
  "keyId": "string",
  "payload": "string",
  "token": "string"
}
```

## Important backend notes

- Attestation challenges/payloads must be generated server-side.
- Treat every challenge/payload as single-use with short TTL.
- Keep allowlists for package id and cert digest by environment (dev/staging/prod).
- Log verification failures with reason codes; never silently accept failures.
- Do not use this plugin as a replacement for auth/session controls, use it as an additional trust signal.

## API

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Looking for a smaller, single-purpose plugin?

If you only need one isolated capability from this plugin without the full feature set:

- [`@capgo/capacitor-device-integrity`](https://github.com/Cap-go/capacitor-device-integrity) ([docs](https://capgo.app/docs/plugins/device-integrity/)) — Focused alternative if you only need iOS App Attest & DeviceCheck + Android Play Integrity Standard API & Widevine DRM fingerprint (`getCapabilities`, `getWidevineFingerprint`, `createAttestation`, `createAssertion`, `getDeviceCheckToken`). Slim, fraud-signals-oriented API focused directly on integrity signals (`getWidevineFingerprint`, `prepareAttestation`, `createAttestation`, `createAssertion`, `getDeviceCheckToken`) when you manage key IDs yourself.

### Complementary Capgo plugins

- [`@capgo/capacitor-is-root`](https://github.com/Cap-go/capacitor-is-root) ([docs](https://capgo.app/docs/plugins/is-root/)) — On-device root/jailbreak, Magisk/SU binary, and emulator heuristics. Client-side heuristics; combine with server-verified `capacitor-app-attest` or `capacitor-device-integrity` for defense-in-depth.
- [`@capgo/capacitor-mock-location-detector`](https://github.com/Cap-go/capacitor-mock-location-detector) ([docs](https://capgo.app/docs/plugins/mock-location-detector/)) — Simulated GPS location and spoofing developer-tooling detection. Focused on GPS spoofing integrity rather than app/device binary attestation.
- [`@capgo/capacitor-recaptcha`](https://github.com/Cap-go/capacitor-recaptcha) ([docs](https://capgo.app/docs/plugins/recaptcha/)) — Google reCAPTCHA & reCAPTCHA Enterprise anti-bot tokens. Adds user/bot risk scoring alongside hardware attestation.
- [`@capgo/capacitor-verisoul`](https://github.com/Cap-go/capacitor-verisoul) ([docs](https://capgo.app/docs/plugins/verisoul/)) — Verisoul managed behavioral & device fraud-prevention sessions. Turnkey third-party fraud platform alternative to rolling your own backend verification with `capacitor-app-attest`.
- [`@capgo/capacitor-firebase`](https://github.com/Cap-go/capacitor-firebase) ([docs](https://capgo.app/docs/plugins/firebase-app/)) — Direct Apple App Attest & Google Play Integrity attestation without Firebase App Check (`@capgo/capacitor-firebase-app-check`). Use when verifying attestation tokens directly on your own backend.

<!-- capgo-related-plugins:end -->

<docgen-index>

* [`isSupported()`](#issupported)
* [`getCapabilities()`](#getcapabilities)
* [`prepare(...)`](#prepare)
* [`createAttestation(...)`](#createattestation)
* [`createAssertion(...)`](#createassertion)
* [`getWidevineFingerprint(...)`](#getwidevinefingerprint)
* [`getDeviceCheckToken()`](#getdevicechecktoken)
* [`storeKeyId(...)`](#storekeyid)
* [`getStoredKeyId()`](#getstoredkeyid)
* [`clearStoredKeyId()`](#clearstoredkeyid)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)
* [Type Aliases](#type-aliases)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

Unified cross-platform attestation plugin for Capacitor.

Recommended methods:
- `prepare()`
- `createAttestation()`
- `createAssertion()`

### isSupported()

```typescript
isSupported() => Promise<IsSupportedResult>
```

Checks whether native attestation is available on this device.

**Returns:** <code>Promise&lt;<a href="#issupportedresult">IsSupportedResult</a>&gt;</code>

--------------------


### getCapabilities()

```typescript
getCapabilities() => Promise<AppAttestCapabilities>
```

Returns attestation and optional fraud-signal capabilities available on the current platform.

Widevine is Android-only and optional. Apps that do not call Widevine methods do not need any
Widevine-specific setup.

**Returns:** <code>Promise&lt;<a href="#appattestcapabilities">AppAttestCapabilities</a>&gt;</code>

--------------------


### prepare(...)

```typescript
prepare(options?: PrepareOptions | undefined) => Promise<PrepareResult>
```

Prepares attestation state and returns the key handle used for later calls.

iOS: generates a real App Attest key identifier.
Android: prepares a Play Integrity Standard token provider handle.

| Param         | Type                                                      |
| ------------- | --------------------------------------------------------- |
| **`options`** | <code><a href="#prepareoptions">PrepareOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#prepareresult">PrepareResult</a>&gt;</code>

--------------------


### createAttestation(...)

```typescript
createAttestation(options: CreateAttestationOptions) => Promise<CreateAttestationResult>
```

Creates a registration attestation token bound to a backend-issued challenge.

iOS: returns App Attest `attestationObject`.
Android: returns Play Integrity Standard token.

| Param         | Type                                                                          |
| ------------- | ----------------------------------------------------------------------------- |
| **`options`** | <code><a href="#createattestationoptions">CreateAttestationOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#createattestationresult">CreateAttestationResult</a>&gt;</code>

--------------------


### createAssertion(...)

```typescript
createAssertion(options: CreateAssertionOptions) => Promise<CreateAssertionResult>
```

Creates a request assertion token bound to a request payload.

iOS: returns App Attest assertion.
Android: returns Play Integrity Standard token.

| Param         | Type                                                                      |
| ------------- | ------------------------------------------------------------------------- |
| **`options`** | <code><a href="#createassertionoptions">CreateAssertionOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#createassertionresult">CreateAssertionResult</a>&gt;</code>

--------------------


### getWidevineFingerprint(...)

```typescript
getWidevineFingerprint(options?: WidevineFingerprintOptions | undefined) => Promise<WidevineFingerprintResult>
```

Returns an optional Android Widevine-derived fingerprint.

This method is Android-only and is not part of the normal attestation flow. Call it only when
your app needs a DRM-backed fraud signal and your privacy policy covers that use.

The default `fingerprint` is SHA-256 over the Widevine device unique ID and a salt.
If `hashSalt` is not provided, Android uses the app package name as the salt.

The raw Widevine ID is sensitive and is only returned as base64 when `includeRawId` is true.

| Param         | Type                                                                              |
| ------------- | --------------------------------------------------------------------------------- |
| **`options`** | <code><a href="#widevinefingerprintoptions">WidevineFingerprintOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#widevinefingerprintresult">WidevineFingerprintResult</a>&gt;</code>

--------------------


### getDeviceCheckToken()

```typescript
getDeviceCheckToken() => Promise<DeviceCheckTokenResult>
```

Creates an iOS DeviceCheck token for server-side fraud-state lookups.

**Returns:** <code>Promise&lt;<a href="#devicechecktokenresult">DeviceCheckTokenResult</a>&gt;</code>

--------------------


### storeKeyId(...)

```typescript
storeKeyId(options: StoreKeyIdOptions) => Promise<OperationResult>
```

Stores/prepares a key identifier for reuse.

iOS: persists in UserDefaults.
Android: prepares a native Play Integrity provider for this key id in memory (process lifetime).

| Param         | Type                                                            |
| ------------- | --------------------------------------------------------------- |
| **`options`** | <code><a href="#storekeyidoptions">StoreKeyIdOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#operationresult">OperationResult</a>&gt;</code>

--------------------


### getStoredKeyId()

```typescript
getStoredKeyId() => Promise<GetStoredKeyIdResult>
```

Returns the currently stored/prepared key identifier.

Android value is only available while the process is alive.

**Returns:** <code>Promise&lt;<a href="#getstoredkeyidresult">GetStoredKeyIdResult</a>&gt;</code>

--------------------


### clearStoredKeyId()

```typescript
clearStoredKeyId() => Promise<OperationResult>
```

Clears stored/prepared key identifiers.

**Returns:** <code>Promise&lt;<a href="#operationresult">OperationResult</a>&gt;</code>

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version.

On web, resolves with `{ version: 'web' }`.

On a native binary built before this method existed (9.1.0), the call rejects with
code `UNIMPLEMENTED`: treat that as a plugin version older than 9.1.0.
A binary without this plugin also rejects with `UNIMPLEMENTED`, so check
`Capacitor.isPluginAvailable('AppAttest')` first: when it returns `false`, the
binary has no plugin version and every AppAttest method fails.

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

**Since:** 9.1.0

--------------------


### Interfaces


#### IsSupportedResult

| Prop              | Type                                                                |
| ----------------- | ------------------------------------------------------------------- |
| **`isSupported`** | <code>boolean</code>                                                |
| **`platform`**    | <code><a href="#attestationplatform">AttestationPlatform</a></code> |
| **`format`**      | <code><a href="#attestationformat">AttestationFormat</a></code>     |


#### AppAttestCapabilities

| Prop                | Type                                                                  | Description                              |
| ------------------- | --------------------------------------------------------------------- | ---------------------------------------- |
| **`platform`**      | <code><a href="#attestationplatform">AttestationPlatform</a></code>   | Platform currently executing the plugin. |
| **`appAttest`**     | <code><a href="#supportstatus">SupportStatus</a></code>               | Apple App Attest support.                |
| **`playIntegrity`** | <code><a href="#supportstatus">SupportStatus</a></code>               | Android Play Integrity support.          |
| **`deviceCheck`**   | <code><a href="#supportstatus">SupportStatus</a></code>               | iOS DeviceCheck support.                 |
| **`widevine`**      | <code><a href="#widevinecapabilities">WidevineCapabilities</a></code> | Optional Android Widevine DRM support.   |


#### SupportStatus

| Prop            | Type                 | Description                                                |
| --------------- | -------------------- | ---------------------------------------------------------- |
| **`supported`** | <code>boolean</code> | Whether the capability is available on the current device. |


#### WidevineCapabilities

| Prop                             | Type                 | Description                                                                                                          |
| -------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **`supported`**                  | <code>boolean</code> | Whether the Widevine DRM scheme is supported by the device.                                                          |
| **`fingerprintAvailable`**       | <code>boolean</code> | Whether a Widevine fingerprint can be attempted. Actual access is confirmed when calling `getWidevineFingerprint()`. |
| **`securityLevelScanSupported`** | <code>boolean</code> | Whether the Widevine security level property can be read.                                                            |


#### PrepareResult

| Prop           | Type                                                                |
| -------------- | ------------------------------------------------------------------- |
| **`keyId`**    | <code>string</code>                                                 |
| **`platform`** | <code><a href="#attestationplatform">AttestationPlatform</a></code> |
| **`format`**   | <code><a href="#attestationformat">AttestationFormat</a></code>     |


#### PrepareOptions

| Prop                     | Type                | Description                                                                                                                                       |
| ------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`cloudProjectNumber`** | <code>string</code> | Android only. Google Cloud project number for Play Integrity. Can be set globally in Capacitor config via `plugins.AppAttest.cloudProjectNumber`. |


#### CreateAttestationResult

| Prop            | Type                                                                | Description                                                                                         |
| --------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **`token`**     | <code>string</code>                                                 | Unified attestation token value. iOS: base64 App Attest attestation. Android: Play Integrity token. |
| **`keyId`**     | <code>string</code>                                                 |                                                                                                     |
| **`challenge`** | <code>string</code>                                                 |                                                                                                     |
| **`platform`**  | <code><a href="#attestationplatform">AttestationPlatform</a></code> |                                                                                                     |
| **`format`**    | <code><a href="#attestationformat">AttestationFormat</a></code>     |                                                                                                     |


#### CreateAttestationOptions

| Prop                     | Type                |
| ------------------------ | ------------------- |
| **`keyId`**              | <code>string</code> |
| **`challenge`**          | <code>string</code> |
| **`cloudProjectNumber`** | <code>string</code> |


#### CreateAssertionResult

| Prop           | Type                                                                | Description                                                                                     |
| -------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **`token`**    | <code>string</code>                                                 | Unified assertion token value. iOS: base64 App Attest assertion. Android: Play Integrity token. |
| **`keyId`**    | <code>string</code>                                                 |                                                                                                 |
| **`payload`**  | <code>string</code>                                                 |                                                                                                 |
| **`platform`** | <code><a href="#attestationplatform">AttestationPlatform</a></code> |                                                                                                 |
| **`format`**   | <code><a href="#attestationformat">AttestationFormat</a></code>     |                                                                                                 |


#### CreateAssertionOptions

| Prop                     | Type                |
| ------------------------ | ------------------- |
| **`keyId`**              | <code>string</code> |
| **`payload`**            | <code>string</code> |
| **`cloudProjectNumber`** | <code>string</code> |


#### WidevineFingerprintResult

| Prop                   | Type                    | Description                                                                                 |
| ---------------------- | ----------------------- | ------------------------------------------------------------------------------------------- |
| **`platform`**         | <code>'android'</code>  | Always `android`.                                                                           |
| **`source`**           | <code>'widevine'</code> | Always `widevine`.                                                                          |
| **`fingerprint`**      | <code>string</code>     | Salted SHA-256 fingerprint for storing alongside a user record.                             |
| **`widevineIdSha256`** | <code>string</code>     | Unsalted SHA-256 hash of the Widevine device unique ID.                                     |
| **`widevineIdBase64`** | <code>string</code>     | Raw Widevine device unique ID encoded as base64. Returned only when `includeRawId` is true. |
| **`securityLevel`**    | <code>string</code>     | Widevine security level when available, for example `L1` or `L3`.                           |
| **`vendor`**           | <code>string</code>     | DRM vendor when available.                                                                  |
| **`version`**          | <code>string</code>     | DRM plugin version when available.                                                          |
| **`description`**      | <code>string</code>     | DRM plugin description when available.                                                      |


#### WidevineFingerprintOptions

| Prop               | Type                 | Description                                                                                 |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------------- |
| **`includeRawId`** | <code>boolean</code> | Return the raw Widevine device unique ID as base64. Defaults to `false`.                    |
| **`hashSalt`**     | <code>string</code>  | Optional salt used to derive `fingerprint`. Android uses the app package name when omitted. |


#### DeviceCheckTokenResult

| Prop        | Type                | Description                              |
| ----------- | ------------------- | ---------------------------------------- |
| **`token`** | <code>string</code> | iOS DeviceCheck token encoded as base64. |


#### OperationResult

| Prop          | Type                 |
| ------------- | -------------------- |
| **`success`** | <code>boolean</code> |


#### StoreKeyIdOptions

| Prop                     | Type                |
| ------------------------ | ------------------- |
| **`keyId`**              | <code>string</code> |
| **`cloudProjectNumber`** | <code>string</code> |


#### GetStoredKeyIdResult

| Prop               | Type                        |
| ------------------ | --------------------------- |
| **`keyId`**        | <code>string \| null</code> |
| **`hasStoredKey`** | <code>boolean</code>        |


### Type Aliases


#### AttestationPlatform

<code>'ios' | 'android' | 'web'</code>


#### AttestationFormat

<code>'apple-app-attest' | 'google-play-integrity-standard' | 'web-fallback'</code>

</docgen-api>

## Credits

iOS App Attest flow is inspired by the original plugin from `ludufre/capacitor-app-attest`.
Android support in this plugin is implemented with Google Play Integrity to provide equivalent attestation coverage.
