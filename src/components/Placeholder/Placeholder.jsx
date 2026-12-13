export default function Placeholder({ children }) {
  return (
    <div className="placeholder" role="note">
      <strong>Information update: </strong>
      {children}
    </div>
  );
}
