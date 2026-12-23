# CDIC Smart Setup

This repository contains the source code for the **CDIC Smart Setup**.

This document describes setup, configuration, authentication, and deployment steps.


---

## 📦 Prerequisites

- Node.js v16 or above
- npm (comes with Node.js)
- Backend Server URL
- Access to deployment server

---

## ⚙️ Runtime Configuration

### 📁 File Location
src/config/appConfig.js

### ✏️ Required Configuration

```js
export const appBaseUrl = "https://YOUR_SERVER_URL/";
export const appApiUrl = "https://YOUR_SERVER_URL/service/api/";
export const basicAuthToken = "YOUR_BASIC_AUTH_KEY";
```

> Replace `YOUR_BASIC_AUTH_KEY` with your **own Base64-encoded key** during development and deployment.

---

## 🔐 Basic Authentication Configuration

Basic Authentication requires a Base64-encoded value derived from username and password use below default credentials for same:

```
username:admin
password:Test@123
```

### Example Format (Placeholder Only)

```
Basic YOUR_BASIC_AUTH_KEY
```

⚠️ The above value is a **placeholder** and does NOT represent real credentials.

---

## 🛠 How to Generate Base64 Auth

### JavaScript
```js
const username = "admin";
const password = "Test@123";
const auth = "Basic " + btoa(username + ":" + password);

console.log(auth);
```
#Copy the auth value from console and use it as Authorization header

### Java
```java
String username = "admin";
String password = "Test@123";

String auth = "Basic " + Base64.getEncoder()
    .encodeToString((username + ":" + password).getBytes());

System.out.println(auth);
```
#Copy the auth value from console and use it as Authorization header
---

---

## 🔐 Encryption secrets

Smart Setup decrypts the forgot-password token response with AES-CBC in `src/component/AesEnc.js`. The source ships with placeholders only. Replace each placeholder, then rebuild. Do not commit the real values.

These values are compiled into the frontend bundle. They keep the repository free of real keys. They do not stay secret from someone who can read the built JavaScript.

**The AES key and IV must be the same as the backend.** Use the `SECRET_KEY` and `INIT_VECTOR` already set in the CDIC backend (`EncryptionUtil.java` in the CDIC-Backend-Service repository). If the frontend and backend values differ, token validation fails and the new-password step does not open.

Do not generate a new key and IV for Smart Setup alone. A new pair works only when the same pair is also written into the backend and the backend is rebuilt and redeployed. Changing a value makes data already encrypted with the old value unreadable.

### Which file to edit

| Placeholder | File | Rule |
|---|---|---|
| `YOUR_AES_KEY_16B` | `src/component/AesEnc.js` | Same key as the backend. Exactly 16, 24, or 32 characters (AES-128, AES-192, or AES-256) |
| `YOUR_AES_IV_16CH` | `src/component/AesEnc.js` | Same IV as the backend. Exactly 16 characters |

### Replace them

1. Copy the backend `SECRET_KEY` and `INIT_VECTOR`. Do not invent a separate pair for this app.
2. Replace `YOUR_AES_KEY_16B` and `YOUR_AES_IV_16CH` in `src/component/AesEnc.js` with those backend values. The key length must be 16, 24, or 32 characters, and the IV must be 16 characters. A different length makes AES encryption fail.
3. Rebuild with `npm run build`.

If you are creating a new environment and the backend still has placeholders, generate one key and one IV, put that same pair in the backend and in `src/component/AesEnc.js`, then rebuild both. From the project root, with Node.js:

```bash
# SECRET_KEY — 32 characters, AES-256. Use this same value in the backend.
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"

# INIT_VECTOR — 16 characters. Use this same value in the backend.
node -e "console.log(require('crypto').randomBytes(8).toString('hex'))"
```

OpenSSL does the same thing:

```bash
openssl rand -hex 16
openssl rand -hex 8
```


## 📁 Deployment Folder (basename)

The `basename` defines the deployment folder name.

Deployment URL:
```
https://YOUR_SERVER_URL/smartsetupv2
```

## ▶️ Deployment Steps

1. Generate build
```bash
npm run build
```

2. Create folder `smartsetupv2` on server

3. Copy build ZIP into folder

4. Extract ZIP inside `smartsetupv2`

5. Verify URL
```
https://YOUR_SERVER_URL/smartsetupv2
```

---

## ✅ Final Checklist

- appconfig.json updated
- placeholder Base64 key replaced during deployment
- encryption placeholders replaced in `AesEnc.js`, and the key and IV match the backend
- basename matches folder
- media folder created
- CSP updated
- build deployed successfully
