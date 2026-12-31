import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const YOUTUBE = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;
const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/;

function embedUrl(video) {
  const youtube = video.match(YOUTUBE);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0&playsinline=1`;
  const vimeo = video.match(VIMEO);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return "";
}

// "videos/a.mp4" and "/videos/a.mp4" both mean public/videos/a.mp4
const fileUrl = (path) => (/^(https?:)?\//.test(path) ? path : `/${path}`);

const controlLook = "ac-clay ac-ball ac-btn flex h-11 w-11 items-center justify-center text-[#14170F]";

/* One banner, two kinds of media: `video` wins when it is filled in, otherwise `image` shows.
   video: a file from public/ (videos/intro.mp4), a full .mp4/.webm link, or a YouTube/Vimeo link. */
export default function BannerMedia({ image, video = "", alt = "", className = "" }) {
  // Remount when the media changes so an old error or play state does not stick
  return <Banner key={video || image} image={image} video={video} alt={alt} className={className} />;
}

function Banner({ image, video, alt, className }) {
  const [failed, setFailed] = useState(false);
  const embed = embedUrl(video);
  const showImage = !video || failed;

  return (
    <div className={`ac-hero-photo relative overflow-hidden ${className}`}>
      {showImage ? (
        <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      ) : embed ? (
        <EmbedVideo src={embed} image={image} alt={alt} />
      ) : (
        <FileVideo src={fileUrl(video)} image={image} alt={alt} onFail={() => setFailed(true)} />
      )}
    </div>
  );
}

// Plays silently in a loop like a moving photo; sound and pause are up to the reader
function FileVideo({ src, image, alt, onFail }) {
  const ref = useRef(null);
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // A missing file can fail before React is listening, so check once after mounting too
  useEffect(() => {
    if (ref.current.error) onFail();
  }, [onFail]);

  const togglePlay = () => (ref.current.paused ? ref.current.play().catch(() => {}) : ref.current.pause());

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={image}
        aria-label={alt || undefined}
        autoPlay={!calm}
        muted={muted}
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={onFail}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute bottom-3 right-3 z-10 flex gap-2.5 sm:bottom-5 sm:right-5">
        <button type="button" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"} className={controlLook}>
          {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
        </button>
        <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? "Turn sound on" : "Turn sound off"} className={controlLook}>
          {muted ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
    </>
  );
}

// YouTube/Vimeo load only after a click, so the page stays fast
function EmbedVideo({ src, image, alt }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return <iframe src={src} title={alt || "Video"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full border-0 bg-[#14170F]" />;
  }
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label="Play video" className="group absolute inset-0 h-full w-full cursor-pointer">
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <span className="ac-clay ac-ball ac-lime absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-[#14170F] transition-transform group-hover:scale-105">
        <Play className="h-8 w-8" aria-hidden="true" />
      </span>
    </button>
  );
}
