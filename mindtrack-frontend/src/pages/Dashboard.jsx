
import React from 'react';
import Tracker from '../components/Tracker';
import Heatmap from '../components/Heatmap';
import Notifications from '../components/Notifications';

const Dashboard = () => {
    return (
        <div>
            <h1>Student Dashboard</h1>
            <Tracker />
            <Heatmap />
            <Notifications />
        </div>
    );
}

export default Dashboard;

