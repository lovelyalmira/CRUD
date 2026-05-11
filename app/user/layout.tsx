import UserSidebar from "@/components/usersidebar";



export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <UserSidebar />

    
      <main className="md:ml-64 min-h-screen bg-gray-50 p-6">
        {children}
      </main>
    </div>
  );
}
