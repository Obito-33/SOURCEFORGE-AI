import JSZip from "jszip";

export type ArchiveEntry = {
  path: string;
  size: number;
  category: "source" | "config" | "asset" | "other";
};

export type ArchiveReport = {
  totalFiles: number;
  folders: number;
  sourceFiles: number;
  configFiles: number;
  assets: number;
  entries: ArchiveEntry[];
  previewPath: string | null;
  previewText: string | null;
  warnings: string[];
};

const sourceExtensions = new Set([".js", ".jsx", ".ts", ".tsx", ".py", ".java", ".kt", ".cs", ".cpp", ".c", ".h", ".go", ".rs", ".php", ".rb", ".swift", ".dart", ".html", ".css", ".scss", ".vue", ".svelte", ".sql", ".sh"]);
const configNames = new Set(["package.json", "tsconfig.json", "vite.config.ts", "webpack.config.js", "pyproject.toml", "requirements.txt", "cargo.toml", "pom.xml", "build.gradle", "manifest.json"]);

function extension(path: string): string {
  const name = path.split("/").pop()?.toLowerCase() ?? "";
  const dot = name.lastIndexOf(".");
  return dot >= 0 ? name.slice(dot) : "";
}

export async function inspectArchive(file: File): Promise<ArchiveReport> {
  if (file.size > 250 * 1024 * 1024) {
    throw new Error("For this browser preview, choose an archive smaller than 250 MB.");
  }

  const zip = await JSZip.loadAsync(file, { checkCRC32: false });
  const files = Object.values(zip.files).filter((entry) => !entry.dir);
  const warnings: string[] = [];
  const entries: ArchiveEntry[] = files.map((entry) => {
    const ext = extension(entry.name);
    const baseName = entry.name.split("/").pop()?.toLowerCase() ?? "";
    let category: ArchiveEntry["category"] = "other";
    if (configNames.has(baseName) || baseName.endsWith(".config")) category = "config";
    else if (sourceExtensions.has(ext)) category = "source";
    else if (/\.(png|jpe?g|gif|webp|svg|ico|mp3|wav|mp4|pdf|ttf|woff2?)$/i.test(entry.name)) category = "asset";
    const internalData = (entry as unknown as { _data?: { uncompressedSize?: number } })._data;
    return { path: entry.name, size: internalData?.uncompressedSize ?? 0, category };
  }).sort((a, b) => a.path.localeCompare(b.path));

  const previewCandidate = entries.find((entry) => entry.category === "source" && entry.size <= 160_000);
  let previewText: string | null = null;
  if (previewCandidate) {
    const item = zip.file(previewCandidate.path);
    if (item) previewText = (await item.async("text")).slice(0, 12_000);
  }

  if (files.length > 10_000) warnings.push("Large archive: only the file list is summarized in this preview.");
  if (file.name.toLowerCase().endsWith(".apk")) {
    warnings.push("APK files are ZIP containers, but AndroidManifest.xml may be binary. This preview does not decompile DEX bytecode.");
  }
  warnings.push("This is a local archive inventory, not a complete reverse-engineering or recovery process.");

  return {
    totalFiles: files.length,
    folders: Object.values(zip.files).filter((entry) => entry.dir).length,
    sourceFiles: entries.filter((entry) => entry.category === "source").length,
    configFiles: entries.filter((entry) => entry.category === "config").length,
    assets: entries.filter((entry) => entry.category === "asset").length,
    entries: entries.slice(0, 500),
    previewPath: previewCandidate?.path ?? null,
    previewText,
    warnings
  };
}
