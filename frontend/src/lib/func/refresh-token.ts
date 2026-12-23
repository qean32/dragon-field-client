import { authService } from "@/service"
import { toast_ } from "./toast"

export const refreshToken = async () => {
    authService.refresh().then(() => { toast_("Обновление рефреш токена..") }).catch(err => { toast_("Обновление рефреш " + err) })
}
