const UserCard = ({ user, onDelete }) => {
  return (
    <div className="user-card">
      <div className="card-header">
        <h2 className="user-name">{user.name}</h2>
        <button 
          className="delete-btn" 
          onClick={() => onDelete(user.id)}
          title="Delete user"
        >
          ✕
        </button>
      </div>
      
      <div className="card-body">
        <div className="card-item">
          <span className="label">Username:</span>
          <span className="value">{user.username}</span>
        </div>
        
        <div className="card-item">
          <span className="label">Email:</span>
          <span className="value">{user.email}</span>
        </div>
        
        <div className="card-item">
          <span className="label">Phone:</span>
          <span className="value">{user.phone}</span>
        </div>
        
        <div className="card-item">
          <span className="label">Website:</span>
          <span className="value">{user.website}</span>
        </div>
        
        <div className="card-item">
          <span className="label">Company:</span>
          <span className="value">{user.company.name}</span>
        </div>
        
        <div className="card-item">
          <span className="label">City:</span>
          <span className="value">{user.address.city}</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
