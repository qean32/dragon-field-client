import { Save } from "../../../bindings/dfforge/pkg/service/tokenservice"

export const setToken = ({
    accessToken,
    refreshToken
}: {
    accessToken: string,
    refreshToken: string
}) => {
    Save(accessToken, refreshToken)
}
