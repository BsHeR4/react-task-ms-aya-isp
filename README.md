# Task Management System — Frontend

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-7.18.7-CA4245?logo=reactrouter&logoColor=white) ![Axios](https://img.shields.io/badge/Axios-1.22.0-5A29E4?logo=axios&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-10.15.0-4B32C3?logo=eslint&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-24.23.0-5FA04E?logo=nodedotjs&logoColor=white) ![Laravel API](https://img.shields.io/badge/Backend-Laravel_REST_API-FF2D20?logo=laravel&logoColor=white)

A modern, type-safe frontend application for managing tasks, built with **React**, **TypeScript**, **React Router**, **Tailwind CSS**, and **Axios**, designed to integrate cleanly with a **Laravel REST API**.

---

## Key Highlights

- **Strict Type Safety**: Centralized domain interfaces, payload contracts, and union types in `interface/index.ts`, with TSDoc annotations across components, services, and routing.
- **Complete Authentication Lifecycle**: Sign-in (`/`) and registration (`/register`) flows with `localStorage` bearer token persistence, logout handling (`AuthService.logout()`), and route guards via `Auth` and `App` layouts.
- **Centralized HTTP & Error Normalization**: Axios instance (`apiClient`) with automatic `Authorization: Bearer` header injection and normalized `ApiError` states (`VALIDATION`, `TOO_MANY_REQUESTS`, `SERVER_ERROR`, `UNKNOWN`).
- **Task CRUD & Workflow States**: Create, view, edit, and delete tasks with support for `pending`, `in_progress`, and `done` statuses.
- **Responsive Filtering & Pagination**: `400ms` debounced search, status filtering, and metadata-driven pagination (`Pagination`) synced with backend pagination responses.

---

## Architecture Overview

- `interface/index.ts` — Shared TypeScript interfaces, type aliases, API response contracts, and error unions.
- `api/apiClient.ts` — Configured Axios client handling authentication headers and standardized error mapping.
- `services/` — `AuthService` and `TaskService` encapsulating API requests, token lifecycle, and response normalization.
- `components/` — Reusable UI building blocks (`Form`, `Input`, `Nav`, `Pagination`, `TaskItem`).
- `pages/` — Route-level views (`SignIn`, `Register`, `ListTasks`, `CreateTask`, `EditTask`, `NotFound`) and layout wrappers (`Auth`, `App`).
- `routes.tsx` & `main.tsx` — Client-side route definitions, nested route outlets, and application root mounting.

---

## Tech Stack

- **Core**: React, TypeScript
- **Routing**: React Router DOM
- **Styling & UI**: Tailwind CSS, React Icons
- **Networking**: Axios
- **Backend**: Laravel (REST API) [Project Repo](https://github.com/BsHeR4/laravel-task-ms-aya-isp)

---

## Getting Started

### 1. Clone the Repository
```
git clone https://github.com/BsHeR4/react-task-ms-aya-isp.git
cd task-ms-react
```

### 2. Install Dependencies
```
npm install
```

### 3. Start the Development Server
```
npm run dev
```

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).