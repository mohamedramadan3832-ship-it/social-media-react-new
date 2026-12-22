/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/preserve-manual-memoization */
import { Avatar, Button, Card, CardBody, addToast } from "@heroui/react";
import { Bookmark, CalendarDays, FileText, Mail, UserRound, Users } from "lucide-react";
import { useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import PostCard from "../../components/postCard";
import { authContext } from "../../contexts/authContext";
import { timeAgo } from "../../helpers/data";
import type { Post } from "../../interfaces/post";
import { commentService } from "../../services/commentService";
import { postsService } from "../../services/postServices";
import { profileService } from "./profileService";

type ProfileTab = "posts" | "about";

const TABS: { key: ProfileTab; label: string }[] = [
    { key: "posts", label: "Posts" },
    { key: "about", label: "About" },
];

function formatJoinDate(date: string) {
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** Compact count like "1.2K" so long numbers don't break the header. */
function formatCount(value: number) {
    return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

/** One line in the Intro card: icon + sentence, like Facebook's intro list. */
function IntroRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
    return (
        <li className="flex items-center gap-3 text-[15px] text-default-700">
            <span className="shrink-0 text-default-500">{icon}</span>
            <span className="min-w-0 break-words">{children}</span>
        </li>
    );
}

/** A labelled value used in the About tab. */
function Detail({ icon, label, value }: { icon: ReactNode; label: string; value?: string }) {
    return (
        <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-default-100 text-default-600">
                {icon}
            </span>
            <div className="min-w-0">
                <p className="break-words text-[15px] font-medium text-default-900">{value || "Not provided"}</p>
                <p className="text-[13px] text-default-500">{label}</p>
            </div>
        </div>
    );
}

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <Card shadow="none" radius="lg" className={`border border-default-200/70 bg-white shadow-sm dark:bg-[#242526] ${className}`}>
            <CardBody className="p-4">{children}</CardBody>
        </Card>
    );
}

export default function ProfilePage() {
    const { user } = useContext(authContext);
    const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    const loadProfilePosts = useCallback(async () => {
        if (!user?._id) return;

        setIsLoading(true);
        setErrorMessage("");
        try {
            setPosts(await profileService.getPostsByUser(user._id));
        } catch {
            setErrorMessage("Could not load your posts. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [user?._id]);

    useEffect(() => {
        loadProfilePosts();
    }, [loadProfilePosts]);

    async function deletePost(postId: string) {
        try {
            await postsService.deletePost(postId);
            setPosts((currentPosts) => currentPosts.filter((post) => post._id !== postId));
            addToast({ title: "Post deleted", description: "Your post was deleted successfully.", color: "success" });
        } catch {
            addToast({ title: "Could not delete post", description: "Please try again.", color: "danger" });
        }
    }

    async function deleteComment(postId: string, commentId: string) {
        try {
            await commentService.deleteComment(postId, commentId);
            await loadProfilePosts();
        } catch {
            addToast({ title: "Could not delete comment", description: "Please try again.", color: "danger" });
        }
    }

    if (!user) {
        return (
            <main className="flex min-h-96 items-center justify-center bg-[#f0f2f5] px-4 py-12 dark:bg-[#18191a]">
                <Panel className="w-full max-w-md">
                    <div className="flex flex-col items-center gap-3 p-6 text-center">
                        <Avatar name="User" size="lg" />
                        <h1 className="text-xl font-semibold">Loading your profile...</h1>
                        <p className="text-sm text-default-500">Your profile details will appear in a moment.</p>
                    </div>
                </Panel>
            </main>
        );
    }

    const followers = user.followersCount ?? user.followers?.length ?? 0;
    const following = user.followingCount ?? user.following?.length ?? 0;
    const saved = user.bookmarksCount ?? user.bookmarks?.length ?? 0;

    return (
        <main className="min-h-screen bg-[#f0f2f5] pb-10 dark:bg-[#18191a]">
            {/* Header: cover, avatar, name, tabs */}
            <header className="bg-white shadow-sm dark:bg-[#242526]">
                <div className="mx-auto max-w-5xl">
                    <div className="h-44 overflow-hidden bg-linear-to-b from-default-200 to-default-300 sm:h-72 sm:rounded-b-xl dark:from-default-100 dark:to-default-200">
                        {user.cover && <img src={user.cover} alt="Profile cover" className="h-full w-full object-cover" />}
                    </div>

                    <div className="flex flex-col items-center gap-4 px-4 pb-4 sm:flex-row sm:items-end sm:gap-5 sm:px-8">
                        <Avatar
                            src={user.photo}
                            name={user.name}
                            className="-mt-16 h-32 w-32 shrink-0 border-4 border-white text-3xl sm:-mt-8 sm:h-44 sm:w-44 dark:border-[#242526]"
                        />

                        <div className="min-w-0 flex-1 text-center sm:pb-3 sm:text-left">
                            <h1 className="break-words text-2xl font-bold text-default-900 sm:text-3xl">{user.name}</h1>
                            <p className="text-sm text-default-500">@{user.username}</p>
                            <p className="mt-1 flex flex-wrap justify-center gap-x-4 text-[15px] font-medium text-default-600 sm:justify-start">
                                <span>{formatCount(followers)} followers</span>
                                <span>{formatCount(following)} following</span>
                            </p>
                        </div>

                        <div className="flex gap-2 sm:pb-3">
                            <Button as={Link} to="/" color="primary" className="bg-[#1877f2] font-semibold">
                                Go to feed
                            </Button>
                        </div>
                    </div>

                    <nav className="mx-4 flex gap-1 border-t border-default-200 sm:mx-8" role="tablist" aria-label="Profile sections">
                        {TABS.map((tab) => {
                            const isActive = activeTab === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`-mb-px border-b-[3px] px-5 py-3.5 text-[15px] font-semibold outline-none transition-colors focus-visible:bg-default-100 ${
                                        isActive
                                            ? "border-[#1877f2] text-[#1877f2]"
                                            : "border-transparent text-default-500 hover:bg-default-100"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </header>

            {/* Body */}
            <div className="mx-auto mt-4 grid max-w-5xl items-start gap-4 px-3 sm:px-4 lg:grid-cols-[360px_minmax(0,1fr)]">
                <aside className="lg:sticky lg:top-4">
                    <Panel>
                        <h2 className="mb-3 text-xl font-bold text-default-900">Intro</h2>
                        <ul className="space-y-3.5">
                            <IntroRow icon={<Mail size={20} />}>{user.email}</IntroRow>
                            <IntroRow icon={<CalendarDays size={20} />}>Joined {formatJoinDate(user.createdAt)}</IntroRow>
                            {user.dateOfBirth && <IntroRow icon={<CalendarDays size={20} />}>Born {user.dateOfBirth}</IntroRow>}
                            {user.gender && <IntroRow icon={<UserRound size={20} />}><span className="capitalize">{user.gender}</span></IntroRow>}
                            <IntroRow icon={<FileText size={20} />}>{posts.length} {posts.length === 1 ? "post" : "posts"}</IntroRow>
                            <IntroRow icon={<Users size={20} />}>Followed by {followers}</IntroRow>
                            <IntroRow icon={<Bookmark size={20} />}>{saved} saved</IntroRow>
                        </ul>
                    </Panel>
                </aside>

                <section className="min-w-0 space-y-4" role="tabpanel">
                    {activeTab === "about" ? (
                        <Panel>
                            <h2 className="mb-4 text-xl font-bold text-default-900">About</h2>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Detail icon={<UserRound size={18} />} label="Full name" value={user.name} />
                                <Detail icon={<UserRound size={18} />} label="Username" value={`@${user.username}`} />
                                <Detail icon={<Mail size={18} />} label="Email" value={user.email} />
                                <Detail icon={<CalendarDays size={18} />} label="Joined" value={formatJoinDate(user.createdAt)} />
                                <Detail icon={<CalendarDays size={18} />} label="Date of birth" value={user.dateOfBirth} />
                                <Detail icon={<Users size={18} />} label="Gender" value={user.gender} />
                            </div>
                        </Panel>
                    ) : isLoading ? (
                        <Panel>
                            <p className="py-8 text-center text-sm text-default-500">Loading your posts...</p>
                        </Panel>
                    ) : errorMessage ? (
                        <Panel>
                            <div className="py-6 text-center">
                                <p className="text-sm text-danger">{errorMessage}</p>
                                <Button size="sm" color="primary" className="mt-4 bg-[#1877f2]" onPress={loadProfilePosts}>
                                    Try again
                                </Button>
                            </div>
                        </Panel>
                    ) : posts.length === 0 ? (
                        <Panel>
                            <div className="py-8 text-center">
                                <FileText size={32} className="mx-auto text-default-400" />
                                <h2 className="mt-3 text-lg font-semibold">No posts yet</h2>
                                <p className="mt-1 text-sm text-default-500">Share your first post from the feed.</p>
                                <Button as={Link} to="/" color="primary" className="mt-4 bg-[#1877f2] font-semibold">
                                    Create a post
                                </Button>
                            </div>
                        </Panel>
                    ) : (
                        <>
                            <Panel>
                                <h2 className="text-xl font-bold text-default-900">Posts</h2>
                            </Panel>
                            {posts.map((post) => (
                                <PostCard
                                    key={post._id}
                                    {...post}
                                    deletePost={deletePost}
                                    deleteComment={deleteComment}
                                    getPosts={loadProfilePosts}
                                />
                            ))}
                            <p className="text-center text-xs text-default-400">Updated {timeAgo(posts[0].createdAt)}</p>
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}
