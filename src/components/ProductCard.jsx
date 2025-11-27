function ProductCard(props) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex">
      <div className="card h-100 w-100">
        <img 
          src={props.image} 
          className="card-img-top" 
          alt={props.name}
          style={{ height: '180px', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
        />
        <div className="card-body d-flex flex-column text-center">
          <span className="badge mb-2 mx-auto" style={{ backgroundColor: '#F08080', color: 'white' }}>
            {props.category}
          </span>
          <h6 className="card-title text-pink">{props.name}</h6>
          <p className="card-text small text-muted flex-grow-1">
            {props.description}
          </p>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <h5 className="text-pink mb-0">฿{props.price.toLocaleString()}</h5>
            <button className="btn btn-sm btn-primary">
              🍰 สั่งเลย!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;