import Link from "next/link";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Link href="/">
        <header className="bg-gray-700 p-4 mb-4">Header</header>
      </Link>
      {children}
    </div>
  );
}

export default layout;
