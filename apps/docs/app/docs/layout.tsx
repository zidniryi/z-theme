import { Sidebar } from "../../components/sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-6">
      <Sidebar />
      <main className="min-w-0 flex-1 py-10">
        <div className="prose-docs">{children}</div>
      </main>
    </div>
  );
}
