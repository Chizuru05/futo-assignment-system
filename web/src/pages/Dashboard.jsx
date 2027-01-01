

export default function Dashboard({ user }) {
  return (
    <>
      <h2>Welcome, {user.fullName}</h2>
      <p className="muted">You are logged in as {user.role}.</p>
    </>
  );
}