# Mesto Booking System

A RESTful API for managing event venues and seat bookings built with Node.js, Express, TypeScript, and PostgreSQL.

## Overview

This application allows you to:

- Create and manage events with customizable seating arrangements
- Book seats for events
- View all bookings and events
- Update or delete events and bookings

## Tech Stack

- **Backend**: Node.js with Express.js framework
- **Language**: TypeScript
- **Database**: PostgreSQL with Sequelize ORM
- **Validation**: Joi
- **Environment Management**: dotenv

## Project Structure

```
src/
├── controller/         # Request handlers
├── db/                # Database connection
├── models/            # Database models
├── routes/            # API route definitions
├── validator/         # Request validation schemas
└── app.ts             # Application entry point
```

## API Endpoints

### Events

| Method | Endpoint     | Description          |
| ------ | ------------ | -------------------- |
| POST   | `/event`     | Create a new event   |
| GET    | `/event`     | Get all events       |
| GET    | `/event/:id` | Get a specific event |
| PATCH  | `/event/:id` | Update an event      |
| DELETE | `/event/:id` | Delete an event      |

### Bookings

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| POST   | `/bookings/reserve`     | Create a new booking   |
| GET    | `/bookings/reserve`     | Get all bookings       |
| GET    | `/bookings/reserve/:id` | Get a specific booking |
| PATCH  | `/bookings/reserve/:id` | Update a booking       |
| DELETE | `/bookings/reserve/:id` | Delete a booking       |

## Data Models

### Event

- `id`: UUID (Primary Key)
- `name`: String - Name of the event
- `total_row`: String - Letters representing rows (A, B, C...)
- `total_column`: Number - Number of columns/seats per row
- `total_seats`: Number - Total number of seats

### Booking

- `id`: UUID (Primary Key)
- `event_id`: UUID (Foreign Key to Event)
- `full_name`: String - Name of the person booking
- `count_mesto`: String - Seat identifier (format: "row,column")
- `createdAt`: Date - Booking creation timestamp

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your PostgreSQL database
4. Configure environment variables in `.env`:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=your_database_name
   DB_USER=your_username
   DB_PASS=your_password
   ```
5. Run the application:
   ```bash
   npm start
   ```

## Validation Rules

### Creating an Event

- `name`: Required string
- `total_row`: Required number (minimum 1)
- `total_column`: Required number (minimum 1)

### Creating a Booking

- `event_id`: Required string (UUID)
- `full_name`: Required string
- `count_mesto`: Required string (seat identifier)

## Example Requests

### Create Event

```json
POST /event
{
  "name": "Concert Night",
  "total_row": 5,
  "total_column": 10
}
```

### Create Booking

```json
POST /bookings/reserve
{
  "event_id": "event-uuid-here",
  "full_name": "John Doe",
  "count_mesto": "A,5"
}
```

## Features

- **Seat Management**: Automatically generates row letters based on the number of rows specified
- **Booking Validation**: Prevents double booking of the same seat
- **Capacity Tracking**: Ensures events don't exceed their seating capacity
- **Relationship Handling**: Properly manages relationships between events and bookings
