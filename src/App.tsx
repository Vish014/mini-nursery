import { useState, useMemo } from 'react';
import type { Plant } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './components/Banner';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';
import PeopleDropdown from './components/PeopleDropdown';

interface AppProps {
  plants: Plant[];
}

function App({ plants: initialPlants }: AppProps) {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(
    initialPlants.length > 0 ? initialPlants[0] : null
  );
  const [searchText, setSearchText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Compute filtered plants using useMemo
  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase());
      const matchesDifficulty = difficultyFilter === 'All' || plant.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  const handleAdd = (newPlant: Omit<Plant, 'id'>) => {
    const plantWithId: Plant = {
      ...newPlant,
      id: plants.length > 0 ? Math.max(...plants.map(p => p.id)) + 1 : 1
    };
    
    setPlants([...plants, plantWithId]);
    setSelectedPlant(plantWithId);
    setSuccessMessage('Plant added successfully!');
    
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to remove this plant?')) {
      setPlants(plants.filter(p => p.id !== id));
      
      if (selectedPlant?.id === id) {
        setSelectedPlant(plants.length > 1 ? plants[0] : null);
      }
      
      setSuccessMessage('Plant removed successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  const handleResetFilters = () => {
    setSearchText('');
    setDifficultyFilter('All');
  };

  return (
    <>
      <Header />
      
      <Banner>
        <h2 className="mb-2">Welcome to Your Mini Nursery</h2>
        <p className="text-muted mb-0">
          Manage your plant collection efficiently and effortlessly.
        </p>
      </Banner>

      <div className="container-fluid px-4 pb-5">
        {successMessage && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {successMessage}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setSuccessMessage(null)}
            ></button>
          </div>
        )}

        <div className="row">
          {/* Left Column */}
          <div className="col-md-4">
            {/* Search Bar */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search plants..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            {/* Plant List */}
            <PlantList
              plants={filteredPlants}
              selectedId={selectedPlant?.id || null}
              onSelect={setSelectedPlant}
            />

            {/* Difficulty Filter */}
            <div className="mt-3">
              <select
                className="form-select"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {/* Reset Filters Button */}
            <button 
              className="btn btn-secondary w-100 mt-3"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>

            {/* People Dropdown */}
            <div className="mt-3">
              <PeopleDropdown />
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-8">
            <PlantForm onAdd={handleAdd} />
            
            {selectedPlant && (
              <>
                <h5 className="mb-3">Selected Plant Details</h5>
                <PlantCard plant={selectedPlant} onDelete={handleDelete} />
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;