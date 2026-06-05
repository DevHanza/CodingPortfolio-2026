function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="bg-indigo-700 p-4 mb-4">Dashboard</header>
      {children}
    </div>
  );
}

export default layout;
