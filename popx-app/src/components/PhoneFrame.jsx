export default function PhoneFrame({ children }) {
  return (
    <div className="outer">
      <div className="phone">{children}</div>
    </div>
  );
}
