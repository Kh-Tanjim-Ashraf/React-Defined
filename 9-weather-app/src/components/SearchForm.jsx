export default function SearchForm({ city, setCity, handleSearch }) {
  function handleSubmit(e) {
    e.preventDefault();
    console.log(city);
    handleSearch(city);
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search by cities..."
        value={city}
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 outline-none focus:border-blue-500"
        onChange={(e) => setCity(e.target.value)}
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-xl text-white font-medium bg-blue-500 hover:bg-blue-600"
      >
        Search
      </button>
    </form>
  );
}
