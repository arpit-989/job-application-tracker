
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Applied');

const [applications, setApplications] = useState(() => {
  const savedApplications = localStorage.getItem('applications');

  return savedApplications
    ? JSON.parse(savedApplications)
    : [];
});
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
const [filterStatus, setFilterStatus] = useState('All');
useEffect(() => {
  localStorage.setItem(
    'applications',
    JSON.stringify(applications)
  );
}, [applications]);
function handleSubmit(e) {
  e.preventDefault();

  if (editId !== null) {

    const updatedApplications = applications.map((app) => {
      if (app.id === editId) {
        return {
          ...app,
          company: company,
          role: role,
          location: location,
          date: date,
          status: status
        };
      }

      return app;
    });

    setApplications(updatedApplications);
    setEditId(null);

  } else {

    const newApplication = {
      id: Date.now(),
      company: company,
      role: role,
      location: location,
      date: date,
      status: status
    };

    setApplications([...applications, newApplication]);
  }

  setCompany('');
  setRole('');
  setLocation('');
  setDate('');
  setStatus('Applied');
}
  function handleEdit(app) {
  setEditId(app.id);

  setCompany(app.company);
  setRole(app.role);
  setLocation(app.location);
  setDate(app.date);
  setStatus(app.status);
}

  return (
    <div className="container">

      <h1>Job Application Tracker</h1>
      <p className="subtitle">
        Track and manage your job applications easily.
      </p>

      <div className="dashboard">

        <div className="card">
          <h3>Total Applications</h3>
          <h2>{applications.length}</h2>
        </div>

        <div className="card">
          <h3>Applied</h3>
          <h2>{applications.filter(app => app.status === 'Applied').length}</h2>
        </div>

        <div className="card">
          <h3>Interviews</h3>
          <h2>{applications.filter(app => app.status === 'Interview').length}</h2>
        </div>

        <div className="card">
          <h3>Selected</h3>
          <h2>{applications.filter(app => app.status === 'Selected').length}</h2>
        </div>
        <div className="card">
  <h3>Rejected</h3>
  <h2>{applications.filter(app => app.status === 'Rejected').length}</h2>
</div>

      </div>

      <div className="form-container">

        <h2>Add New Application</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

        <button type="submit">
  {editId !== null ? 'Update Application' : 'Add Application'}
</button>

        </form>

      </div>

      <div className="form-container">
        <h2>My Applications</h2>
<div className="search-filter">

  <input
    type="text"
    placeholder="Search company or role..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option value="All">All Applications</option>
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>

</div>

       {applications
  .filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  })
  .map((app) => (
       <div className="application-card" key={app.id}>
            <h3>{app.company}</h3>
            <p>{app.role}</p>
            <p>{app.location}</p>
            <p>{app.date}</p>
  <span className={`status-badge ${app.status.toLowerCase()}`}>
  {app.status}
</span>

<button onClick={() => handleEdit(app)}>
  Edit
</button>

<button
  onClick={() => {
    setApplications(
      applications.filter((item) => item.id !== app.id)
    );
  }}
>
  Delete
</button>

<hr />
          </div>
        ))}

      </div>

    </div>
  );
}

export default App;
