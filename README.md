# 🎬 Movie Management Dashboard & API

A premium full-stack movie management system featuring a high-performance Express backend with Drizzle ORM and a stunning React frontend powered by Vite and Tailwind CSS.

![Preview](./movie_dashboard_preview.png)

## ✨ Features

- **Stunning Dashboard**: Interactive charts and KPIs for movie analytics.
- **Advanced Table**: Sortable, filterable, and draggable movie lists using TanStack Table and dnd-kit.
- **Full CRUD**: Complete movie management (Create, Read, Update, Delete).
- **Responsive Design**: Fully responsive UI with a sleek dark mode theme.
- **Real-time Analytics**: Visualized data using Recharts (Bar Charts, Pie Charts).
- **RESTful API**: Robust backend architecture with clean routing and PostgreSQL database.

## 🚀 Tech Stack

### Frontend

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: Radix UI + Shadcn UI
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Tables**: [TanStack Table](https://tanstack.com/table)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express](https://expressjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **Utilities**: Nodemon, Cors, Dotenv

---

## 🛠️ Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn
- PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/andri-creative/api-movies.git
cd api-movies
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5050
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/api_movie
NODE_ENV=development
RAPIDAPI_KEY=your_key_here
```

Run database migrations:

```bash
npm run db:push
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory:

```bash
cd fe
npm install
```

Start the frontend:

```bash
npm run dev
```

---

## 📁 Project Structure

```text
api/
├── backend/            # Express Backend
│   ├── src/            # Source code
│   └── drizzle/        # Database migrations
├── fe/                 # React Frontend (Vite)
│   ├── src/            # Source code
│   │   ├── components/ # UI Components
│   │   ├── hooks/      # Custom React Hooks
│   │   └── service/    # API Services
│   └── public/         # Static assets
└── README.md           # Documentation
```

## 📝 License

This project is licensed under the [ISC License](LICENSE).

---

Developed with ❤️ by [Andri Creative](https://github.com/andri-creative)
