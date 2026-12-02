# EduLearn LMS — E-Learning Management System

A React-based learning management frontend with dedicated Student, Teacher and Admin portals. EduLearn demonstrates role-aware navigation, course and chapter management, shared application state and browser-based persistence using seeded demo data.

**Status:** Frontend demonstration. No backend, database server or production authentication is implemented.

## Features

| Feature | Student | Teacher | Admin |
| --- | --- | --- | --- |
| Demo sign-in and sign-out | Yes | Yes | Yes |
| Role-specific dashboard | Yes | Yes | Yes |
| Browse courses | Enrolled | Assigned | All |
| Read lessons and navigate chapters | Yes | Yes | Yes |
| Add chapters | No | Assigned courses | All courses |
| Create courses and assign teachers | No | No | Yes |
| View student directory | No | Assigned courses | All students |
| View teacher directory | No | No | Yes |

Dashboard statistic cards display course counts and, depending on role, student and teacher counts. The current repository does not contain a charting implementation.

## Technology stack

- **React and JavaScript (JSX):** component-based interface and hooks.
- **React Router DOM:** client-side routing, route parameters and role checks.
- **React Context API:** shared authentication and course state.
- **Tailwind CSS:** utility-based styling and responsive layout.
- **Lucide React:** interface icons.
- **LocalStorage:** demo session and course persistence.
- **Vite:** intended development tooling; configuration must be restored as described below.

## Architecture

```mermaid
flowchart TD
    A[main.jsx] --> B[App.jsx]
    B --> C[AuthProvider]
    C --> D[DataProvider]
    D --> E[React Router]
    E --> F[Login]
    E --> G[Role-checked portal routes]
    G --> H[Dashboard / Courses / CourseDetail / Lesson / People]
    H --> I[Shared layout and UI components]
    C --> J[Demo users]
    D --> K[Demo courses and enrollments]
    C --> L[(Browser LocalStorage)]
    D --> L
```

`AuthContext` checks demo credentials and restores the signed-in user by ID. `DataContext` filters courses according to the active role, creates courses and chapters, and persists course changes. The portal pages consume these contexts rather than calling a backend API.

## Project structure

```text
E-Learning-Management-System/
├── README.md
├── index.html
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/shared/
    │   ├── Card.jsx
    │   ├── DashboardLayout.jsx
    │   ├── Header.jsx
    │   └── Sidebar.jsx
    ├── context/
    │   ├── AuthContext.jsx
    │   └── DataContext.jsx
    ├── data/
    │   └── demoData.js
    └── pages/
        ├── Login.jsx
        └── Portal.jsx
```

## Getting started

### Prerequisites

Install Node.js 22.12+ (or a newer supported LTS release), npm and Git.

```bash
 git clone https://github.com/rohit-khola/E-Learning-Management-System.git
 cd E-Learning-Management-System
```

### Restore missing build configuration

The reviewed repository snapshot does not include `package.json`, a lockfile, or Vite/Tailwind configuration. If these files exist in your original local project, restore them instead of generating replacements. Otherwise, the following is a suggested setup using Tailwind CSS 3, matching the existing CSS directives. It has not been runtime-tested against this repository.

```bash
npm init -y
npm install react react-dom react-router-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss@3 postcss autoprefixer
npm pkg set scripts.dev="vite" scripts.build="vite build" scripts.preview="vite preview"
npx tailwindcss init -p
```

Create `vite.config.mjs`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()] });
```

Replace `tailwind.config.js` with the following suggested theme. These colors are proposed defaults, not recovered original settings.

```js
const colors = require('tailwindcss/colors');
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: colors.blue,
        background: '#f8fafc',
        'text-primary': '#1e293b',
        'text-secondary': '#475569',
        'text-muted': '#64748b',
      },
    },
  },
  plugins: [],
};
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To build the application, run `npm run build`.

## Demo walkthrough

1. Open the login page and select Student, Teacher or Admin. The interface automatically fills the corresponding demo credentials.
2. Sign in to view the role-specific dashboard and available courses.
3. As a student, open an enrolled course and navigate its chapters.
4. As a teacher, open an assigned course, add a chapter and view enrolled students.
5. As an admin, create a course, select a teacher, add chapters and view student and teacher directories.
6. Refresh the browser to check course persistence. Sign out to clear the demo session.

## Client-side routes

| Route | Purpose |
| --- | --- |
| `/login` | Demo login |
| `/:role/dashboard` | Role-specific dashboard |
| `/:role/content` | Course listing |
| `/:role/content/:courseId` | Course details and chapters |
| `/:role/content/:courseId/:chapterId` | Lesson reader |
| `/teacher/students` | Teacher's student directory |
| `/admin/users` | Student and teacher directories |

`:role` is one of `student`, `teacher` or `admin`. These are frontend routes, not REST API endpoints.

## Data and security limitations

- Demo users, enrollments and initial course content are defined in `src/data/demoData.js`.
- `edulearn-user` stores the active demo user ID; `edulearn-courses` stores course data in LocalStorage.
- Changes are local to the browser and are not synchronized across devices or users.
- Login credentials and role checks are client-side only. Do not use real credentials or confidential student data.
- Newly added chapter text is escaped before HTML rendering. Existing lesson HTML is rendered using `dangerouslySetInnerHTML`; a production implementation should sanitize untrusted HTML and enforce authorization server-side.
- User creation, enrollment editing, course deletion, progress tracking and chart analytics are not implemented in the reviewed source.

## Future improvements

- Add a Spring Boot REST API and PostgreSQL persistence.
- Implement server-side authentication and role-based authorization.
- Add enrollment management, course editing and deletion.
- Add progress tracking and analytics charts.
- Add automated component and integration tests.
- Commit build configuration, a dependency lockfile and screenshots of the running application.

## Author

Rohit Yadav — [GitHub](https://github.com/rohit-khola)
