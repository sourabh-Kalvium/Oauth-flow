## 🚀 Setup Instructions

Follow these steps to run the project locally:

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

---

### 2. Create Environment Variables

Create a `.env` file in the root directory and add the following:

```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
JWT_SECRET=your_jwt_secret_key
```

---

### 3. Install Dependencies

```bash
npm install
```

---

### 4. Run the Application

```bash
npm start
```

---

## 🗄️ Database Note

Currently, this project uses an **in-memory array** as a database:

```js
let users = [];
```

### 🔄 For Production Use:

You should replace this with a real database like MongoDB.

* Replace:

```js
users.push(user);
```

* With a database operation (e.g., MongoDB):

```js
await User.create(user);
```

* Replace:

```js
users.find(...)
```

* With:

```js
await User.findOne(...)
```

---

## ⚠️ Important Notes

* Make sure your **Google OAuth credentials** are correctly configured.
* Ensure the **callback URL** matches your Google Cloud setup.
* Never commit your `.env` file to version control.

---
