function UserCard(props) {
  return (
    <div className="col-md-4 mb-4 d-flex">
      <div className="card h-100 shadow-sm w-100">
        <img 
          src={props.image} 
          className="card-img-top" 
          alt={props.name}
          style={{ height: '200px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
        />
        <div className="card-body text-center">
          <h5 className="card-title text-pink">{props.name}</h5>
          <p className="card-text">
            <span className="badge" style={{ backgroundColor: '#FFDAB9', color: '#8B4513' }}>{props.role}</span>
          </p>
          <p className="card-text text-muted">
            <small>📧 {props.email}</small><br/>
            <small>📞 {props.phone}</small>
          </p>
        </div>
        <div className="card-footer bg-transparent text-center">
          <button className="btn btn-primary btn-sm w-75">
            Say Hi! 👋
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;