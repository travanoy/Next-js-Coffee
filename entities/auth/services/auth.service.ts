import { api } from "@/shared/api/api-instance"
import { GithubUser } from "../types/users-github.type"
const githubAuthService = {
    getGithubUser: async (code: string) => {
        const response = await api.get<GithubUser>("/users/github", {
            params: {
                code,
            },
        })
        return response.data
    },
    createGithubUser: async (user: GithubUser) => {
        const response = await api.post<GithubUser>("/users/github", user)
        return response.data
    }
}

export default githubAuthService
