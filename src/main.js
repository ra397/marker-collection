import './style.css'
import { MarkerCollection } from "./MarkerCollection.js";

const CONUS_BOUNDS = {
    minLat: 24.5,   // South Florida
    maxLat: 49.5,   // Northern border
    minLng: -125.0, // West Coast
    maxLng: -66.9,  // East Coast
};

function generateLatLngs(count = 10000) {
    const points = [];

    for (let i = 0; i < count; i++) {
        const lat =
            CONUS_BOUNDS.minLat +
            Math.random() * (CONUS_BOUNDS.maxLat - CONUS_BOUNDS.minLat);

        const lng =
            CONUS_BOUNDS.minLng +
            Math.random() * (CONUS_BOUNDS.maxLng - CONUS_BOUNDS.minLng);

        points.push({ lat, lng });
    }

    return points;
}

function getMarkerSizeForZoom(zoom) {
    if (zoom <= 6) return 2.5;
    if (zoom <= 8) return 3.5;
    if (zoom <= 10) return 4.5;
    return 5;
}

// usage
const points = generateLatLngs(10000);

let id = 0;

document.addEventListener('DOMContentLoaded', () => {
    globalThis.map = new google.maps.Map(document.getElementById("map"), {
        center: {lat: 39.5, lng: -98.35},
        zoom: 5,
        minZoom: 5,
        maxZoom: 12,
    });

    const myCollection = new MarkerCollection(map);

    points.forEach((point, i) => {
        const markerObj = myCollection.add(point.lat, point.lng, {
            id: ++id,
        });

        markerObj.marker.addListener('click', () => {
            console.log('Clicked:', markerObj.properties.id);
        });
    });

    map.addListener('zoom_changed', () => {
        const zoom = map.getZoom();
        const newSize = getMarkerSizeForZoom(zoom);
        myCollection.setSize(newSize);
    });

    globalThis.myCollection = myCollection;
});