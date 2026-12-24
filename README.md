![What is this](https://i.imgur.com/nuh6NCk.gif)

# Tenant Dashboard Prototype

This is my envisioning/POC of what I imagine would help fresh tenants in the big brave MENA property world. I created a dashboard that is accessible by tenants, which shows important information pertaining to the property and related requests. The dashboard gives an overview of what rent payments are due, the status of any maintenance requests and information about the property itself which one can use to refer to for any documentation easily. The dashboard also displays news from the region with pagination implemented (sample stories, unless you set a key, see below). Other pages includes request forms for work orders and moving out, filterable/sortable Receipt history and a Document page that shows how an online storage for important documents could look.

All data is sample data: the receipts, documents, property details and payment dates are fixed or calculated in the code, and the forms send nothing.

## Technologies used:

- ReactJS 18, built with Vite 8
- Ant Design 4 (Makes it easier to scale enterprise level apps)
- React Router 7
- Auth0 for Login authentication (auth0-react 2)
- Moment 2 for date calculations
- Ant Design Icons 4
- Less 4 for the Ant Design theme
- tsParticles 4...for some fancy animations on the splash screen


## Give me more details!


https://user-images.githubusercontent.com/11574237/161205314-8a9fcd46-68d0-4483-8270-3dd2ba38a7ad.mp4


On launch, a splash screen will be displayed (prettified with Particle js) with a button that leads to the dashboard. With Auth0 values set, users sign up or log in there first. Without them the app is a demo that opens without a login.

Built with React and Ant Design, tenants can navigate through the UI to see info on their past payments(and even upcoming), maintenance requests status and so on. I've used react router for page routing and emulated responsive behavior as much as possible thanks to the ant design component library. Forms can be interacted with and validation rules are applied for the various input fields. The receipt history table can be filtered/sorted so that tenants can keep track of their categorized expenses without a fuss.

![How to use](https://i.imgur.com/mn2lQS3.gif)

## How to get this up and running on my machine?

You need Node 20.19+, 22.13+ or 24+.

Just clone this repo: `git clone https://github.com/NigelMarshal/tenant-proto.git`

`cd` into the cloned folder: `cd tenant-proto`

run `npm install` to install the necessary packages

and then run `npm start` to boot up local server. Open http://localhost:3000, which will load the splash screen. No settings are needed for the demo. If port 3000 is busy, `npm start` stops with an error, because the Auth0 login only comes back to that port.

`npm run build` puts the finished site in the `build` folder, `npm run preview` serves that folder on http://localhost:4173, `npm run lint` checks the code and `npm test` runs the tests.

### Optional: login and live news

Copy `.env.example` to `.env` and fill in what you need. Git ignores `.env`.

- `REACT_APP_AUTH0_DOMAIN` and `REACT_APP_AUTH0_CLIENT_ID` turn on the login. They come from your own Auth0 application (single page application). It must allow http://localhost:3000 as callback, logout and web origin address, and http://localhost:4173 too if you want to log in under `npm run preview`.
- `RAPIDAPI_NEWS_KEY` shows live news from RapidAPI under `npm start`. The local server adds the key, so it never reaches the browser. The built site always shows sample news.

And you're all ready to go!
