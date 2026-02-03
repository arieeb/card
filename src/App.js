import React from 'react';
import './style.css';
import Header from './components/Header/Header';
import Profile from './components/profile/Profile';
import Card from './components/Card/Card';

export default function App() {
  return (
    <div className="app">
      <Card>
        <Header />
        <div className="divider"></div>
        <Profile />
        <div className="divider divider-bottom"></div>
      </Card>
    </div>
  );
}
