import axios from "axios";
import { useEffect, useState } from "react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  owner: {
    login: string;
  };
}

interface RepoListProps {
  username: string;
}

function RepoList({ username }: RepoListProps) {
  const [repo, setRepo] = useState<Repo[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchRepos = async () => {
    if (!username) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get<Repo[]>(
        `https://api.github.com/users/${username}/repos?per_page=10&page=${page}`
      );
      setRepo(res.data);
      setHasMore(res.data.length === 10); // If less than 10, no more pages
    } catch {
      setError("Failed to fetch repositories.");
      setRepo([]);
      setHasMore(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRepos();
    // eslint-disable-next-line
  }, [page, username]);

  return (
    <div className="p-6">
      {loading && <div className="text-center text-gray-500">Loading...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}

      {repo.length > 0 && (
        <>
          {/* Username Heading */}
          <h1 className="text-2xl font-bold mb-6 text-center">
            {repo[0]?.owner?.login}’s Repositories
          </h1>

          {/* Repo Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {repo.map((user) => (
              <div
                key={user.id}
                className="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition-shadow"
              >
                <h2 className="text-lg font-semibold text-blue-600">
                  {user.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {user.description || "No description available"}
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  <span className="font-medium">Language:</span>{" "}
                  {user.language || "N/A"}
                </p>
                <p className="text-yellow-500 text-sm mt-1">
                  ⭐ {user.stargazers_count}
                </p>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm text-white bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
                >
                  View on GitHub
                </a>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1 || loading}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 disabled:opacity-50 rounded"
            >
              Prev
            </button>
            <span className="self-center font-medium">Page {page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasMore || loading}
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 disabled:opacity-50 rounded"
            >
              Next
            </button>
          </div>
        </>
      )}

      {!loading && !error && repo.length === 0 && (
        <div className="text-center text-gray-500">No repositories found.</div>
      )}
    </div>
  );
}

export default RepoList;
