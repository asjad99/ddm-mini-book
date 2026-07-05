# Dynamic Decision Making Mini-Book

MkDocs Material site for the Dynamic Decision Making mini-book.

## Local Preview

```bash
python3 -m venv .venv-mkdocs
.venv-mkdocs/bin/python -m pip install -r requirements.txt
.venv-mkdocs/bin/mkdocs serve --dev-addr 127.0.0.1:8000
```

Open <http://127.0.0.1:8000/>.

## Build

```bash
.venv-mkdocs/bin/mkdocs build --strict
```

## Publish On GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository settings, enable **Pages** with **GitHub Actions** as the source.
3. Push to `main` or `master`.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys the site.

