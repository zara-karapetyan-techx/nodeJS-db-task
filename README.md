# Hotel Management API — Layered Architecture (Node.js + Express)

Express API for hotel **guests**, **rooms**, and **bookings** with a clean  
**Middleware → Controller → Service → Repository** design and a JSON file store.

---

## Stack & Reading

- Node.js + Express
- Dev runner: `nodemon`
- File-backed store: `/db.json`

---

## Prerequisites

- Node.js (v16+ recommended)
- npm

---

## Health check

curl http://localhost:3000/

# { "status": "ok" }

---

## Project Structure

src/
app.js
routes/ (guests.routes.js, rooms.routes.js, bookings.routes.js)
controllers/ services/ repositories/
middleware/ models/ utils/
db.json

---

## Data Models

### Guest

{
"guest_id": 1,
"first_name": "Anna",
"last_name": "Mkrtchyan",
"email": "anna@hotel.test",
"phone": "+37477123456",
"room_n": 101,
"cleaned_at": "2025-09-10T08:15:00Z"
}

### Room(status:availabe|occupied|mainenance)

{
"room_id": 1,
"room_number": 101,
"floor": 1,
"status": "occupied"
}

### Booking(status:reserved|checked_in|checked_out|canceled)

{
"booking_id": 1,
"guest_id": 1,
"room_id": 2,
"check_in_date": "2025-09-18",
"check_out_date": "2025-09-20",
"num_guests": 2,
"status": "reserved"
}

---

## Endpoints

Guests (/api/guests)

GET /api/guests · GET /api/guests/:id

POST /api/guests · PATCH /api/guests/:id · DELETE /api/guests/:id

Rooms (/api/rooms)

GET /api/rooms · GET /api/rooms/:id

POST /api/rooms · PATCH /api/rooms/:id · DELETE /api/rooms/:id

Bookings (/api/bookings)

GET /api/bookings · GET /api/bookings/:id

POST /api/bookings · PATCH /api/bookings/:id · DELETE /api/bookings/:id

---

## Validation & Rules

Guests (POST): first_name, last_name, email required → 400 on missing.

Rooms (POST/PATCH): room_number, floor, status required; status in available|occupied|maintenance → 400 on invalid.

Bookings (POST/PATCH):

Required on POST: guest_id, room_id, check_in_date, check_out_date, num_guests

num_guests > 0; dates must be ISO-like and check_out_date > check_in_date → 400

guest_id/room_id must exist → 400

No overlapping active bookings for same room → 409 Conflict

Status transitions: reserved → checked_in|canceled, checked_in → checked_out; others invalid → 409

Not Found: unknown IDs → 404

---

## Setup & Run

```bash
npm install
npm run dev
# Server: http://localhost:3000


```
