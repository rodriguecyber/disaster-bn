import { IAuthResponse, IAuthResult } from "../types/Auth";
import { platformAPIClient } from "./platformAPIclient";

const verifyuser = async(authResult: IAuthResult): Promise<{username:string,uid:string}>=>{
    try {
            await platformAPIClient.get("/v2/me", {
                headers: { Authorization: `Bearer ${authResult.accessToken}` },
            });
            return authResult.user
        } catch (error) {
            throw new Error("Invalid access token");
        }
}
export default verifyuser
