export default async function handler(req, res) {
  const apiKey =
    process.env.TMDB_API_KEY ||
    process.env.VITE_TMDB_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "TMDB_API_KEY environment variable is not set",
    });
  }

  const path = Array.isArray(req.query.path)
    ? req.query.path.join("/")
    : req.query.path || "";

  const target = new URL(`https://api.themoviedb.org/3/${path}`);

  for (const [key, value] of Object.entries(req.query)) {
    if (key !== "path" && key !== "api_key") {
      if (Array.isArray(value)) {
        value.forEach((item) => target.searchParams.append(key, item));
      } else if (value !== undefined) {
        target.searchParams.set(key, value);
      }
    }
  }

  target.searchParams.set("api_key", apiKey);

  try {
    const tmdbResponse = await fetch(target);
    const data = await tmdbResponse.text();

    res.setHeader(
      "Content-Type",
      tmdbResponse.headers.get("content-type") || "application/json",
    );
    res.setHeader(
      "Cache-Control",
      tmdbResponse.ok ? "public, max-age=600" : "no-store",
    );

    return res.status(tmdbResponse.status).send(data);
  } catch (error) {
    return res.status(502).json({
      error: "Unable to reach TMDB",
    });
  }
}
