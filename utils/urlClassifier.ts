export function Classifier(url: string) {
  if (!url) return null;
  //yt
  const ytMatch = url.match(
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/,
  );
  if (ytMatch && ytMatch[2].length === 11) {
    return {
      type: "youtube",
      url: `https://www.youtube.com/embed/${ytMatch[2]}`,
    };
  }

  //spotify
  const spotifyMatch = url.match(
    /spotify\.com\/(track|album|playlist|episode)\/([a-zA-Z0-9]+)/,
  );
  if (spotifyMatch) {
    return {
      type: "spotify",
      url: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}`,
    };
  }

  //x
  const twitterMatch = url.match(
    /(?:twitter\.com|x\.com)\/(\w+)\/status\/(\d+)/,
  );
  if (twitterMatch) {
    return {
      type: "twitter",
      url: `https://twitter.com/${twitterMatch[1]}/status/${twitterMatch[2]}`,
    };
    // <blockquote class="twitter-tweet">&mdash;<a href="https://twitter.com/Divyansh91565/status/2030718461438275896?ref_src=twsrc%5Etfw">March 8, 2026</a></blockquote>
  }

  // 4. Default: Just a standard web link
  return { type: "generic", url: url };
}
