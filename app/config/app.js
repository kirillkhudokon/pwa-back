// check required fields in pr.env

export const APP_PORT = process.env.APP_PORT;
export const APP_HOST = process.env.APP_HOST;
export const APP_PROTOCOL = process.env.APP_PROTOCOL;

export const APP_URL = `${APP_PROTOCOL}://${APP_HOST}`;

export const APP_CLIENT_HOST = process.env.APP_CLIENT_HOST;