function PersonCard({ person }) {
  return (
    <div style={{
      border:"1px solid #ddd",
      borderRadius:"12px",
      padding:"16px",
      width:"250px",
      boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
    }}>
      <h2>{person.getRole()}</h2>
      <p>{person.getDetails()}</p>
    </div>
  );
}

export default PersonCard;
