import React, { useContext } from 'react'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { StoreContext } from '../../context/StoreContext';

const ExploreFood = () => {
  const [category, setCategory] = React.useState('All');
  const [searchText, setSearchText] = React.useState('');
  const { categories } = useContext(StoreContext);

  return (
    <>
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-md-8'>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className='input-group mb-3'>
                <select 
                  className='form-select mt-2' 
                  style={{ 'maxWidth': '150px' }}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="All">All</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="form-control mt-2"
                  placeholder="Search your favourite Food Items..."
                  onChange={(e) => setSearchText(e.target.value)}
                  value={searchText}
                />
                <button className='btn btn-primary mt-2' type='submit'>
                  <i className='bi bi-search'></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <FoodDisplay  category={category} searchText={searchText}/>
    </>
  )
}

export default ExploreFood;