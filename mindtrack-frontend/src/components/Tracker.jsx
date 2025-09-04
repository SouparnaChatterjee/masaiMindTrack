
import React, { useState } from 'react';

const Tracker = () => {
    const [studyHours, setStudyHours] = useState('');
    const [breakTime, setBreakTime] = useState('');
    const [sleep, setSleep] = useState('');
    const [stressLevel, setStressLevel] = useState('');
    const [focus, setFocus] = useState('');
    const [reflection, setReflection] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ studyHours, breakTime, sleep, stressLevel, focus, reflection });
        alert('Entry logged in console!');
    }

    return (
        <div>
            <h2>Daily Study Tracker</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder='Study Hours' value={studyHours} onChange={e => setStudyHours(e.target.value)} />
                <input placeholder='Break Time' value={breakTime} onChange={e => setBreakTime(e.target.value)} />
                <input placeholder='Sleep Hours' value={sleep} onChange={e => setSleep(e.target.value)} />
                <input placeholder='Stress Level' value={stressLevel} onChange={e => setStressLevel(e.target.value)} />
                <input placeholder='Focus Level' value={focus} onChange={e => setFocus(e.target.value)} />
                <textarea placeholder='Reflection' value={reflection} onChange={e => setReflection(e.target.value)}></textarea>
                <button type='submit'>Log Entry</button>
            </form>
        </div>
    );
}

export default Tracker;

