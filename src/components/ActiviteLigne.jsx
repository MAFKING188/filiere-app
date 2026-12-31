function ActiviteLigne({ activite }) {
  return (
    <div className="row g-3 align-items-center border-top py-3">
      <div className="col-md-3">
        <p className="date mb-1">{activite.date}</p>
        <span className="badge bg-brun">{activite.type}</span>
      </div>
      <div className="col-md-9">
        <h3 className="h5 mb-1">{activite.titre}</h3>
        <p className="mb-0">{activite.description}</p>
      </div>
    </div>
  );
}

export default ActiviteLigne;
