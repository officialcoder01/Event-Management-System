# Tech Event Management System

A full-stack web application designed for managing and discovering technology events. This platform allows organizers to create and host tech events while enabling attendees to browse, discover, and register for them.

The application features a modern, responsive **Navy Blue** themed user interface powered by Bootstrap 5.

## 🚀 Features

- **User Authentication:** Secure registration and login functionality using Passport.js and `bcrypt` for password hashing.
- **Event Management:** Authenticated users (organizers) can create new technology events, specifying titles, descriptions, dates, locations, and optional images.
- **Discover Events:** An elegant home page displaying a grid of upcoming events, accessible to all visitors.
- **Event Registration:** Authenticated users can easily register to attend events with a single click.
- **Dynamic Event Details:** Dedicated pages for each event showing complete details, organizer information, and the current number of registered attendees.

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (with `pg` driver)
- **Frontend / Templating:** EJS (Embedded JavaScript), Bootstrap 5 (CSS framework), Custom CSS
- **Authentication:** Passport.js (Local Strategy), `express-session`
- **Environment Management:** `dotenv`

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [PostgreSQL](https://www.postgresql.org/)

## ⚙️ Installation & Setup

1. **Clone the repository or navigate to the project directory:**
   ```bash
   cd Build-with-ai
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Rename the provided `.env.example` file to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update the variables inside `.env` to match your local PostgreSQL setup:
     ```env
     DATABASE_URL=postgresql://your_postgres_user:your_password@localhost:5432/your_database_name
     PORT=3000
     SESSION_SECRET=your_super_secret_session_key
     ```

4. **Database Setup:**
   Ensure your PostgreSQL service is running and the database specified in your `DATABASE_URL` (e.g., `tech-event`) is created.
   You can manually run the SQL commands found in `database.sql` to generate the required tables, or run:
   ```bash
   node setup-db.js
   ```
   *(If `setup-db.js` is available in your workspace, it will automatically execute `database.sql` for you).*

5. **Start the Application:**
   Run the development server using nodemon:
   ```bash
   npm run dev
   ```
   Alternatively, to start the production server:
   ```bash
   npm start
   ```

6. **Open in Browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to start using the system.

## 🗄️ Database Schema Overview

- **users:** Stores user credentials (`username`, hashed `password`) and roles.
- **events:** Stores event details (`title`, `description`, `date`, `location`, `image_url`) and references the `organizer_id` (a user).
- **registrations:** A join table tracking which users are attending which events (`user_id`, `event_id`).

## 📄 License

This project is open-source and available under the ISC License.
