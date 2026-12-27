# GetMyServ - Service Providers

A full-stack service provider directory developed
for the GetMyServ Full-Stack Developer Intern
technical assessment.

## Features

- Display 10 sample service providers
- Real-time, case-insensitive name search
- Category-based filtering
- Combined search and category filtering
- Dynamic provider count
- Responsive card-based layout
- Loading, error and empty-result states

## Technology Stack

- Frontend: React, Vite, CSS
- Backend: Node.js, Express.js
- Data: JSON sample dataset
- SQL: Aggregation using COUNT and GROUP BY
- API Testing: Postman
- Version Control: Git and GitHub

## Project Structure

- frontend/ - React user interface
- backend/ - Express API and sample data
- sql/ - SQL setup and aggregation query
- testing/ - Manual test cases and bug report
- screenshots/ - Testing evidence

## How to Run

### Prerequisites

- Node.js
- npm

### Start the Backend

```bash
cd backend
npm install
node server.js
```

Backend URL: http://localhost:5000

### Start the Frontend

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/providers | Returns 10 sample providers |

The API returns provider ID, name, category and city
in JSON format.

## SQL Query

Execute sql/setup.sql in a sample database first,
followed by sql/query.sql.

Expected results:

| City | Provider Count |
|---|---:|
| Dubai | 4 |
| Abu Dhabi | 3 |
| Sharjah | 3 |

SQL is demonstrated independently of the JSON-based API.

## Testing

- Five manual functional test cases passed.
- Valid API endpoint returned HTTP 200.
- Invalid API endpoint returned HTTP 404.
- SQL aggregation results were verified.
- A search whitespace bug was identified and documented.

Detailed reports are available in the testing folder.

## Sample Data

All provider records are fictional and used only
for this technical assessment.

## AI Usage Disclosure

ChatGPT was used for technical guidance, concept
explanations, sample data generation, frontend code,
CSS styling, SQL queries, debugging and documentation.

I worked through the implementation and performed
manual testing and API verification.

## Author

Pranav S

B.Tech Computer Science and Engineering (AI & ML)
