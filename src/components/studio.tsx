"use client";

import Link from "next/link";
import {
  AudioLines, BookOpen, ChevronRight, Clock3, Download,
  Folder, FolderOpen, Heart, Image as ImageIcon, LayoutGrid, List,
  MoreHorizontal, Play, Plus, Search, Scissors, Sparkles, Video, WandSparkles,
  X, Volume2, PanelsTopLeft, SlidersHorizontal, Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const presets = ["Dolly Zoom", "Neon City", "FPV Drone", "Bullet Time", "360 Orbit", "Handheld", "Crash Zoom", "In the Dark", "CGI Breakdown", "Slow Motion"];
const gradients = ["sunset", "neon", "sky", "mint", "ember", "violet", "steel", "sand", "ocean", "rose"];
const campaigns = [
  ["AURORA 2.0 IS HERE", "Cinematic 1080p video with native audio, from a single prompt", "aurora"],
  ["START AND END FRAMES", "Pin the first and last shot, and let the model direct what happens between", "sand"],
  ["250+ CAMERA PRESETS", "Dolly zooms, FPV drones and bullet time, applied in one click", "ocean"],
];
const nav = [["Explore", "/"], ["Video", "/video"], ["Image", "/image"], ["Audio", "/audio"]];

function Header({ section }: { section: string }) {
  return <header className="topbar">
    <Link href="/" className="brand"><span className="brand-icon"><PanelsTopLeft /></span><b>OpenStudio</b></Link>
    <nav className="topnav">{nav.map(([name, href]) => <Link key={name} className={(section === name.toLowerCase() || (section === "explore" && name === "Explore")) ? "active" : ""} href={href}>{name}</Link>)}</nav>
    <div className="header-actions"><div className="searchbox"><Search /><Input placeholder="Search" /><kbd>⌘</kbd><kbd>K</kbd></div><Link href="/assets"><Button variant="secondary"><FolderOpen />Assets</Button></Link><button className="profile" aria-label="Profile" /></div>
  </header>;
}

function Tile({ title, index, tall = false }: { title: string; index: number; tall?: boolean }) {
  return <div className={`art-tile gradient-${gradients[index % gradients.length]} ${tall ? "tall" : ""}`}><span>{title}</span></div>;
}

function Explore() {
  const tools = [
    [Video, "Create Video", "Turn a prompt or image into video", "/video"],
    [Scissors, "Edit Video", "Restyle, extend or swap elements", "/video"],
    [ImageIcon, "Image", "Generate stills to use as frames", "/image"],
    [AudioLines, "Audio", "Add voice, music and sound effects", "/audio"],
  ] as const;
  return <main className="explore">
    <section className="campaign-grid">{campaigns.map(([title, subtitle, style], i) => <article key={title}><div className={`campaign-art gradient-${style}`}>{i === 0 && <Button className="lime">Try now</Button>}</div><h3>{title}</h3><p>{subtitle}</p></article>)}</section>
    <section className="tool-grid">{tools.map(([Icon, title, desc, href], i) => <Link href={href} key={title} className={`tool-card ${i === 0 ? "selected" : ""}`}><Icon /><div>{i === 0 && <Badge>NEW</Badge>}<h3>{title}</h3><p>{desc}</p></div></Link>)}</section>
    <section className="section-block"><div className="section-heading"><h2>Trending presets</h2><Link href="/video/presets">View all <ChevronRight /></Link></div><div className="trending-grid">{presets.slice(0, 6).map((p, i) => <Link href="/video/presets" key={p}><Tile title={p} index={i} tall /></Link>)}</div></section>
    <section className="section-block"><div className="section-heading"><h2>Made for your next idea</h2><Link href="/image">Explore images <ChevronRight /></Link></div><div className="trending-grid">{presets.slice(2, 8).map((p, i) => <Tile title={["Dreamscape", "Soft focus", "Studio portrait", "Analog film", "Color study", "Still life"][i]} index={i + 3} tall key={p} />)}</div></section>
  </main>;
}

function SettingsPanel({ section }: { section: string }) {
  const label = section === "image" ? "Create Image" : section === "audio" ? "Create Audio" : "Create Video";
  return <aside className="settings-panel">
    <div className="editor-tabs"><span className="current">{label}</span><span>{section === "video" ? "Edit Video" : "My creations"}</span></div>
    <div className="model-card gradient-steel"><Button variant="secondary" size="sm"><WandSparkles />Change</Button><strong>GENERAL</strong><span>{section === "audio" ? "Vocal Studio" : section === "image" ? "Aurora Image" : "Aurora 2.0"}</span></div>
    {section === "video" && <div className="frame-pair"><div><ImageIcon />Start frame <small>Optional</small></div><div><ImageIcon />End frame <small>Optional</small></div></div>}
    <Card className="prompt-card"><label>Prompt</label><Textarea placeholder={section === "audio" ? "Describe the sound you want to create..." : section === "image" ? "Describe the image you want to create..." : "Describe your video, like “A woman walking through a neon-lit city”. Add elements using @"} /><div className="prompt-actions"><Button variant="secondary" size="sm"><Sparkles />Enhance on</Button><Button variant="secondary" size="sm"><Volume2 />On</Button><Button variant="secondary" size="sm">@ Elements</Button></div></Card>
    <button className="model-row"><span>Model<strong>{section === "video" ? "Aurora 2.0" : section === "image" ? "Aurora Image" : "Vocal Studio"}</strong></span><ChevronRight /></button>
    <div className="option-row"><Button variant="secondary"><Clock3 />8s</Button><Button variant="secondary"><PanelsTopLeft />16:9</Button><Button variant="secondary"><SlidersHorizontal />1080p</Button></div>
    <Button className="generate"><Sparkles />Generate <span>✦ 30</span></Button>
  </aside>;
}

function HowItWorks() {
  return <div className="how-content"><h1>MAKE VIDEOS IN ONE CLICK</h1><p>250+ presets for camera control, framing, and high-quality VFX — or use the general preset for manual control.</p><div className="steps">{["ADD IMAGE", "CHOOSE PRESET", "GET VIDEO"].map((s, i) => <div key={s}><div className={`step-art gradient-${gradients[i]}`}>{i === 0 ? <Upload /> : i === 2 ? <Play /> : <div className="preset-preview" />}</div><h3>{s}</h3><p>{["Upload or generate an image to start your animation", "Pick a preset to control your image movement", "Click generate to create your final animated video!"][i]}</p></div>)}</div></div>;
}

function PresetsView() {
  return <div className="inner-view"><div className="preset-toolbar"><div className="preset-categories"><b>Aurora 2.0 <Badge>NEW</Badge></b><span>Aurora 2.0 Turbo <Badge>NEW</Badge></span><span>Drift 1.5 Fast</span><span>Drift 1.5</span><span>Lumen Pro</span></div><Input placeholder="⌕  Search presets" /><Link href="/video"><Button variant="secondary" size="icon"><X /></Button></Link></div><div className="preset-grid">{["General", ...presets, ...presets].map((p, i) => <Tile key={`${p}-${i}`} title={p} index={i + 6} tall />)}</div></div>;
}

function HistoryView() {
  return <div className="history-view"><div className="history-head"><span className="active-pill"><Folder />History</span><span><BookOpen />How it works</span><div><Button variant="secondary"><List />List</Button><Button variant="ghost"><LayoutGrid />Grid</Button></div></div><div className="history-layout"><div className="history-items"><div className="progress-preview"><div><span className="lime-dot" />In progress<h3>Aurora 2.0</h3><Progress value={42} /><small>Generating your video · 42%</small></div></div><div className="history-art gradient-sand"><Button variant="secondary" size="icon"><Play /></Button></div></div><aside><b>In progress</b><h3>Aurora 2.0</h3><Badge>1080p</Badge> <Badge>8.0s</Badge><Badge>16:9</Badge><p>Just now</p><SeparatorLine /><h3>Drift 1.5</h3><Badge>720p</Badge> <Badge>7.0s</Badge><p>Nov 26, 2026</p></aside></div></div>;
}
function SeparatorLine() { return <div className="separator-line" />; }

function Editor({ section, view }: { section: string; view: string }) {
  return <main className="editor-layout"><SettingsPanel section={section} /><section className={`workspace ${view ? "with-view" : ""}`}>
    {view === "presets" ? <PresetsView /> : view === "history" ? <HistoryView /> : view === "details" ? <DetailsView /> : <><div className="workspace-tabs"><Link href={`/${section}/history`}><Folder />History</Link><Link className="active-pill" href={`/${section}`}><BookOpen />How it works</Link></div><HowItWorks /></>}
  </section></main>;
}
function DetailsView() {
  return <div className="details-screen"><div className="details-video gradient-sunset"><div className="video-controls"><Play /> 0:03 / 0:07 <div className="scrubber" /> <Volume2 /></div></div><aside><div className="author"><div className="author-avatar" /><span><b>mayaokafor</b><small>Author</small></span><X /></div><Card className="prompt-card"><b>PROMPT</b><p>A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.</p></Card><Card className="meta-card">{["Model|Drift 1.5", "Preset|General", "Duration|7.0s", "Resolution|720p · 16:9", "Created|Nov 26, 2026"].map(x => <div key={x}>{x.split("|")[0]}<b>{x.split("|")[1]}</b></div>)}</Card><div className="detail-actions"><Button className="generate">↻ Recreate</Button><Button variant="secondary"><ImageIcon />Reference</Button><Button variant="secondary"><Download />Download</Button><Button variant="secondary"><Heart /></Button><Button variant="secondary"><MoreHorizontal /></Button></div></aside></div>;
}

function Assets() {
  return <main className="assets-page"><div className="section-heading"><div><h1>Assets</h1><p>Your generated images, videos, and audio in one place.</p></div><Button className="generate"><Plus />Create new</Button></div><div className="asset-tabs"><Button variant="secondary">All assets</Button><Button variant="ghost"><Video />Videos</Button><Button variant="ghost"><ImageIcon />Images</Button><Button variant="ghost"><AudioLines />Audio</Button></div><div className="asset-grid">{presets.slice(0, 8).map((p, i) => <div key={p}><Tile title="" index={i} /><b>{p}</b><p>{i % 2 ? "Image · Yesterday" : "Video · Nov 26, 2026"}</p></div>)}</div></main>;
}

export default function Studio({ section, view }: { section: string; view: string }) {
  const valid = ["explore", "video", "image", "audio", "assets"].includes(section) ? section : "explore";
  return <div className="studio"><Header section={valid} />{valid === "explore" ? <Explore /> : valid === "assets" ? <Assets /> : <Editor section={valid} view={view} />}</div>;
}
