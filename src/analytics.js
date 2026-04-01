import ReactGA from "react-ga4";

export const initGA = () => {
  ReactGA.initialize("G-EZ1JGMWT0T"); 
};

export const logPageView = (pagePath) => {
  ReactGA.send({ hitType: "pageview", page: pagePath });
};