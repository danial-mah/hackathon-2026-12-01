"use client";

import { useEffect, useRef } from "react";

// Mappa dei centri con Leaflet + OpenStreetMap (gratuito, senza chiavi).
export default function SitesMap({ home, points }) {
  const ref = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;

      if (!mapRef.current) {
        mapRef.current = L.map(ref.current, { scrollWheelZoom: false });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap",
        }).addTo(mapRef.current);
      }
      const map = mapRef.current;
      map.eachLayer((layer) => {
        if (!(layer instanceof L.TileLayer)) map.removeLayer(layer);
      });

      const bounds = [];
      if (home) {
        L.circleMarker([home.lat, home.lon], {
          radius: 11, color: "#c0392b", fillColor: "#e74c3c", fillOpacity: 0.9, weight: 3,
        })
          .bindPopup(`<b>Punto di partenza</b><br/>${home.city}`)
          .addTo(map);
        bounds.push([home.lat, home.lon]);
      }
      points.forEach((p) => {
        L.circleMarker([p.lat, p.lon], {
          radius: 8, color: "#1f5f8b", fillColor: "#3d8bc2", fillOpacity: 0.85, weight: 2,
        })
          .bindPopup(`<b>${escapeHtml(p.facility)}</b><br/>${escapeHtml(p.city)}<br/>${p.km} km · ${escapeHtml(p.title)}`)
          .addTo(map);
        bounds.push([p.lat, p.lon]);
      });
      if (bounds.length > 1) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 9 });
      else if (bounds.length === 1) map.setView(bounds[0], 8);
      else map.setView([42.5, 12.5], 5);
    })();
    return () => {
      cancelled = true;
    };
  }, [home, points]);

  useEffect(() => () => {
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
  }, []);

  return <div id="map" ref={ref} role="region" aria-label="Mappa dei centri che partecipano agli studi" />;
}

function escapeHtml(s = "") {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
