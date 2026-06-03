# Fullstack Shop Starter

A Node.js, Express, EJS, and MongoDB project with:
- User authentication (register, login, logout)
- Protected product listing page
- Search by keyword
- Filter by category and brand
- Sorting
- Pagination

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy env file:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and session secret.

4. Seed demo products:
```bash
npm run seed
```

5. Start server:
```bash
npm run dev
```

6. Open:
```bash
http://localhost:5000
```

## Folder structure

- `models/` - Mongoose models
- `controllers/` - Route handlers
- `routes/` - Express routes
- `middleware/` - Auth middleware
- `views/` - EJS templates
- `public/` - Static assets
- `seed/` - Product seed script

## Notes

- Products page is protected with session-based auth.
- No product CRUD is included.
- Pagination is server-side.
- Filters persist across pagination links.
