export interface Profile {
    _id: string,
    name: string,
    username: string,
    email: string,
    handle: string,
    bio: string,
    avatar?: string,
    verified: boolean,
    createdAt: Date,
    updatedAt: Date
}
