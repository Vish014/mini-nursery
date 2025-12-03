import { useState } from 'react';
import type { Plant } from '../types';

interface PlantFormProps {
  onAdd: (plant: Omit<Plant, 'id'>) => void;
}

const PlantForm = ({ onAdd }: PlantFormProps) => {
  const [name, setName] = useState('');
  const [scientific, setScientific] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [light, setLight] = useState<'Low' | 'Medium' | 'Bright'>('Low');
  const [water, setWater] = useState<'Low' | 'Moderate' | 'Frequent'>('Low');
  const [rarity, setRarity] = useState<'Common' | 'Uncommon' | 'Rare'>('Common');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please provide a plant name');
      return;
    }

    const newPlant: Omit<Plant, 'id'> = {
      name: name.trim(),
      scientific: scientific.trim() || undefined,
      difficulty,
      light,
      water,
      rarity,
      description: description.trim()
    };

    onAdd(newPlant);
    handleClear();
  };

  const handleClear = () => {
    setName('');
    setScientific('');
    setDifficulty('Easy');
    setLight('Low');
    setWater('Low');
    setRarity('Common');
    setDescription('');
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-header bg-light">
        <h5 className="mb-0">Add New Plant</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="plantName" className="form-label">
                Plant name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="plantName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter plant name"
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="scientificName" className="form-label">
                Scientific name
              </label>
              <input
                type="text"
                className="form-control"
                id="scientificName"
                value={scientific}
                onChange={(e) => setScientific(e.target.value)}
                placeholder="Enter scientific name"
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <label htmlFor="difficulty" className="form-label">
                Difficulty
              </label>
              <select
                className="form-select"
                id="difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'Easy' | 'Medium' | 'Hard')}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="col-md-4">
              <label htmlFor="light" className="form-label">
                Light
              </label>
              <select
                className="form-select"
                id="light"
                value={light}
                onChange={(e) => setLight(e.target.value as 'Low' | 'Medium' | 'Bright')}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="Bright">Bright</option>
              </select>
            </div>
            <div className="col-md-4">
              <label htmlFor="water" className="form-label">
                Water
              </label>
              <select
                className="form-select"
                id="water"
                value={water}
                onChange={(e) => setWater(e.target.value as 'Low' | 'Moderate' | 'Frequent')}
              >
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="Frequent">Frequent</option>
              </select>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-12">
              <label htmlFor="rarity" className="form-label">
                Rarity
              </label>
              <select
                className="form-select"
                id="rarity"
                value={rarity}
                onChange={(e) => setRarity(e.target.value as 'Common' | 'Uncommon' | 'Rare')}
              >
                <option value="Common">Common</option>
                <option value="Uncommon">Uncommon</option>
                <option value="Rare">Rare</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Short description
            </label>
            <textarea
              className="form-control"
              id="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter plant description"
            ></textarea>
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              Add Plant
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlantForm;