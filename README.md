# AEM Electron Dashboard

This is my Electron submission for the AEM interview test — basically the same login + dashboard app as the Angular web version, but running as a desktop app.

---

Same sign-in and dashboard UI, same API. The extra part is **PouchDB**:

- After a successful login, user details get saved locally
- If the login API fails later, the app can check PouchDB and allow offline login
- Dashboard data is also cached so it can still show charts/table when the API is down

## Run it

```
npm install
npm run start:all
```

---

## Run Project (Development)

## Login

- Username: `user@aemenersol.com`
- Password: `Test@123`

```bash
npm run start:all
```

This will:
- Start Angular (http://localhost:4200)
- Start Electron app

## Build

```
npm run build
npm run electron
```

## Stack

Angular 14, Electron, Bootstrap, Sass, AmCharts, PouchDB

API: `http://test-demo.aemenersol.com/api`
