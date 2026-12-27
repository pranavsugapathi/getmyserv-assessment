import { useState, useEffect } from "react";
import "./App.css";

// 1. Reusable provider card
function ProviderCard(props) {
    return (
        <div className="provider-card">
            <span className="category-badge">
                {props.category}
            </span>

            <h2>{props.name}</h2>

            <p className="provider-city">
                {props.city}
            </p>
        </div>
    );
}

// 2. Main application
function App() {

    // State variables
    const [providers, setProviders] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // 3. Retrieve data from backend
    useEffect(() => {
        fetch("http://localhost:5000/api/providers")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to load providers");
                }
                return response.json();
            })
            .then((data) => setProviders(data))
            .catch(() => setError("Unable to load service providers."))
            .finally(() => setLoading(false));
    }, []);

    // 4. Search and category filtering
    const filteredProviders = providers.filter((provider) => {
        const matchesSearch = provider.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());;

        const matchesCategory =
            category === "All" || provider.category === category;

        return matchesSearch && matchesCategory;
    });

    // 5. Display the webpage
    return (
        <main className="container">

            <header className="page-header">
                <h1>GetMyServ</h1>
                <p>Find the right service provider for your needs.</p>
            </header>

            <section className="filters">

                <input
                    type="text"
                    aria-label="Search providers"
                    placeholder="Search providers..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    aria-label="Filter by category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Moving">Moving</option>
                </select>

            </section>

            {/* Loading message */}
            {loading && (
                <p className="status-message">
                    Loading service providers...
                </p>
            )}

            {/* Error message */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {/* Provider count */}
            {!loading && !error && (
                <p className="result-count">
                    Showing {filteredProviders.length} of {providers.length} providers
                </p>
            )}

            {/* No results message */}
            {!loading && !error && filteredProviders.length === 0 && (
                <p className="status-message">
                    No matching service providers found.
                </p>
            )}

            {/* Display provider cards */}
            <section className="provider-grid">
                {filteredProviders.map((provider) => {
                    return (
                        <ProviderCard
                            key={provider.id}
                            name={provider.name}
                            category={provider.category}
                            city={provider.city}
                        />
                    );
                })}
            </section>

        </main>
    );
}

export default App;