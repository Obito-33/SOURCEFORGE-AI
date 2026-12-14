import { useRef, useState } from "react";
import { inspectArchive, type ArchiveReport } from "./lib/archiveInspector";
import { Activity, ArrowUpRight, Boxes, Braces, CheckCircle2, ChevronDown, CircleHelp, Code2, FileArchive, FileCode2, FolderGit2, Globe2, Layers3, Menu, PackageSearch, ScanSearch, ShieldCheck, Sparkles, UploadCloud, X } from "lucide-react";

type InputKind = "APK" | "Website URL" | "ZIP Project" | "GitHub Repository";
const inputKinds: { name: InputKind; detail: string; icon: typeof PackageSearch; accept?: string }[] = [
  { name: "APK", detail: "Inspect app package & resources", icon: PackageSearch, accept: ".apk" },
  { name: "Website URL", detail: "Explore accessible frontend assets", icon: Globe2 },
  { name: "ZIP Project", detail: "Unpack and map project files", icon: FileArchive, accept: ".zip" },
  { name: "GitHub Repository", detail: "Analyze a repository you can access", icon: FolderGit2 }
];

export default function App() {
  const [kind, setKind] = useState<InputKind>("ZIP Project");
  const [url, setUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [report, setReport] = useState<ArchiveReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("Choose an input source to begin a new analysis.");
  const [mobileOpen, setMobileOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const selected = inputKinds.find(x => x.name === kind)!;
  const chooseKind = (name: InputKind) => { setKind(name); setFileName(""); setSelectedFile(null); setReport(null); setNotice(`${name} selected. Add your source to prepare an analysis.`); };

  const startAnalysis = async () => {
    setReport(null);
    if (kind === "Website URL" || kind === "GitHub Repository") {
      if (!url.trim()) { setNotice("Please enter a URL first."); return; }
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error();
      } catch { setNotice("Enter a valid http:// or https:// URL."); return; }
      setNotice("URL validation is ready. Website and GitHub fetching will be connected in a later phase.");
      return;
    }
    if (!selectedFile) { setNotice(`Choose a ${kind === "APK" ? ".apk" : ".zip"} file first.`); return; }
    setBusy(true);
    try {
      const result = await inspectArchive(selectedFile);
      setReport(result);
      setNotice(`Local inspection complete: ${result.totalFiles} files and ${result.folders} folders found.`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not inspect this archive.");
    } finally {
      setBusy(false);
    }
  };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Braces size={21}/></div><div><strong>SOURCEFORGE<span> AI</span></strong><small>PROJECT INTELLIGENCE</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <button className="nav-item active"><Activity size={17}/> Overview <span className="nav-dot"/></button>
      <button className="nav-item" onClick={() => setNotice("Analysis history will appear here after the analysis engine is implemented.")}><Layers3 size={17}/> Analysis history</button>
      <button className="nav-item" onClick={() => setNotice("Project explorer will be available after a project has been analyzed.")}><Code2 size={17}/> Project explorer</button>
      <div className="sidebar-bottom"><div className="secure-card"><ShieldCheck size={18}/><div><b>Your files, your control</b><p>Only analyze software you own or are authorized to inspect.</p></div></div><div className="profile"><div className="avatar">SF</div><div><b>Personal workspace</b><small>Free development preview</small></div><ChevronDown size={15}/></div></div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="menu-button" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><span className="status"><i/> SYSTEM PREVIEW</span><button className="help-button" onClick={() => setNotice("SOURCEFORGE AI helps inspect project files and explain their structure. Some code may be reconstructed, not recovered.")}><CircleHelp size={17}/> Help</button></div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> SOFTWARE REVERSE-ENGINEERING WORKSPACE</div><h1>Understand any project.<br/><em>Rebuild with clarity.</em></h1><p>Inspect source files, map project structure, and use AI to understand how software is put together.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><Braces size={46}/></div><span className="float-chip chip-one"><FileCode2 size={15}/> SOURCE</span><span className="float-chip chip-two"><Sparkles size={15}/> AI MAP</span></div></section>
        <section className="section-heading"><div><div className="eyebrow">START HERE</div><h2>New analysis</h2><p>Select what you want SOURCEFORGE AI to inspect.</p></div><span className="step-label">01 <span>/</span> 03</span></section>
        <div className="input-grid">{inputKinds.map(item => { const Icon = item.icon; return <button key={item.name} className={`input-card ${kind === item.name ? "selected" : ""}`} onClick={() => chooseKind(item.name)}><div className="input-icon"><Icon size={20}/></div><div className="input-copy"><b>{item.name}</b><small>{item.detail}</small></div><span className="radio-mark">{kind === item.name && <CheckCircle2 size={17}/>}</span></button>; })}</div>
        <section className="source-panel"><div className="panel-top"><div><h3>{kind === "Website URL" ? "Enter website address" : kind === "GitHub Repository" ? "Connect a repository" : `Upload your ${kind === "APK" ? "APK package" : "ZIP project"}`}</h3><p>{kind === "Website URL" ? "We can only inspect pages and assets publicly accessible to the analyzer." : kind === "GitHub Repository" ? "Use a public repository URL or one you are authorized to access." : "Choose a local file to prepare it for inspection."}</p></div><span className="source-type">{kind.toUpperCase()}</span></div>
          {(kind === "Website URL" || kind === "GitHub Repository") ? <div className="url-entry"><div className="url-input"><Globe2 size={18}/><input value={url} onChange={e => setUrl(e.target.value)} placeholder={kind === "Website URL" ? "https://example.com" : "https://github.com/owner/repository"}/></div><button className="primary-button" onClick={startAnalysis}>Prepare analysis <ArrowUpRight size={17}/></button></div> : <button className="drop-zone" onClick={() => fileRef.current?.click()}><input ref={fileRef} type="file" accept={selected.accept} hidden onChange={e => { const file = e.target.files?.[0] ?? null; setSelectedFile(file); setFileName(file?.name ?? ""); setReport(null); }}/><div className="upload-icon"><UploadCloud size={23}/></div><b>{fileName || "Click to browse your files"}</b><span>{fileName ? "File selected" : kind === "APK" ? "APK package · Select one file" : "ZIP archive · Select one file"}</span></button>}
          {kind !== "Website URL" && kind !== "GitHub Repository" && <div className="panel-footer"><span><ShieldCheck size={14}/> File handling will be local-first where supported</span><button className="primary-button" onClick={startAnalysis}>{busy ? "Inspecting..." : "Inspect archive"} <ArrowUpRight size={17}/></button></div>}
          <div className="notice" role="status"><Activity size={15}/>{notice}</div>\n          {report && <section className="report-panel" aria-live="polite"><div className="report-heading"><h3>Local archive report</h3><span>ON THIS DEVICE</span></div><div className="report-stats"><div><b>{report.totalFiles}</b><small>Files</small></div><div><b>{report.folders}</b><small>Folders</small></div><div><b>{report.sourceFiles}</b><small>Source</small></div><div><b>{report.configFiles}</b><small>Config</small></div><div><b>{report.assets}</b><small>Assets</small></div></div><h4>File map (first 500 files)</h4><div className="file-map">{report.entries.map(entry => <div className="file-row" key={entry.path}><span>{entry.path}</span><small>{entry.category}</small></div>)}</div>{report.previewText && <><h4>Source preview: {report.previewPath}</h4><pre className="source-preview">{report.previewText}</pre></>}{report.warnings.map(warning => <p className="report-warning" key={warning}>{warning}</p>)}</section>}
        </section>
        <section className="capabilities"><div className="section-heading compact"><div><div className="eyebrow">TOOLKIT</div><h2>What you can explore</h2></div><span className="coming-label">BUILDING IN PHASES</span></div><div className="cap-grid"><div><ScanSearch/><b>Project analysis</b><p>Inspect files, folders, assets and dependencies.</p></div><div><Braces/><b>Code explanations</b><p>Understand what source code does in plain language.</p></div><div><Boxes/><b>Reconstruction</b><p>Recreate editable files while labeling generated code.</p></div><div><FileArchive/><b>Export project</b><p>Package an organized project as a ZIP archive.</p></div></div></section>
        <footer><span>© 2026 SOURCEFORGE AI</span><span>Built for transparent project understanding <Sparkles size={13}/></span></footer>
      </div>
    </main>
  </div>;
}