import CSVUploader from "./components/CSVUploader";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-8">CSV Runner Dashboard</h1>
      <CSVUploader />
    </main>
  );
}
