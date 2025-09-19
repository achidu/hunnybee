export default function Card({ title, children, onClick }) {
    return (
      <div className="card" onClick={onClick}>
        <h4 className="card-title">{title}</h4>
        <div className="card-content">{children}</div>
      </div>
    );
  }
  