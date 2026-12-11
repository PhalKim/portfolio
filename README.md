# Phal Kim · NOC Engineer Portfolio

A static portfolio site styled like a network monitoring dashboard. It is plain HTML, CSS, and JavaScript with no build step and no external scripts.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Edit your details

All content lives in `index.html`. Search for `EDIT` comments and replace every `[bracketed placeholder]`:

- Location on the status board
- Experience: roles, companies, dates, and bullet points
- Incident and project highlights: problem, action, result
- Certifications and education
- Contact email and LinkedIn URL

Colors are CSS variables at the top of `styles.css`.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://phalkim.github.io/portfolio/`.
