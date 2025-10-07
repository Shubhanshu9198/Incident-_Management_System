import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchIncident } from '../api';

const IncidentView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [incident, setIncident] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getIncident = async () => {
            try {
                const { data } = await fetchIncident(id);
                setIncident(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch incident', error);
                navigate('/');
            }
        };
        getIncident();
    }, [id, navigate]);

    if(loading) return <p>Loading...</p>
    if(!incident) return <p>Incident not found.</p>

    return (
        <div className="form-container" style={{maxWidth: '700px'}}>
             <h1>Incident Details</h1>
             <h3>ID: {incident.incidentId}</h3>
             <p><strong>Reporter:</strong> {incident.reporterName}</p>
             <p><strong>Reported On:</strong> {new Date(incident.reportedDateTime).toLocaleString()}</p>
             <p><strong>Priority:</strong> <span className={`priority-${incident.priority}`}>{incident.priority}</span></p>
             <p><strong>Status:</strong> <span className={`status-badge status-${incident.status.replace(' ', '-')}`}>{incident.status}</span></p>
             <div style={{marginTop: '1rem', padding: '1rem', background: '#f9f9f9', border: '1px solid #eee', borderRadius: '5px'}}>
                <strong>Details:</strong>
                <p>{incident.details}</p>
             </div>

             {incident.status !== 'Closed' && (
                <Link to={`/incident/${id}/edit`} className="btn btn-primary" style={{marginTop: '2rem'}}>
                    Edit Incident
                </Link>
             )}
        </div>
    )
}

export default IncidentView;