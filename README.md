# BENSON TECHY MD

A deployable Node.js service for the BENSON TECHY MD bot project.

## Deploy to Heroku

Use the Heroku deploy button to create an app from this repository:

[![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/hanstechy1/BENSON-TECHY-MD)

The app uses the Node.js buildpack from `app.json` and starts with `npm start`.
After deployment, set these Config Vars in the Heroku dashboard if needed:

| Config Var | Required | Description |
| --- | --- | --- |
| `PREFIX` | Yes | Bot command prefix (defaults to `.` in `app.json`) |
| `SESSION_ID` | No | WhatsApp session payload |
| `OWNER_NUMBER` | No | Owner phone number, without `+` or spaces |

## Run with Docker

The included `Dockerfile` listens on port `3000` by default:

```sh
docker build -t benson-techy-md .
docker run --rm -p 3000:3000 -e PREFIX=. benson-techy-md
```

Open [http://localhost:3000](http://localhost:3000) to view the service.

## Run locally

```sh
npm install
npm start
```

Set `PORT` to override the default port `3000`. Deployment settings are defined in
`app.json`, `heroku.yml`, and `Dockerfile`.
