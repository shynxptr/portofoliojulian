import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Disc3, Gamepad2, Radio, RefreshCw, Terminal, Users } from 'lucide-react'
import { BarcodeStamp, SparkleStar } from './Graphics'

const STATUS_META = {
  online: { label: 'ONLINE', dot: 'bg-[#23A55A]', text: 'text-[#23A55A]', ring: 'ring-[#23A55A]/40' },
  idle: { label: 'IDLE', dot: 'bg-[#F0B232]', text: 'text-[#F0B232]', ring: 'ring-[#F0B232]/40' },
  dnd: { label: 'DO NOT DISTURB', dot: 'bg-[#F23F43]', text: 'text-[#F23F43]', ring: 'ring-[#F23F43]/40' },
  offline: { label: 'OFFLINE', dot: 'bg-[#80848E]', text: 'text-[#80848E]', ring: 'ring-[#80848E]/40' },
}

/**
 * Custom hook to poll live Discord presence via Lanyard API
 * Docs: https://github.com/Phineas/lanyard
 */
export function useLanyard(userId) {
  const isConfigured = /^\d{17,20}$/.test(String(userId || '').trim())
  const [presence, setPresence] = useState(null)
  const [loading, setLoading] = useState(isConfigured)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!isConfigured) {
      setLoading(false)
      return
    }

    let cancelled = false
    const fetchPresence = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`)
        if (!res.ok) throw new Error('Lanyard request failed')
        const json = await res.json()
        if (!cancelled && json?.success && json?.data) {
          setPresence(json.data)
          setError(false)
        } else if (!cancelled) {
          setError(true)
        }
      } catch {
        if (!cancelled) setError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchPresence()
    const interval = setInterval(fetchPresence, 30000)
    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [userId, isConfigured])

  const statusKey = presence?.discord_status || 'offline'
  const statusInfo = STATUS_META[statusKey] || STATUS_META.offline
  const discordUser = presence?.discord_user
  const avatarUrl =
    discordUser?.avatar && discordUser?.id
      ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.${
          discordUser.avatar.startsWith('a_') ? 'gif' : 'png'
        }?size=128`
      : null

  const customStatus = presence?.activities?.find((a) => a.type === 4)
  const mainActivity = presence?.activities?.find((a) => a.type !== 4 && a.name !== 'Spotify')
  const spotify = presence?.listening_to_spotify ? presence.spotify : null

  return {
    isConfigured,
    loading,
    error,
    statusKey,
    statusInfo,
    displayName: discordUser?.global_name || discordUser?.username || null,
    username: discordUser?.username || null,
    avatarUrl,
    customStatus,
    mainActivity,
    spotify,
  }
}

/**
 * Live Discord Social Presence Card powered by Lanyard API
 */
export function DiscordPresenceCard({ discord, lanyard }) {
  const {
    isConfigured,
    loading,
    error,
    statusInfo,
    displayName,
    username,
    avatarUrl,
    customStatus,
    mainActivity,
    spotify,
  } = lanyard

  const profileUrl = isConfigured
    ? `https://discord.com/users/${discord.userId}`
    : discord.inviteUrl

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noreferrer"
      className="group block border-2 border-[#0B0C10] bg-[#0B0C10] text-white shadow-[5px_5px_0px_#001EFF] hover:shadow-[7px_7px_0px_#001EFF] hover:-translate-y-0.5 transition-all overflow-hidden"
    >
      {/* Top Lanyard Telemetry Strip */}
      <div className="bg-[#001EFF] px-4 py-1.5 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em]">
        <span className="font-bold">DISCORD LIVE PRESENCE // LANYARD API</span>
        <span className="inline-flex items-center gap-1.5 bg-[#0B0C10] px-2 py-0.5">
          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
          <span>{isConfigured ? (loading ? 'SYNCING...' : statusInfo.label) : 'AWAITING ID'}</span>
        </span>
      </div>

      {/* Main Profile Row */}
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Avatar + Live Status Dot */}
          <div className="relative shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName || discord.username}
                className="w-12 h-12 rounded-full border-2 border-[#001EFF] object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full border-2 border-[#001EFF] bg-[#161925] flex items-center justify-center font-display font-extrabold text-sm text-[#7C8BFF]">
                JL
              </div>
            )}
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0B0C10] ${statusInfo.dot}`}
            />
          </div>

          {/* Handle + Live Activity */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base truncate">
                {displayName || 'Julian'}
              </span>
              <span className="font-mono-tech text-[10px] text-[#7C8BFF] truncate">
                @{username || discord.username}
              </span>
            </div>

            {!isConfigured ? (
              <p className="font-mono-tech text-[10px] text-white/65 mt-1">
                Paste Discord User ID in portfolioData.js &amp; join discord.gg/lanyard
              </p>
            ) : error ? (
              <p className="font-mono-tech text-[10px] text-white/65 mt-1">
                Join discord.gg/lanyard so live status can sync
              </p>
            ) : spotify ? (
              <p className="font-mono-tech text-[10px] text-[#38F28B] mt-1 flex items-center gap-1.5 truncate">
                <Disc3 className="w-3 h-3 animate-spin shrink-0" />
                <span className="truncate">
                  Spotify: {spotify.song} — {spotify.artist}
                </span>
              </p>
            ) : mainActivity ? (
              <p className="font-mono-tech text-[10px] text-[#7C8BFF] mt-1 flex items-center gap-1.5 truncate">
                <Gamepad2 className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  {mainActivity.name}
                  {mainActivity.details ? ` · ${mainActivity.details}` : ''}
                </span>
              </p>
            ) : customStatus?.state ? (
              <p className="font-mono-tech text-[10px] text-white/75 mt-1 truncate">
                “{customStatus.state}”
              </p>
            ) : (
              <p className="font-mono-tech text-[10px] text-white/65 mt-1">
                Discord Status: {statusInfo.label}
              </p>
            )}
          </div>
        </div>

        <span className="shrink-0 w-8 h-8 border border-white/25 group-hover:border-white group-hover:bg-[#001EFF] flex items-center justify-center transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </a>
  )
}

function formatMs(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Live Spotify Now Playing Card (via Lanyard Discord-Spotify bridge — zero backend needed!)
 */
export function SpotifyNowPlayingCard({ spotify, profileUrl }) {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!spotify?.timestamps) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [spotify])

  const start = spotify?.timestamps?.start || 0
  const end = spotify?.timestamps?.end || 0
  const duration = Math.max(1, end - start)
  const elapsed = Math.min(duration, Math.max(0, now - start))
  const pct = Math.min(100, Math.max(0, (elapsed / duration) * 100))

  const targetUrl = spotify?.track_id
    ? `https://open.spotify.com/track/${spotify.track_id}`
    : profileUrl

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noreferrer"
      className="group block border-2 border-[#0B0C10] bg-white text-[#0B0C10] shadow-[5px_5px_0px_#0B0C10] hover:shadow-[7px_7px_0px_#001EFF] hover:-translate-y-0.5 transition-all overflow-hidden"
    >
      {/* Top Audio Telemetry Bar */}
      <div
        className={`px-4 py-1.5 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] ${
          spotify ? 'bg-[#0B0C10] text-white' : 'bg-[#E9ECF2] text-[#0B0C10] border-b border-[#0B0C10]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-bold">
          <Disc3 className={`w-3 h-3 ${spotify ? 'text-[#1DB954] animate-spin' : 'text-[#001EFF]'}`} />
          SPOTIFY AUDIO FEED // LIVE
        </span>
        <span className={spotify ? 'text-[#1DB954] font-bold' : 'text-[#5C6275]'}>
          {spotify ? 'NOW PLAYING ●' : 'STANDBY'}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          {spotify?.album_art_url ? (
            <img
              src={spotify.album_art_url}
              alt={spotify.album || spotify.song}
              className="w-14 h-14 border-2 border-[#0B0C10] object-cover shrink-0"
            />
          ) : (
            <div className="w-14 h-14 border-2 border-[#0B0C10] bg-[#001EFF] text-white flex items-center justify-center shrink-0">
              <Disc3 className="w-6 h-6" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {spotify ? (
              <>
                <span className="block font-display font-extrabold text-sm sm:text-base uppercase tracking-tight truncate">
                  {spotify.song}
                </span>
                <span className="block font-mono-tech text-[10px] text-[#001EFF] font-semibold truncate">
                  {spotify.artist}
                </span>
                {/* Live Progress Bar */}
                <div className="mt-2">
                  <div className="w-full h-1.5 bg-[#E9ECF2] border border-[#0B0C10] overflow-hidden">
                    <div
                      className="h-full bg-[#001EFF] transition-all duration-1000 linear"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-mono-tech text-[9px] text-[#5C6275] mt-1">
                    <span>{formatMs(elapsed)}</span>
                    <span>{formatMs(duration)}</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="block font-display font-bold text-sm uppercase tracking-tight">
                  NOT PLAYING RIGHT NOW
                </span>
                <span className="block font-mono-tech text-[10px] text-[#5C6275] mt-0.5">
                  Open Julian&apos;s Spotify Profile ↗
                </span>
              </>
            )}
          </div>
        </div>

        <span className="shrink-0 w-8 h-8 border border-[#0B0C10] group-hover:bg-[#001EFF] group-hover:text-white group-hover:border-[#001EFF] flex items-center justify-center transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </a>
  )
}

/**
 * Live Discord Server Telemetry Module
 * Fetches live JSON from Discord Widget API + optional toggle for the official dark iframe.
 */
export function DiscordTelemetry({ discord }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [showIframe, setShowIframe] = useState(false)

  const fetchWidget = async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(discord.widgetJsonUrl)
      if (!res.ok) throw new Error('Widget fetch failed')
      const json = await res.json()
      setData(json)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWidget()
  }, [discord.widgetJsonUrl])

  const onlineCount = data?.presence_count ?? null
  const serverName = data?.name || 'MURPHY-HOME'
  const members = Array.isArray(data?.members) ? data.members.slice(0, 8) : []

  return (
    <div className="border-2 border-[#0B0C10] bg-[#0B0C10] text-white shadow-[8px_8px_0px_#001EFF] overflow-hidden">
      {/* Top HUD Strip */}
      <div className="bg-[#001EFF] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span className="font-bold">LIVE DISCORD TELEMETRY // API</span>
        </div>
        <div className="flex items-center gap-3">
          <span>ID: {discord.serverId}</span>
          <button
            onClick={fetchWidget}
            className="inline-flex items-center gap-1 bg-[#0B0C10] text-white px-2 py-0.5 hover:bg-white hover:text-[#0B0C10] transition-colors cursor-pointer"
            title="Refresh live server telemetry"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} /> SYNC
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Server Status & Live Members */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/20 pb-4">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#7C8BFF] block mb-1">
                MANAGED COMMUNITY HUB // {discord.role.toUpperCase()}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                {serverName}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-xl leading-relaxed">
                {discord.description}
              </p>
            </div>

            <div className="border border-[#001EFF] bg-[#12141C] px-4 py-3 text-right min-w-[130px]">
              <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#7C8BFF] block">
                ONLINE NOW
              </span>
              <div className="flex items-center justify-end gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-[#38F28B] animate-pulse" />
                <span className="font-display text-2xl font-extrabold">
                  {loading ? '...' : onlineCount !== null ? onlineCount : 'LIVE'}
                </span>
              </div>
            </div>
          </div>

          {/* Live Online Members Roster (from widget.json) */}
          <div>
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-white/70 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#7C8BFF]" />
                ACTIVE NODES {members.length > 0 ? `(${members.length} SHOWN)` : ''}
              </span>
              <span className="text-[#7C8BFF]">
                {error ? 'WIDGET API RESTRICTED / FALLBACK' : 'JSON STREAM OK'}
              </span>
            </div>

            {members.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-2 border border-white/15 bg-white/[0.04] px-2.5 py-2 overflow-hidden"
                  >
                    {m.avatar_url ? (
                      <img
                        src={m.avatar_url}
                        alt={m.username}
                        className="w-6 h-6 rounded-full border border-[#001EFF] shrink-0 object-cover"
                      />
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-[#001EFF] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium truncate">{m.username}</span>
                      <span className="block font-mono-tech text-[8px] uppercase text-[#7C8BFF]">
                        {m.status || 'online'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-white/25 bg-white/[0.02] p-3.5 font-mono-tech text-[11px] text-white/70">
                {loading
                  ? 'Connecting to Discord Guild Widget JSON API...'
                  : 'Server is active — open the official widget or join directly via invite link below.'}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
            <a
              href={discord.inviteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#001EFF] text-white font-mono-tech text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase px-4 sm:px-5 py-3 border border-white/40 hover:bg-white hover:text-[#0B0C10] transition-colors w-full sm:w-auto"
            >
              JOIN {discord.inviteLabel} <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <button
              onClick={() => setShowIframe((v) => !v)}
              className="inline-flex items-center justify-center gap-2 bg-transparent text-white font-mono-tech text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase px-4 py-3 border border-white/30 hover:border-[#001EFF] hover:bg-[#001EFF]/20 transition-colors cursor-pointer w-full sm:w-auto"
            >
              {showIframe ? 'HIDE OFFICIAL WIDGET' : 'OPEN OFFICIAL WIDGET'}
            </button>
          </div>
        </div>

        {/* Right: Official Premade Discord Widget or Blueprint Stamp */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
          {showIframe ? (
            <div className="w-full max-w-[350px] border-2 border-[#001EFF] bg-[#1E1F22] overflow-hidden">
              <iframe
                src={discord.widgetIframeUrl}
                width="100%"
                height="400"
                allowTransparency="true"
                frameBorder="0"
                sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                title="murphy-home Discord Server Widget"
                className="w-full h-[380px] sm:h-[420px] block"
              />
            </div>
          ) : (
            <div className="w-full border border-white/20 bg-[#12141C] p-5 space-y-4">
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#7C8BFF]">
                <span>ENDPOINT // WIDGET.JSON</span>
                <SparkleStar className="w-4 h-4 text-[#001EFF]" />
              </div>
              <div className="font-mono-tech text-[11px] text-white/80 space-y-1.5 border-y border-dashed border-white/20 py-3">
                <div className="flex justify-between gap-2">
                  <span className="text-white/50">GUILD</span>
                  <span className="text-right font-semibold">{serverName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-white/50">INVITE</span>
                  <span className="text-[#7C8BFF]">{discord.inviteLabel}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-white/50">GUILD ID</span>
                  <span>{discord.serverId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-white/50">WIDGET</span>
                  <span>THEME: DARK / READY</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <BarcodeStamp code="MURPHY-HOME" dark />
                <button
                  onClick={() => setShowIframe(true)}
                  className="font-mono-tech text-[10px] tracking-[0.18em] text-[#7C8BFF] hover:text-white underline cursor-pointer"
                >
                  LOAD IFRAME ↘
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Live GitHub Repository Telemetry Strip
 * Automatically fetches latest public repositories from https://github.com/shynxptr
 */
export function GitHubLiveFeed({ username = 'shynxptr' }) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        if (active && Array.isArray(list)) {
          setRepos(list.filter((repo) => !repo.fork).slice(0, 6))
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [username])

  return (
    <div className="mt-10 border-2 border-[#0B0C10] bg-white shadow-[6px_6px_0px_#0B0C10]">
      <div className="bg-[#0B0C10] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.2em]">
        <span className="inline-flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#7C8BFF]" />
          LIVE GITHUB REPOSITORIES // @{username.toUpperCase()}
        </span>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="text-[#7C8BFF] hover:text-white inline-flex items-center gap-1"
        >
          VIEW ALL ON GITHUB <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      <div className="p-4 sm:p-5">
        {loading ? (
          <p className="font-mono-tech text-xs text-[#5C6275]">
            Syncing public repositories from github.com/{username}...
          </p>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {repos.map((repo, idx) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group border border-[#0B0C10] bg-[#F4F5F8] p-3.5 hover:bg-[#001EFF] hover:text-white transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-[0.18em] text-[#001EFF] group-hover:text-white/80 mb-1">
                    <span>REPO // 0{idx + 1}</span>
                    <span>{repo.language || 'CODE'}</span>
                  </div>
                  <h4 className="font-display font-bold text-sm uppercase tracking-tight truncate">
                    {repo.name}
                  </h4>
                  <p className="text-xs text-[#0B0C10]/75 group-hover:text-white/85 mt-1 line-clamp-2">
                    {repo.description || 'Discord bot / development repository on GitHub.'}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-[0.15em] pt-2 border-t border-dashed border-[#0B0C10]/25 group-hover:border-white/30">
                  <span>★ {repo.stargazers_count ?? 0}</span>
                  <span>OPEN REPO ↗</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tech text-xs text-[#5C6275]">
            <span>Explore Discord bots &amp; coding experiments directly on GitHub.</span>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#001EFF] text-white px-3 py-1.5 border border-[#0B0C10] hover:bg-[#0B0C10] transition-colors"
            >
              GITHUB.COM/{username.toUpperCase()} ↗
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

