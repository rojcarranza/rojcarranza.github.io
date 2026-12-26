# rojcarranza.github.io

Roj Carranza's CV on the web: experience, skills and certificates, on one page that looks like a terminal session.

![The home page: a portrait in amber dots beside the headline, links to LinkedIn, GitHub, email and a PDF, then the certificates](docs/home-page.png)

## Read it

There is nothing to install.

- Open <https://rojcarranza.github.io>.
- Follow the bar at the top to jump to a section.
- Choose **Save as PDF** to keep a copy or print it.
- At the end of the page, type `help` in the prompt to move around by keyboard. The prompt needs JavaScript; everything else works without it.

## Run it on your computer

You need Node.js 24, Python 3 and Git.

```sh
git clone https://github.com/rojcarranza/rojcarranza.github.io.git
cd rojcarranza.github.io
npm ci
npm start                     # http://127.0.0.1:4173
npm test -- --project=chrome  # page checks, in the Chrome you have
```

## Change it

- `site/` is the whole website, in plain HTML and CSS with no build step.
- `cv/` lays the same words out as the PDF. After changing the words, run `npm run pdf`.
- A pull request runs the page checks in three browser engines, and a merge into `main` publishes `site/`.

No rule is proved for this site: it is a set of fixed pages, and its page checks are what it is held to.

## More

- [The plan](VISION.md), and what the first version had to do
- [Decisions](docs/decisions/)
- [Retrospective of version 1.0.0](docs/retros/1.0.0.md)
- [Changelog](CHANGELOG.md) and [releases](https://github.com/rojcarranza/rojcarranza.github.io/releases)
- [Rules for working on this repository](AGENTS.md)
