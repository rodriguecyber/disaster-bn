import axios from "axios";
import env from "../config/env";

export const platformAPIClient = axios.create({
  baseURL: env.platform_api_url,
  timeout: 120000,
  headers: {
    Authorization: `Key ${env.pi_api_key}`,
    "Content-Type": "application/json"
  },
});