interface PageProps {
  params: Promise<{ id: string }>;
}

async function UserDetails({ params }: PageProps) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-2xl mb-4">User Details</h1>

      <p>User #{id}</p>
    </div>
  );
}

export default UserDetails;
