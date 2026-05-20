interface props {
  url: string;
}

export function YoutubeEmbedding({ url }: props) {
  return (
    <span className={" py-1"}>
      <a href={url}>
        <iframe
          className="w-full rounded-md "
          src={url}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </a>
    </span>
  );
}

export function SpotifyEmbedding({ url }: props) {
  return (
    <span className={" py-1"}>
      <a href={url}>
        <iframe
          className="w-full rounded-md mt-1"
          src={url}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </a>
    </span>
  );
}

export function XEmbedding({ url }: props) {
  return (
    <span>
      <blockquote className="twitter-tweet" data-width="250">
        <a href={url}></a>
      </blockquote>
    </span>
  );
}
