import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import '../App.css';

const MapPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    return (
        <div>Map Page works!</div>
    )
}
export default MapPage;