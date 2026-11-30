import { useEffect, useState } from "react";

// Loads a short description and photo for a place from Wikipedia's free API.
// Results are cached, so each place is only fetched once per visit.
const cache = new Map();

export function wikiPageUrl(title) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
}

async function fetchSummary(title) {
  if (!cache.has(title)) {
    const url =
      "https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(title.replace(/ /g, "_"));

    cache.set(
      title,
      fetch(url)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) =>
          data
            ? {
                text: data.extract || "",
                thumb: data.thumbnail?.source || "",
                photo: data.originalimage?.source || data.thumbnail?.source || "",
                page: data.content_urls?.desktop?.page || wikiPageUrl(title),
              }
            : null
        )
        .catch(() => null)
    );
  }

  return cache.get(title);
}

export function useWikiSummary(title) {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (!title) return undefined;

    let active = true;
    fetchSummary(title).then((result) => {
      if (active) setSummary(result);
    });

    return () => {
      active = false;
    };
  }, [title]);

  return summary;
}
