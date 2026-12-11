import React, {useState, useEffect} from 'react';
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet'
import 'leaflet/styles.css';
import '../App.css';
import { turso } from '../lib/turso';
import getAdventuresCoordinatesSQL from '../sql/get_adventures_coordinates.sql?raw';


type Adventure = {
    adventure_id: number;
    city_name: string;
    latitude: number;
    longitude: number;
}

const MapPage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [adventures, setAdventures] = useState<Adventure[]>([]);

    useEffect(() => {
        fetchAdventures();
    }, []);

    const fetchAdventures = async () => {
        try {
            setLoading(true);
            const result = await turso.execute(getAdventuresCoordinatesSQL);
            setAdventures(
                result.rows.map((row) => ({
                    adventure_id: Number(row.adventure_id),
                    city_name: String(row.city_name),
                    latitude: Number(row.latitude),
                    longitude: Number(row.longitude),
                }))
            );
        } catch (error) {
            console.error("Error fetching adventures:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="collage-page">
                <h1>Adventures Map</h1>
                <p style={{ textAlign: 'center', color: 'white' }}>Loading adventures...</p>
            </div>
        );
    }

    return (
        <>
            <h1>🗺️Adventures Map</h1>
            <MapContainer center={[43.5978, -84.7675]} zoom={7} scrollWheelZoom={false} style={{ height: "calc(100vh - 40px)", width: "calc(100vw - 40px)" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[42.3223, -83.1763]}>
                    <Popup>
                        Home <br /> Dearborn, MI
                    </Popup>
                </Marker>
                {adventures.map((adventure) => (
                    <Marker key={adventure.adventure_id} position={[adventure.latitude, adventure.longitude]}>
                        <Popup>
                            Adventure ID: {adventure.adventure_id} <br />
                            City: {adventure.city_name}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </>
    )
}
export default MapPage;