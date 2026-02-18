// components/PlaceCard.tsx
import React from "react";

export interface Place {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  isRecommended?: boolean; 
}

type PlaceCardProps = {
  place: Place;
};

const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "20px",
        display: "flex",
        gap: "20px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
      }}
    >
      <img
        src={place.imageUrl}
        alt={place.name}
        style={{
          width: "220px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
          <h2 style={{ margin: 0, fontSize: "1.4rem", color: "#333" }}>
            {place.name}
          </h2>
          
          {place.isRecommended && (
            <span style={{
              backgroundColor: "#ffeb3b",
              fontSize: "0.7rem",
              padding: "2px 8px",
              borderRadius: "4px",
              fontWeight: "bold"
            }}>
            </span>
          )}
        </div>
        <p style={{ margin: 0, color: "#666", lineHeight: "1.5" }}>
          {place.description}
        </p>
      </div>
    </div>
  );
};

export default PlaceCard;