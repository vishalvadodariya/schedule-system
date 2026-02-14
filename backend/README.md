# Scheduling System – Backend

The backend engine for the Scheduling System, built with Node.js and TypeScript. It handles authentication, availability logic, link generation, and conflict-free booking resolution.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: MySQL
- **Validation**: Joi (Request schemas)
- **Security**: JWT, Bcrypt
- **Utilities**: Dotenv, Cors, Crypto

## 📋 Prerequisites

- **Node.js**: v16.x or higher
- **MySQL**: A running instance with a database created
- **npm**: Package manager

## ⚙️ Environment Configuration

Create a `.env` file in the root of the `/backend` directory:

```env
NODE_ENV=development
PORT=4000
DATABASE_URL="mysql://scheduler:schedulerpass@localhost:3306/scheduling_system"
JWT_SECRET=SchedulingSystemJWTSecret@asdfghjkl$%^&*123456789
FRONTEND_URL=http://localhost:5173
```

## 🗄️ Database Setup

You have two options to set up the MySQL database required for this project:

### Option 1: Using Docker (Recommended)
If you have Docker installed, you can spin up the database with a single command. This will automatically set up the database, user, and permissions as defined in `docker-compose.yml`.

1. **Start the database**:
   ```bash
   docker-compose up -d
   ```
2. **Verify connection**: Ensure the container `scheduling-mysql` is running.

### Option 2: Manual Setup
If you prefer to use a local MySQL installation, you need to create the database and user manually:

```sql
-- Create the database
CREATE DATABASE scheduling_system;

-- Create the dedicated user
CREATE USER 'scheduler'@'localhost' IDENTIFIED BY 'schedulerpass';

-- Grant privileges
GRANT ALL PRIVILEGES ON scheduling_system.* TO 'scheduler'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;
```

## 🚀 Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Initialize Database**:
   Ensure your MySQL service is running and the database is created, then run Prisma migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

3. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:4000` (or your configured port).

## 🌉 API Structure

- `/auth`: Login and Registration
- `/availability`: Host availability management (CRUD)
- `/link`: Generation and management of booking links
- `/booking`: Visitor booking flow and host dashboard view

## 🛡 Key Features

- **Conflict Detection**: Prevents creation of overlapping availability slots.
- **Dynamic Slot Resolution**: Automatically expands 30-minute intervals from larger availability blocks.
- **Auto-Sync Logic**: Connects new availability to existing links on the same date.
- **Global Error Handling**: Standardized JSON error responses for all endpoints.
- **Security**: Strict checking of resource ownership for all protected actions.

## 🔒 Security & CORS

The API is configured with a strict CORS (Cross-Origin Resource Sharing) policy for security:

- **Browser Restriction**: Only the origin specified in `FRONTEND_URL` is allowed to make browser-based requests. This prevents unauthorized web applications from accessing your data.
- **Credentials Support**: The system allows `credentials: true`, enabling secure cookie-based or header-based authentication between the frontend and backend.
- **External Tools**: Non-browser clients (like Postman, cURL, or mobile apps) are **not** affected by CORS and can still access the API normally.

## 🧪 Development Scripts

- `npm run dev`: Starts the server with `ts-node-dev` for hot-reloading.
- `npm run build`: Compiles TypeScript to production-ready JavaScript in the `/dist` folder.
- `npm start`: Runs the compiled production build.
```
