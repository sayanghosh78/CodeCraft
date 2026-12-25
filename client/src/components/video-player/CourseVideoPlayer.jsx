import { useCallback, useEffect, useRef, useState } from "react";
import CourseVideoMetaData from "./CourseVideoMetaData";

/**
 * CoursePlayer (Tailwind CSS version)
 *
 * Needs Tailwind CSS v3.2+ (named groups like group/btn). No config changes required.
 *
 * Props:
 *  - sources: [{ label: "1080p", url: "https://ik.imagekit.io/..." }, ...]
 *  - poster, title
 *  - hasPrev / hasNext, onPrev / onNext
 *  - autoPlayNext (default true)
 *
 * Shortcuts: Space/K play-pause, J/← -10s, L/→ +10s, F fullscreen, M mute, ↑/↓ volume
 */

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const SKIP = 10;

const fmt = (s) => {
  if (!isFinite(s)) return "0:00";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return h > 0 ? `${h}:${m.toString().padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

const isHD = (label = "") => parseInt(label, 10) >= 720;

/* ---------- icons ---------- */
const Icon = ({ children, size = 22, ...p }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
);
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const PlayI = (p) => (
  <Icon {...p}>
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
  </Icon>
);
const PauseI = (p) => (
  <Icon {...p}>
    <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
    <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
  </Icon>
);
const PrevI = (p) => (
  <Icon {...p}>
    <rect x="5" y="5" width="2.4" height="14" rx="1" />
    <path d="M19 6.2v11.6a.8.8 0 0 1-1.25.66L9.4 12.7a.8.8 0 0 1 0-1.32l8.35-5.84A.8.8 0 0 1 19 6.2z" />
  </Icon>
);
const NextI = (p) => (
  <Icon {...p}>
    <rect x="16.6" y="5" width="2.4" height="14" rx="1" />
    <path d="M5 6.2v11.6a.8.8 0 0 0 1.25.66l8.35-5.76a.8.8 0 0 0 0-1.32L6.25 5.54A.8.8 0 0 0 5 6.2z" />
  </Icon>
);
const BackI = (p) => (
  <Icon {...p}>
    <path d="M12 4a8 8 0 1 1-8 8h2a6 6 0 1 0 1.9-4.4L9 10H3V4l2.5 2.5A7.98 7.98 0 0 1 12 4z" />
    <text
      x="12"
      y="15.4"
      textAnchor="middle"
      fontSize="6.4"
      fontWeight="800"
      fontFamily="system-ui"
    >
      10
    </text>
  </Icon>
);
const FwdI = (p) => (
  <Icon {...p}>
    <path d="M12 4a8 8 0 1 0 8 8h-2a6 6 0 1 1-1.9-4.4L15 10h6V4l-2.5 2.5A7.98 7.98 0 0 0 12 4z" />
    <text
      x="12"
      y="15.4"
      textAnchor="middle"
      fontSize="6.4"
      fontWeight="800"
      fontFamily="system-ui"
    >
      10
    </text>
  </Icon>
);
const VolI = (p) => (
  <Icon {...p}>
    <path d="M4 9.5v5h3.6l4.6 4V5.5l-4.6 4z" />
    <path
      d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
      {...stroke}
      strokeWidth={1.8}
    />
  </Icon>
);
const MuteI = (p) => (
  <Icon {...p}>
    <path d="M4 9.5v5h3.6l4.6 4V5.5l-4.6 4z" />
    <path d="m16 9.5 5 5m0-5-5 5" {...stroke} strokeWidth={1.8} />
  </Icon>
);
const FullI = (p) => (
  <Icon {...p}>
    <path
      d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"
      {...stroke}
    />
  </Icon>
);
const ExitFullI = (p) => (
  <Icon {...p}>
    <path
      d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4M20 9h-3.5A1.5 1.5 0 0 1 15 7.5V4M15 20v-3.5a1.5 1.5 0 0 1 1.5-1.5H20M4 15h3.5A1.5 1.5 0 0 1 9 16.5V20"
      {...stroke}
    />
  </Icon>
);
const QualityI = (p) => (
  <Icon {...p}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" {...stroke} />
    <circle cx="15" cy="7" r="2.6" {...stroke} />
    <circle cx="9" cy="17" r="2.6" {...stroke} />
  </Icon>
);
const SpeedI = (p) => (
  <Icon {...p}>
    <path d="M4.3 17.6A9 9 0 1 1 19.7 17.6" {...stroke} />
    <path d="m12 14 4-5" {...stroke} />
    <circle cx="12" cy="14" r="1.6" />
  </Icon>
);
const CheckI = (p) => (
  <Icon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" {...stroke} strokeWidth={2.4} />
  </Icon>
);

/* ---------- small UI pieces ---------- */
const HDBadge = () => (
  <b className="ml-1.5 rounded bg-gradient-to-br from-violet-500 to-cyan-400 px-1 py-px align-middle text-[9.5px] font-extrabold tracking-wide text-white">
    HD
  </b>
);

function Btn({ tip, className = "", children, ...rest }) {
  return (
    <button
      {...rest}
      className={`group/btn relative grid h-9 w-9 place-items-center rounded-xl transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 active:scale-90 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent sm:h-10 sm:w-10 ${className}`}
    >
      {children}
      {tip && (
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-slate-900/95 px-2 py-1 text-xs opacity-0 transition group-hover/btn:opacity-100 sm:block">
          {tip}
        </span>
      )}
    </button>
  );
}

function Chip({ open, icon, label, children, ...rest }) {
  return (
    <button
      {...rest}
      className={`flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
        open
          ? "border-violet-500/70 bg-violet-500/30"
          : "border-transparent bg-white/10 hover:bg-white/20"
      }`}
    >
      <span
        className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}
      >
        {icon}
      </span>
      <span className="hidden sm:inline">{label}</span>
      {children}
    </button>
  );
}

function Menu({ title, children }) {
  return (
    <div
      role="menu"
      className="absolute bottom-[calc(100%+12px)] right-0 z-10 min-w-44 rounded-xl border border-white/10 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-xl"
    >
      <div className="mb-1 border-b border-white/10 px-2.5 pb-1.5 pt-2 text-xs font-semibold text-white/55">
        {title}
      </div>
      {children}
    </div>
  );
}

function MenuItem({ active, children, ...rest }) {
  return (
    <button
      {...rest}
      role="menuitemradio"
      aria-checked={active}
      className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${
        active
          ? "bg-violet-500/25 font-semibold text-white"
          : "hover:bg-white/10"
      }`}
    >
      <span>{children}</span>
      {active && <CheckI size={16} className="text-cyan-400" />}
    </button>
  );
}

/* ---------- main component ---------- */
export default function CourseVideoPlayer({
  sources = [],
  poster,
  title,
  hasPrev = false,
  hasNext = false,
  onPrev,
  onNext,
  autoPlayNext = true,
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const seekRef = useRef(null);
  const hideTimer = useRef(null);
  const dragging = useRef(false);
  const resume = useRef({ time: 0, playing: false });

  const [qualityIdx, setQualityIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const [menu, setMenu] = useState(null); // "speed" | "quality" | null
  const [showControls, setShowControls] = useState(true);
  const [flash, setFlash] = useState(null);
  const [hover, setHover] = useState(null);

  const src = sources[qualityIdx]?.url;

  /* ---------- actions ---------- */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.paused ? v.play() : v.pause();
  }, []);

  const seekBy = useCallback((delta) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(
      Math.max(0, v.currentTime + delta),
      v.duration || 0,
    );
    setFlash({ dir: delta > 0 ? "fwd" : "back", id: Date.now() });
  }, []);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 600);
    return () => clearTimeout(t);
  }, [flash]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapRef.current?.requestFullscreen?.();
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const changeSpeed = (s) => {
    videoRef.current.playbackRate = s;
    setSpeed(s);
    setMenu(null);
  };

  const changeQuality = (i) => {
    const v = videoRef.current;
    if (i === qualityIdx) return setMenu(null);
    resume.current = { time: v.currentTime, playing: !v.paused };
    setQualityIdx(i);
    setMenu(null);
  };

  const onLoadedMetadata = () => {
    const v = videoRef.current;
    setDuration(v.duration);
    v.playbackRate = speed;
    if (resume.current.time > 0) {
      v.currentTime = resume.current.time;
      if (resume.current.playing) v.play();
      resume.current = { time: 0, playing: false };
    }
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!dragging.current) setCurrent(v.currentTime);
    if (v.buffered.length) setBuffered(v.buffered.end(v.buffered.length - 1));
  };

  /* ---------- seek bar ---------- */
  const pctFromEvent = (e) => {
    const rect = seekRef.current.getBoundingClientRect();
    return Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  };
  const onSeekDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setCurrent(pctFromEvent(e) * duration);
  };
  const onSeekMove = (e) => {
    const p = pctFromEvent(e);
    setHover({ pct: p * 100, time: p * duration });
    if (dragging.current) setCurrent(p * duration);
  };
  const onSeekUp = (e) => {
    if (!dragging.current) return;
    dragging.current = false;
    videoRef.current.currentTime = pctFromEvent(e) * duration;
  };

  const onVolume = (e) => {
    const val = Number(e.target.value);
    videoRef.current.volume = val;
    videoRef.current.muted = val === 0;
    setVolume(val);
    setMuted(val === 0);
  };

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (
        ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) &&
        t.type !== "range"
      )
        return;
      if (t.isContentEditable) return;
      const v = videoRef.current;
      if (!v) return;
      switch (e.code) {
        case "Space":
        case "KeyK":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowRight":
        case "KeyL":
          e.preventDefault();
          seekBy(SKIP);
          break;
        case "ArrowLeft":
        case "KeyJ":
          e.preventDefault();
          seekBy(-SKIP);
          break;
        case "KeyF":
          toggleFullscreen();
          break;
        case "KeyM":
          toggleMute();
          break;
        case "ArrowUp":
          e.preventDefault();
          v.volume = Math.min(1, v.volume + 0.1);
          setVolume(v.volume);
          break;
        case "ArrowDown":
          e.preventDefault();
          v.volume = Math.max(0, v.volume - 0.1);
          setVolume(v.volume);
          break;
        default:
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay, seekBy, toggleFullscreen, toggleMute]);

  useEffect(() => {
    const h = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  /* reset when the lesson changes */
  useEffect(() => {
    setCurrent(0);
    setBuffered(0);
    setPlaying(false);
    resume.current = { time: 0, playing: false };
  }, [sources[0]?.url]);

  /* auto-hide controls */
  const wake = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!videoRef.current?.paused) {
        setShowControls(false);
        setMenu(null);
      }
    }, 2800);
  };
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const pct = duration ? (current / duration) * 100 : 0;
  const bufPct = duration ? (buffered / duration) * 100 : 0;
  const idle = !(showControls || !playing || menu);
  const curLabel = sources[qualityIdx]?.label;
  const volPct = (muted ? 0 : volume) * 100;

  return (
    <div className="w-full overflow-hidden rounded-2xl bg-black shadow-2xl shadow-violet-500/10 ring-1 ring-white/10">
      {/* Video player */}
      <div
        ref={wrapRef}
        onMouseMove={wake}
        onMouseLeave={() => playing && setShowControls(false)}
        onClick={(e) => {
          if (menu && !e.target.closest("[data-menu]")) setMenu(null);
        }}
        className={`relative w-full select-none overflow-hidden bg-black font-sans text-white ${
          isFull ? "h-full rounded-none" : "aspect-video rounded-2xl"
        } ${idle ? "cursor-none" : ""}`}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          controlsList="nodownload"
          className="h-full w-full bg-black object-contain cursor-pointer"
          onContextMenu={(e) => e.preventDefault()}
          onClick={togglePlay}
          onDoubleClick={toggleFullscreen}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onWaiting={() => setLoading(true)}
          onPlaying={() => setLoading(false)}
          onCanPlay={() => setLoading(false)}
          onLoadedMetadata={onLoadedMetadata}
          onTimeUpdate={onTimeUpdate}
          onEnded={() => autoPlayNext && hasNext && onNext?.()}
        />

        {/* title */}
        {title && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-5 pb-12 pt-4 transition duration-300 ${idle ? "-translate-y-2 opacity-0" : ""}`}
          >
            <span className="text-base font-semibold drop-shadow">{title}</span>
          </div>
        )}

        {/* big center play */}
        {!playing && !loading && (
          <button
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gray-900  transition hover:scale-110   sm:h-20 sm:w-20"
          >
            <PlayI size={34} />
          </button>
        )}

        {/* buffering spinner */}
        {loading && (
          <div
            aria-label="Loading"
            className="pointer-events-none absolute left-1/2 top-1/2 -ml-7 -mt-7 h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-cyan-400"
          />
        )}

        {/* skip feedback */}
        {flash && (
          <div
            key={flash.id}
            className={`pointer-events-none absolute top-1/2 -mt-11 grid h-[88px] w-[88px] place-items-center ${
              flash.dir === "fwd" ? "right-[16%]" : "left-[16%]"
            }`}
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-white/25" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-black/50 backdrop-blur-md">
              {flash.dir === "fwd" ? <FwdI size={32} /> : <BackI size={32} />}
            </span>
          </div>
        )}

        {/* controls */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 pb-2 pt-10 transition duration-300 sm:px-4 sm:pb-3.5 ${idle ? "pointer-events-none translate-y-2 opacity-0" : ""}`}
        >
          {/* progress */}
          <div
            ref={seekRef}
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.floor(duration)}
            aria-valuenow={Math.floor(current)}
            onPointerDown={onSeekDown}
            onPointerMove={onSeekMove}
            onPointerUp={onSeekUp}
            onPointerLeave={() => setHover(null)}
            className="group relative mx-1.5 mb-1.5 flex h-[18px] cursor-pointer touch-none items-center"
          >
            <div className="relative h-[5px] w-full overflow-hidden rounded-full bg-white/20 transition-all group-hover:h-2">
              <div
                className="absolute inset-y-0 left-0 bg-white/30"
                style={{ width: `${bufPct}%` }}
              />
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 to-cyan-400"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div
              className="absolute top-1/2 h-[15px] w-[15px] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white shadow-[0_0_0_4px_rgba(124,92,255,0.35),0_2px_8px_rgba(0,0,0,0.5)] transition group-hover:scale-100"
              style={{ left: `${pct}%` }}
            />
            {hover && (
              <div
                className="pointer-events-none absolute bottom-6 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-slate-900/95 px-2 py-0.5 text-xs tabular-nums"
                style={{ left: `${hover.pct}%` }}
              >
                {fmt(hover.time)}
              </div>
            )}
          </div>

          {/* control panel */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-900/60 p-1.5 backdrop-blur-xl backdrop-saturate-150">
            <div className="flex items-center gap-0.5">
              <Btn
                disabled={!hasPrev}
                onClick={onPrev}
                aria-label="Previous lesson"
                tip="Previous lesson"
              >
                <PrevI />
              </Btn>
              <Btn
                onClick={() => seekBy(-SKIP)}
                aria-label="Back 10 seconds"
                tip="Back 10s (J)"
              >
                <BackI size={26} />
              </Btn>
              <Btn
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                tip={playing ? "Pause (Space)" : "Play (Space)"}
                className="mx-1 !h-11 !w-11 !rounded-full bg-gray-900"
              >
                {playing ? (
                  <PauseI size={24} />
                ) : (
                  <PlayI size={24} className="ml-0.5" />
                )}
              </Btn>
              <Btn
                onClick={() => seekBy(SKIP)}
                aria-label="Forward 10 seconds"
                tip="Forward 10s (L)"
              >
                <FwdI size={26} />
              </Btn>
              <Btn
                disabled={!hasNext}
                onClick={onNext}
                aria-label="Next lesson"
                tip="Next lesson"
              >
                <NextI />
              </Btn>

              {/* volume */}
              <div className="group/vol hidden items-center sm:flex cursor-pointer">
                <Btn
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute" : "Mute"}
                  tip="Mute (M)"
                >
                  {muted || volume === 0 ? <MuteI /> : <VolI />}
                </Btn>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={muted ? 0 : volume}
                  onChange={onVolume}
                  aria-label="Volume"
                  style={{
                    background: `linear-gradient(90deg,#fff ${volPct}%,rgba(255,255,255,0.25) ${volPct}%)`,
                  }}
                  className="h-1 w-0 cursor-pointer appearance-none rounded-full opacity-0 outline-none transition-all focus:w-20 focus:opacity-100 group-hover/vol:mr-2 group-hover/vol:w-20 group-hover/vol:opacity-100 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow"
                />
              </div>

              <span className="ml-2.5 hidden whitespace-nowrap text-[13px] font-medium tabular-nums sm:inline">
                {fmt(current)} <span className="mx-0.5 opacity-45">/</span>{" "}
                {fmt(duration)}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {/* speed */}
              <div className="relative" data-menu>
                <Chip
                  open={menu === "speed"}
                  icon={<SpeedI size={18} />}
                  label={speed === 1 ? "Normal" : `${speed}x`}
                  aria-label="Playback speed"
                  aria-expanded={menu === "speed"}
                  onClick={() => setMenu(menu === "speed" ? null : "speed")}
                />
                {menu === "speed" && (
                  <Menu title="Playback speed">
                    {SPEEDS.map((s) => (
                      <MenuItem
                        key={s}
                        active={s === speed}
                        onClick={() => changeSpeed(s)}
                      >
                        {s === 1 ? "Normal" : `${s}x`}
                      </MenuItem>
                    ))}
                  </Menu>
                )}
              </div>

              {/* quality */}
              {sources.length > 1 && (
                <div className="relative" data-menu>
                  <Chip
                    open={menu === "quality"}
                    icon={<QualityI size={18} />}
                    label={curLabel}
                    aria-label="Video quality"
                    aria-expanded={menu === "quality"}
                    onClick={() =>
                      setMenu(menu === "quality" ? null : "quality")
                    }
                  >
                    {isHD(curLabel) && <HDBadge />}
                  </Chip>
                  {menu === "quality" && (
                    <Menu title="Video quality">
                      {sources.map((s, i) => (
                        <MenuItem
                          key={s.label}
                          active={i === qualityIdx}
                          onClick={() => changeQuality(i)}
                        >
                          {s.label}
                          {isHD(s.label) && <HDBadge />}
                        </MenuItem>
                      ))}
                    </Menu>
                  )}
                </div>
              )}

              <Btn
                onClick={toggleFullscreen}
                aria-label="Fullscreen"
                tip={isFull ? "Exit fullscreen (F)" : "Fullscreen (F)"}
              >
                {isFull ? <ExitFullI /> : <FullI />}
              </Btn>
            </div>
          </div>
        </div>
      </div>
      {/* Course metadata */}
      <div className="px-3 py-4 sm:px-5 sm:py-5">
        <CourseVideoMetaData
          title={title}
          hasPrev={hasPrev}
          hasNext={hasNext}
          onPrev={onPrev}
          onNext={onNext}
        />
      </div>
    </div>
  );
}
