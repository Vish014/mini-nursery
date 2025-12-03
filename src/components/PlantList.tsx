import type { Plant } from '../types';

interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
}

const PlantList = ({ plants, selectedId, onSelect }: PlantListProps) => {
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

  return (
    <div className="list-group">
      {plants.length === 0 ? (
        <div className="list-group-item text-center text-muted">
          No plants found
        </div>
      ) : (
        plants.map((plant) => (
          <div
            key={plant.id}
            className={`list-group-item list-group-item-action ${
              selectedId === plant.id ? 'active' : ''
            }`}
            onClick={() => onSelect(plant)}
            style={{ cursor: 'pointer' }}
          >
            <div className="d-flex w-100 justify-content-between align-items-start">
              <div>
                <h6 className="mb-1">{plant.name}</h6>
                {plant.scientific && (
                  <small className="text-muted fst-italic">{plant.scientific}</small>
                )}
              </div>
              <div>
                <span className={`badge ${getDifficultyBadgeClass(plant.difficulty)} me-1`}>
                  {plant.difficulty}
                </span>
                {plant.rarity && (
                  <span className={`badge ${getRarityBadgeClass(plant.rarity)}`}>
                    {plant.rarity}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PlantList;