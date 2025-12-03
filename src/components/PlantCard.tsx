import type { Plant } from '../types';

interface PlantCardProps {
  plant: Plant | null;
  onDelete: (id: number) => void;
}

const PlantCard = ({ plant, onDelete }: PlantCardProps) => {
  if (!plant) {
    return (
      <div className="card">
        <div className="card-body text-center text-muted">
          <p>Select a plant to view details</p>
        </div>
      </div>
    );
  }

  const getDifficultyBadgeClass = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-success";
      case "Medium": return "bg-warning text-dark";
      case "Hard": return "bg-danger";
      default: return "bg-secondary";
    }
  };

  const getRarityBadgeClass = (rarity?: string) => {
    switch (rarity) {
      case "Common": return "bg-secondary";
      case "Uncommon": return "bg-info";
      case "Rare": return "bg-primary";
      default: return "bg-secondary";
    }
  };

  const getLightIcons = (light: string) => {
    switch (light) {
      case "Low": return "☀️";
      case "Medium": return "☀️ ☀️";
      case "Bright": return "☀️ ☀️ ☀️";
      default: return "";
    }
  };

  const getWaterIcons = (water: string) => {
    switch (water) {
      case "Low": return "💧";
      case "Moderate": return "💧 💧";
      case "Frequent": return "💧 💧 💧";
      default: return "";
    }
  };

  const handleViewDetails = () => {
    alert(`Plant Details: ${plant.name}`);
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">
          {plant.name}
          {plant.scientific && (
            <small className="text-muted fst-italic d-block mt-1">
              ({plant.scientific})
            </small>
          )}
        </h5>
        <p className="card-text">{plant.description}</p>
        
        <div className="mb-3">
          <span className={`badge ${getDifficultyBadgeClass(plant.difficulty)} me-2`}>
            {plant.difficulty}
          </span>
          {plant.rarity && (
            <span className={`badge ${getRarityBadgeClass(plant.rarity)}`}>
              {plant.rarity}
            </span>
          )}
        </div>

        <div className="mb-2">
          <strong>Light:</strong> {getLightIcons(plant.light)} {plant.light}
        </div>
        <div className="mb-3">
          <strong>Water:</strong> {getWaterIcons(plant.water)} {plant.water}
        </div>

        <div className="d-flex gap-2">
          <button 
            className="btn btn-outline-primary" 
            onClick={handleViewDetails}
          >
            View Details
          </button>
          <button 
            className="btn btn-outline-danger" 
            onClick={() => onDelete(plant.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;