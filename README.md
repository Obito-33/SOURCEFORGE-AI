# SOURCEFORGE AI

**Understand any project. Rebuild with clarity.**

SOURCEFORGE AI is planned as a web and Windows desktop workspace for inspecting software projects, explaining code, and reconstructing editable project files from evidence.

## Current development status

### Phase 1 — Foundation
- [x] Repository created on the `main` branch.
- [x] React + TypeScript + Vite web workspace scaffold.
- [x] Responsive dark developer-tool dashboard.
- [x] Input selection UI for APK, website URL, ZIP and GitHub repository.
- [ ] Confirm dependencies install and the production build passes in CI.
- [x] FastAPI backend foundation (`/api/health` and `/api/capabilities`).
- [x] GitHub Actions build workflow added; first run exposed and is fixing an npm cache/lockfile configuration issue.
- [ ] Confirm a successful production build and add automated tests.

### Planned capabilities
- APK package inspection and resource extraction.
- Website frontend inspection for publicly accessible pages and assets.
- ZIP project extraction and file mapping.
- GitHub repository inspection for repositories the user can access.
- AI-assisted code explanations and project maps.
- Editable reconstruction with a clear distinction between recovered and generated files.
- ZIP export and Windows desktop packaging.

## Important limitations and safe use

SOURCEFORGE AI cannot promise perfect recovery. Private server-side code, inaccessible resources, secrets, and original development history cannot be reconstructed automatically. Generated or inferred files must be labeled as AI-generated rather than recovered. Only inspect software and assets you own or are authorized to analyze.

## Development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
npm run build
```

The web UI can inspect ZIP/APK archive containers locally in the browser, list files, classify common source/config/assets, and preview one small source file. APK bytecode decompilation, website/GitHub fetching, AI explanations, project reconstruction, ZIP export, and Windows desktop packaging are not yet connected.
