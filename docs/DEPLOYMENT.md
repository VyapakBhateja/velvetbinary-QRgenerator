# Deployment — GitHub Pages

## Hosting model

The application is a static site. GitHub Pages can serve the repository directly; no server or environment secrets are needed.

## Workflow

The repository includes `.github/workflows/deploy.yml`, which builds a Pages artifact from the repository root and deploys it when changes are pushed to `main`.

## One-time repository setup

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push to `main` (or manually run the workflow from the Actions tab).
4. Open the deployed Pages URL shown in the workflow summary.

For a project site, the expected URL format is:

`https://vyapakbhateja.github.io/velvetbinary-QRgenerator/`

## Local preview

Run a local static server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Troubleshooting

- **404:** Confirm Pages is configured to use GitHub Actions and inspect the latest workflow run.
- **Missing CSS/JS:** Use relative asset paths, as in this project.
- **QR library unavailable:** Check CDN connectivity or vendor the pinned library locally.
- **Download fails:** Test from a local HTTP server or deployed HTTPS page; do not rely on file:// behaviour.
