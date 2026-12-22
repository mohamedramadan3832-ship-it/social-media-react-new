
export interface CreatedPost {
    body: string;
    privacy: 'public' | 'private';
    user: string;
    sharedPost: string | null;
    likes: string[];
    _id: string;
    createdAt: string;
    likesCount: number;
    isShare: boolean;
    id: string;
}