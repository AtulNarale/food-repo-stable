import React, { useContext } from 'react';
import './ExploreMenu.css';
import { StoreContext } from '../../context/StoreContext.jsx';

const ExploreMenu = ({ category, setCategory }) => {
  const { categories } = useContext(StoreContext);
  
  const menuRef = React.useRef(null);

  const scrollLeft = () => {
    if (menuRef.current) {
      menuRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (menuRef.current) {
      menuRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  // Add "All" category at the beginning
  const allCategories = [{ id: 'all', name: 'All', icon: null }, ...(categories || [])];

  return (
    <div className='explore-menu position-relative'>
      <h1 className='d-flex align-items-center justify-content-between'>
        Explore Our Menu
        {allCategories.length > 5 && (
          <div className='d-flex'>
            <i className='bi bi-arrow-left-circle scroll-icon' onClick={scrollLeft}></i>
            <i className='bi bi-arrow-right-circle scroll-icon' onClick={scrollRight}></i>
          </div>
        )}
      </h1>

      <p>Explore curated lists of dishes from our top categories</p>

      <div className='d-flex justify-content-between gap-4 overflow-auto explore-menu-list' ref={menuRef}>
        {allCategories.map((item, index) => {
          const isActive = category === item.name || (item.name === 'All' && category === 'All');
          
          return (
            <div
              key={item.id || index}
              className='text-center explore-menu-list-item'
              onClick={() => setCategory(item.name === 'All' ? 'All' : item.name)}
              style={{ cursor: 'pointer' }}
            >
              <div
                className={isActive ? 'rounded-circle active' : 'rounded-circle'}
                style={{ 
                  width: '150px', 
                  height: '150px',
                  padding: '5px',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isActive ? '4px solid tomato' : '2px solid #dee2e6',
                  overflow: 'hidden'
                }}
              >
                {item.icon ? (
                  <img
                    src={item.icon}
                    alt={item.name}
                    style={{ 
                      objectFit: 'cover',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%'
                    }}
                  />
                ) : item.name === 'All' ? (
                  <div className="d-flex flex-column justify-content-center align-items-center h-100">
                    <i className="bi bi-grid-3x3-gap text-primary" style={{ fontSize: '3rem' }}></i>
                  </div>
                ) : (
                  <div className="d-flex flex-column justify-content-center align-items-center h-100">
                    <i className="bi bi-tag text-secondary" style={{ fontSize: '3rem' }}></i>
                    <small className="mt-2">{item.name}</small>
                  </div>
                )}
              </div>
              <p className='mt-3 fw-bold'>{item.name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;