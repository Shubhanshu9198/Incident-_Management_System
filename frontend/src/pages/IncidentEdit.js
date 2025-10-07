import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createIncident, fetchIncident, updateIncident } from '../api';

const IncidentEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = !id;

    const [formData, setFormData] = useState({
        details: '',
        priority: 'Medium',
        status: 'Open'
    });
    const [isClosed, setIsClosed] = useState(false);


    useEffect(() => {
        if (!isNew) {
            const getIncident = async () => {
                try {
                    const { data } = await fetchIncident(id);
                    setFormData({
                        details: data.details,
                        priority: data.priority,
                        status: data.status,
                    });
                    if (data.status === 'Closed') {
                        setIsClosed(true);
                    }
                } catch (error) {
                    console.error('Failed to fetch incident', error);
                    navigate('/'); 
                }
            };
            getIncident();
        }
    }, [id, isNew, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(isClosed) {
            alert("Cannot edit a closed incident.");
            return;
        }

        try {
            if (isNew) {
                await createIncident(formData);
            } else {
                await updateIncident(id, formData);
            }
            navigate('/');
        } catch (error) {
            alert(error.response.data.message || 'Failed to save incident');
            console.error(error);
        }
    };

    return (
        <div className="form-container">
            <h1>{isNew ? 'Create Incident' : 'Edit Incident'}</h1>
            {isClosed && <p style={{color: 'red', textAlign: 'center'}}>This incident is closed and cannot be edited.</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Incident Details</label>
                    <textarea 
                        name="details" 
                        value={formData.details} 
                        onChange={handleChange} 
                        required 
                        rows="5"
                        disabled={isClosed}
                    />
                </div>
                <div className="form-group">
                    <label>Priority</label>
                    <select name="priority" value={formData.priority} onChange={handleChange} disabled={isClosed}>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
                {!isNew && (
                    <div className="form-group">
                        <label>Status</label>
                        <select name="status" value={formData.status} onChange={handleChange} disabled={isClosed}>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                )}
                <button type="submit" className="btn btn-primary btn-block" disabled={isClosed}>
                    {isNew ? 'Create' : 'Update'} Incident
                </button>
            </form>
        </div>
    );
};

export default IncidentEdit;