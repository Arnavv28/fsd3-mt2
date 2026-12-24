
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000";

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState("");

  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    category: "Workshop",
    venue: "",
    eventDate: "",
    maxParticipants: "",
  });

  const [studentForm, setStudentForm] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: "",
  });

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${API_URL}/api/events`);
      const data = await response.json();
      if (response.ok) setEvents(data);
    } catch (error) {
      setMessage("Unable to load events.");
    }
  };

  const fetchRegistrations = async () => {
    try {
      const response = await fetch(`${API_URL}/api/registrations`);
      const data = await response.json();
      if (response.ok) setRegistrations(data);
    } catch (error) {
      setMessage("Unable to load registrations.");
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  const handleEventChange = (e) => {
    setEventForm({ ...eventForm, [e.target.name]: e.target.value });
  };

  const handleStudentChange = (e) => {
    setStudentForm({ ...studentForm, [e.target.name]: e.target.value });
  };

  const addEvent = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage("Event added successfully!");
      setEventForm({
        title: "",
        description: "",
        category: "Workshop",
        venue: "",
        eventDate: "",
        maxParticipants: "",
      });
      fetchEvents();
    } catch (error) {
      setMessage(error.message || "Unable to add event.");
    }
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      const response = await fetch(`${API_URL}/api/events/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage("Event deleted successfully!");
      fetchEvents();
      fetchRegistrations();
    } catch (error) {
      setMessage(error.message || "Unable to delete event.");
    }
  };

  const registerStudent = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage("Student registered successfully!");
      setStudentForm({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: "",
      });

      fetchRegistrations();
    } catch (error) {
      setMessage(error.message || "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-blue-800 px-6 py-10 text-center text-white shadow-lg">
        <h1 className="text-3xl font-bold md:text-4xl">
          Campus Event Registration System
        </h1>
        <p className="mt-3 text-blue-100">
          Manage campus events and student registrations
        </p>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-10">
        <section>
          <h2 className="mb-5 text-2xl font-bold">Dashboard</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-7 shadow">
              <h3 className="font-semibold text-slate-500">Total Events</h3>
              <p className="mt-3 text-4xl font-bold text-blue-700">{events.length}</p>
            </div>
            <div className="rounded-xl bg-white p-7 shadow">
              <h3 className="font-semibold text-slate-500">Total Registrations</h3>
              <p className="mt-3 text-4xl font-bold text-green-600">
                {registrations.length}
              </p>
            </div>
          </div>
        </section>

        {message && (
          <p className="rounded-lg bg-blue-100 p-3 text-blue-800">{message}</p>
        )}

        <section className="rounded-xl bg-white p-7 shadow">
          <h2 className="mb-5 text-2xl font-bold text-blue-800">Manage Events</h2>

          <form onSubmit={addEvent} className="grid gap-4 md:grid-cols-2">
            <input name="title" value={eventForm.title} onChange={handleEventChange}
              placeholder="Event Title" required className="rounded-lg border p-3" />

            <select name="category" value={eventForm.category} onChange={handleEventChange}
              className="rounded-lg border p-3">
              <option>Workshop</option>
              <option>Seminar</option>
              <option>Hackathon</option>
              <option>Competition</option>
            </select>

            <input name="venue" value={eventForm.venue} onChange={handleEventChange}
              placeholder="Venue" required className="rounded-lg border p-3" />

            <input type="datetime-local" name="eventDate" value={eventForm.eventDate}
              onChange={handleEventChange} required className="rounded-lg border p-3" />

            <input type="number" name="maxParticipants" value={eventForm.maxParticipants}
              onChange={handleEventChange} placeholder="Maximum Participants"
              min="1" required className="rounded-lg border p-3" />

            <textarea name="description" value={eventForm.description}
              onChange={handleEventChange} placeholder="Event Description"
              required className="rounded-lg border p-3 md:col-span-2" />

            <button type="submit"
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 md:col-span-2">
              Add Event
            </button>
          </form>

          <h3 className="mb-4 mt-8 text-xl font-bold">Available Events</h3>

          <div className="grid gap-4 md:grid-cols-2">
            {events.map((event) => (
              <div key={event._id} className="rounded-lg border p-5">
                <h4 className="text-lg font-bold">{event.title}</h4>
                <p className="mt-2 text-slate-600">{event.description}</p>
                <p>Category: {event.category}</p>
                <p>Venue: {event.venue}</p>
                <p>Date: {new Date(event.eventDate).toLocaleString()}</p>
                <p>Maximum Participants: {event.maxParticipants}</p>

                <button onClick={() => deleteEvent(event._id)}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700">
                  Delete Event
                </button>
              </div>
            ))}
          </div>

          {events.length === 0 && <p>No events available.</p>}
        </section>

        <section className="rounded-xl bg-white p-7 shadow">
          <h2 className="mb-5 text-2xl font-bold text-blue-800">Student Registration</h2>

          {events.length === 0 ? (
            <p className="text-slate-500">Please add an event before registering.</p>
          ) : (
            <form onSubmit={registerStudent} className="grid gap-4 md:grid-cols-2">
              <input name="studentName" value={studentForm.studentName}
                onChange={handleStudentChange} placeholder="Student Name"
                required className="rounded-lg border p-3" />

              <input name="rollNumber" value={studentForm.rollNumber}
                onChange={handleStudentChange} placeholder="Roll Number"
                required className="rounded-lg border p-3" />

              <input type="email" name="email" value={studentForm.email}
                onChange={handleStudentChange} placeholder="Email Address"
                required className="rounded-lg border p-3" />

              <input name="department" value={studentForm.department}
                onChange={handleStudentChange} placeholder="Department"
                required className="rounded-lg border p-3" />

              <select name="eventId" value={studentForm.eventId}
                onChange={handleStudentChange} required
                className="rounded-lg border p-3 md:col-span-2">
                <option value="">Select an Event</option>
                {events.map((event) => (
                  <option key={event._id} value={event._id}>
                    {event.title}
                  </option>
                ))}
              </select>

              <button type="submit"
                className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 md:col-span-2">
                Register Student
              </button>
            </form>
          )}
        </section>

        <section className="rounded-xl bg-white p-7 shadow">
          <h2 className="mb-5 text-2xl font-bold text-blue-800">View Registrations</h2>
          <p className="mb-4">Total registrations: {registrations.length}</p>

          <div className="space-y-3">
            {registrations.map((registration) => (
              <div key={registration._id} className="rounded-lg border p-4">
                <h3 className="font-bold">{registration.studentName}</h3>
                <p>Roll Number: {registration.rollNumber}</p>
                <p>Email: {registration.email}</p>
                <p>Department: {registration.department}</p>
                <p>Event: {registration.eventId?.title || "Event unavailable"}</p>
              </div>
            ))}
          </div>

          {registrations.length === 0 && <p>No registrations yet.</p>}
        </section>
      </main>

      <footer className="bg-slate-900 px-5 py-6 text-center text-white">
        <p>Campus Event Registration System</p>
        <p className="mt-2 text-sm text-slate-400">
          Developed by Arnav Chauhan | Roll No:2500320100283
        </p>
      </footer>
    </div>
  );
}

export default App;
