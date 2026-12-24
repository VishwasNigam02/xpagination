# Employee Data Table

A React app that loads employee data from an API and shows it in a table, 10 rows at a time. The pagination is built from scratch, without a UI library.

## Features

- **Previous** and **Next** buttons move between pages, and the current page number is shown between them.
- Previous does nothing on the first page, and Next does nothing on the last page.
- An alert appears if the data can't be loaded.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xpagination.git
cd xpagination
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` fetches all the employees once, then uses `slice` to pick the 10 rows for the current page.
- `src/components/EmployeeTable.js` shows those rows in a table.
- `src/components/Pagination.js` shows the buttons and keeps the page number between 1 and the last page.

To change how many rows appear on each page, edit `ROWS_PER_PAGE` in `src/App.js`.
