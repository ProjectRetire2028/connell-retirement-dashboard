import Sidebar from "./Sidebar";

export default function Layout({ activePage, onNavigate, children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <main style={{ flex: 1, padding: "40px 56px 80px", maxWidth: 1100 }}>
        {children}
      </main>
    </div>
  );
}
