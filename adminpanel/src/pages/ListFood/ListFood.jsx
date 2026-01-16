import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import './ListFood.css';
import { deleteFood, getFoodList, getFoodImage } from '../../services/foodServiceOptimized';

const ListFood = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState({});

  const fetchList = async () => {
    setLoading(true);
    try {
      const data = await getFoodList();
      setList(data);
      
      // Preload first few images
      const firstFew = data.slice(0, 5);
      const imagePromises = firstFew.map(item => 
        getFoodImage(item.id).then(image => ({ id: item.id, image }))
      );
      
      const images = await Promise.all(imagePromises);
      const imageMap = {};
      images.forEach(({ id, image }) => {
        if (image) imageMap[id] = image;
      });
      setLoadedImages(imageMap);
    } catch (error) {
      toast.error('Error while fetching food list');
    } finally {
      setLoading(false);
    }
  };

  const loadImage = async (id) => {
    if (!loadedImages[id]) {
      try {
        const image = await getFoodImage(id);
        setLoadedImages(prev => ({ ...prev, [id]: image }));
      } catch (error) {
        console.error('Error loading image:', error);
      }
    }
  };

  const removeFood = async (id) => {
    try {
      const success = await deleteFood(id);
      if (success) {
        toast.success('Food item deleted successfully');
        setList(prev => prev.filter(item => item.id !== id));
        setLoadedImages(prev => {
          const newLoaded = { ...prev };
          delete newLoaded[id];
          return newLoaded;
        });
      }
    } catch (error) {
      toast.error('Error while deleting food item');
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  if (loading) {
    return (
      <div className="py-5 row justify-content-center">
        <div className="col-11 card">
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={item.id || index}>
                <td>
                  {loadedImages[item.id] ? (
                    <img 
                      src={loadedImages[item.id]} 
                      alt={item.name} 
                      height={48} 
                      width={48}
                      className="rounded"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkgMTJINU0xMiA1bC03IDcgNyA3IiBzdHJva2U9IiM2NjYiIHN0cm9rZVdpZHRoPSIyIiBzdHJva2VsaW5lY2FwPSJyb3VuZCIgc3Ryb2tlbGluZWpvaW49InJvdW5kIi8+PC9zdmc+';
                      }}
                    />
                  ) : (
                    <div 
                      style={{ 
                        width: 48, 
                        height: 48, 
                        backgroundColor: '#f0f0f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        borderRadius: '4px'
                      }}
                      onClick={() => loadImage(item.id)}
                      title="Click to load image"
                    >
                      <i className="bi bi-image text-secondary"></i>
                    </div>
                  )}
                </td>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.category}</td>
                <td>₹{item.price}</td>
                <td className="text-danger">
                  <i 
                    className="bi bi-x-circle-fill" 
                    onClick={() => removeFood(item.id)}
                    style={{ cursor: 'pointer' }}
                    title="Delete item"
                  ></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted">No food items found. Add some food items to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListFood;