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

## 🔐 Encryption secrets

The app encrypts values in the browser. The source ships with placeholders only. Replace each placeholder with a value you generate locally, then rebuild. Do not commit the real values.

These values are compiled into the frontend bundle. They keep the repository free of real keys. They do not stay secret from someone who can read the built JavaScript.

Use the same key and IV everywhere that must read data encrypted by another environment. Changing a value makes data already encrypted with the old value unreadable.

### Which file to edit

| Placeholder | File | Rule |
|---|---|---|
| `YOUR_AES_KEY_16B` | `src/component/AesEnc.js` | Exactly 16, 24, or 32 characters (AES-128, AES-192, or AES-256) |
| `YOUR_AES_IV_16CH` | `src/component/AesEnc.js` | Exactly 16 characters |

`AesEnc.js` encrypts login credentials and other values stored in the browser.

### How to create the values

From the project root, with Node.js:

```bash
# AesEnc.js SECRET_KEY — 32 characters, AES-256
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"

# AesEnc.js INIT_VECTOR — 16 characters
node -e "console.log(require('crypto').randomBytes(8).toString('hex'))"
```

OpenSSL does the same thing:

```bash
openssl rand -hex 16
openssl rand -hex 8
```

### Replace them

1. Generate one key and one IV for `src/component/AesEnc.js`.
2. Replace `YOUR_AES_KEY_16B` and `YOUR_AES_IV_16CH` in that file. The key length must be 16, 24, or 32 characters, and the IV must be 16 characters. A different length makes AES encryption fail.
3. Rebuild with `npm run build`.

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
- encryption placeholders replaced in `AesEnc.js`
- placeholder Base64 key replaced during deployment
- basename matches folder
- media folder created
- CSP updated
- build deployed successfully
