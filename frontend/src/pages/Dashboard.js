import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchIncidents } from '../api';

const Dashboard = () => {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getIncidents = async () => {
            try {
                const { data } = await fetchIncidents();
                setIncidents(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch incidents', error);
                setLoading(false);
            }
        };
        getIncidents();
    }, []);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>My Incidents</h1>
                <Link to="/incident/new" className="btn btn-primary">Create New Incident</Link>
            </div>
            {loading ? <p>Loading...</p> : (
                <div>
                    {incidents.length > 0 ? (
                        incidents.map(incident => (
                            <div key={incident._id} className="incident-item">
                                <div>
                                    <h3>{incident.incidentId}</h3>
                                    <p>Details: {incident.details.substring(0, 50)}...</p>
                                    <p>Priority: <span className={`priority-${incident.priority}`}>{incident.priority}</span></p>
                                </div>
                                <div>
                                    <span className={`status-badge status-${incident.status.replace(' ', '-')}`}>{incident.status}</span>
                                    <Link to={`/incident/${incident._id}`} style={{marginLeft: '1rem'}}>View/Edit</Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No incidents found. Create one!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Dashboard;