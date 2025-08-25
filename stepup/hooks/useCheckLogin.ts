import { getInfo } from "./useLocalStorage";

const checkLogin = async () => {
    try {
        const info = await getInfo("USER_KEY");
        if (info) {
            //redirect to login 
            return true
        }
        return false
    } catch (err) {
        new Error(err as any)
        return false
    }
}

export default checkLogin; 