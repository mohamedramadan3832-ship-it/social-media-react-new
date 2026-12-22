/* eslint-disable @typescript-eslint/no-unused-vars */
import { Avatar, Card, CardBody, CardHeader, Divider, Button, Dropdown, DropdownMenu, DropdownItem, DropdownTrigger, Input } from "@heroui/react";
import { Heart, MessageCircle, Share2, MoreHorizontal, Edit2, Trash } from "lucide-react";
import type { Post } from "../interfaces/post";
import { timeAgo } from "../helpers/data";
import { Link } from "react-router-dom";
import type { Comment } from "../interfaces/Comment";
import { useContext, useState } from "react";
import { authContext } from "../contexts/authContext";
import { commentService } from "../services/commentService";

interface PostCardProps extends Post {
    comments?: Comment[];
    deletePost?: (postId: string) => Promise<void>
    deleteComment?: (postId: string, commentId: string) => Promise<void>
    getPosts?: () => Promise<void>
}






export default function PostCard({
    body,
    image,
    user,
    createdAt,
    commentsCount,
    topComment,
    sharesCount,
    likesCount,
    _id,
    comments,
    deletePost,
    getPosts,
    deleteComment,
}: PostCardProps) {
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [editingContent, setEditingContent] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isUpdatingComment, setIsUpdatingComment] = useState(false);
    const { user: myUser } = useContext(authContext);
    const [commentContent, setCommentContent] = useState("");



    async function createComment() {
        const content = commentContent.trim();
        setIsLoading(true);
        const response = await commentService.createComment(_id, content);
        setCommentContent("");
        getPosts();
        setIsLoading(false);

    }

    function startEditingComment(comment: Comment) {
        setEditingCommentId(comment._id);
        setEditingContent(comment.content);
    }

    async function updateComment(commentId: string) {
        const content = editingContent.trim();
        if (!content) return;

        const formData = new FormData();
        formData.set("content", content);
        setIsUpdatingComment(true);

        try {
            await commentService.updateComment(_id, commentId, formData);
            setEditingCommentId(null);
            setEditingContent("");
            await getPosts?.();
        } finally {
            setIsUpdatingComment(false);
        }
    }





    return (
        <Card className="w-full max-w-2xl mx-auto border border-default-200 shadow-sm">
            {/* User Header */}
            <CardHeader className="flex items-center justify-between px-4 pt-4 pb-2">
                <div className="flex items-center gap-3">
                    <Avatar
                        src={user.photo}
                        name={user.name}
                        size="md"
                        className="shrink-0"
                    />

                    <div className="flex flex-col">
                        <span className="font-semibold text-sm">{user.name}</span>

                        <div className="flex items-center gap-2 text-xs text-default-500">
                            <span>@{user.username}</span>
                            <span>•</span>
                            <span>{timeAgo(createdAt)}</span>
                        </div>
                    </div>
                </div>


                {deletePost && user._id === myUser?._id &&
                    <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                            <Button
                                isIconOnly
                                variant="light"
                                size="sm"
                                radius="full"
                                aria-label="More options"
                            >
                                <MoreHorizontal size={20} />
                            </Button>

                        </DropdownTrigger>
                        <DropdownMenu aria-label="Profile Actions" variant="flat" >
                            <DropdownItem key="Edit" color="warning" startContent={<Edit2 size={11} />}>
                                Edit
                            </DropdownItem>
                            <DropdownItem key="delete" onPress={() => deletePost(_id)} color="danger" startContent={<Trash size={11} />}>
                                Delete
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                }


            </CardHeader>

            <CardBody className="px-4 pt-2 pb-3 gap-3">
                {/* Post Body */}
                {body && (
                    <p className="text-sm leading-6 whitespace-pre-wrap wrap-break-word">
                        {body}
                    </p>
                )}

                {/* Post Image */}
                {image && (
                    <div className="overflow-hidden rounded-xl border border-default-100">
                        <img
                            src={image}
                            alt="Post attachment"
                            className="w-full max-h-125 object-cover"
                            loading="lazy"
                        />
                    </div>
                )}

                {/* Engagement Counts */}
                <div className="flex items-center justify-between text-xs text-default-500 py-1">
                    <span>{likesCount} likes</span>

                    <div className="flex items-center gap-3">
                        <span>{commentsCount} comments</span>
                        <span>{sharesCount} shares</span>
                    </div>
                </div>

                <Divider />





                <div className="flex items-center justify-between">
                    <Button
                        variant="light"
                        size="sm"
                        className="text-default-500"
                        startContent={<Heart size={18} />}
                    >
                        Like
                    </Button>

                    <Link to={"/" + _id} className="text-center"> <Button
                        variant="light"
                        size="sm"
                        className="text-default-500"
                        startContent={<MessageCircle size={18} />}
                    >
                        Comment
                    </Button></Link>

                    <Button
                        variant="light"
                        size="sm"
                        className="text-default-500"
                        startContent={<Share2 size={18} />}
                    >
                        Share
                    </Button>
                </div>



                <div >
                    <Divider />
                    <Input
                        value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        className="mt-9"
                        placeholder="Comment..."
                        endContent={<Button isLoading={isLoading} onPress={createComment} color="primary">Comment</Button>}
                    />
                </div>


                {
                    comments?.map((comment) => {
                        const isCommentOwner = comment.commentCreator._id === myUser?._id;

                        return (
                            <div key={comment._id}>
                                <Divider />
                                <div className="flex items-start gap-2 pt-1">
                                    <Avatar
                                        src={comment.commentCreator.photo}
                                        name={comment.commentCreator.name}
                                        size="sm"
                                        className="shrink-0"
                                    />

                                    <div className="flex-1 min-w-0">
                                        <div className="bg-default-100 rounded-2xl px-3 py-2 flex justify-between items-start">
                                            <div className="grow">
                                                <p className="text-xs font-semibold">{comment.commentCreator.name}</p>

                                                {editingCommentId === comment._id ? (
                                                    <div className="mt-2">
                                                        <Input
                                                            value={editingContent}
                                                            onChange={(event) => setEditingContent(event.target.value)}
                                                            variant="bordered"
                                                            aria-label="Edit comment"
                                                        />
                                                        <div className="mt-3 flex gap-2 justify-end">
                                                            <Button size="sm" variant="light" onPress={() => setEditingCommentId(null)}>
                                                                Cancel
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                color="primary"
                                                                isLoading={isUpdatingComment}
                                                                onPress={() => updateComment(comment._id)}
                                                            >
                                                                Save
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <p className="text-sm text-default-700 wrap-break-word">{comment.content}</p>
                                                )}
                                            </div>

                                            {isCommentOwner && (
                                                <Dropdown placement="bottom-end">
                                                    <DropdownTrigger>
                                                        <Button
                                                            isIconOnly
                                                            variant="light"
                                                            size="sm"
                                                            radius="full"
                                                            aria-label="Comment actions"
                                                        >
                                                            <MoreHorizontal size={20} />
                                                        </Button>
                                                    </DropdownTrigger>
                                                    <DropdownMenu aria-label="Comment actions" variant="flat">
                                                        <DropdownItem
                                                            key="edit"
                                                            color="warning"
                                                            startContent={<Edit2 size={14} />}
                                                            onPress={() => startEditingComment(comment)}
                                                        >
                                                            Edit
                                                        </DropdownItem>
                                                        <DropdownItem key="delete"
                                                            onPress={() => deleteComment?.(_id, comment._id)}
                                                            color="danger"
                                                            startContent={<Trash size={11} />}>
                                                            Delete
                                                        </DropdownItem>






                                                    </DropdownMenu>
                                                </Dropdown>
                                            )}
                                        </div>

                                        <span className="text-xs text-default-400 ml-3 mt-1 block">
                                            {timeAgo(comment.createdAt)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                {
                    topComment && !comments && (
                        <>
                            <Divider />
                            <div className="flex items-start gap-2 pt-1">
                                <Avatar
                                    src={topComment.commentCreator.photo}
                                    name={topComment.commentCreator.name}
                                    size="sm"
                                    className="shrink-0"
                                />

                                <div className="flex-1 min-w-0">
                                    <div className="bg-default-100 rounded-2xl px-3 py-2">
                                        <p className="text-xs font-semibold">
                                            {topComment.commentCreator.name}
                                        </p>
                                        <p className="text-sm text-default-700 wrap-break-word">
                                            {topComment.content}
                                        </p>
                                    </div>

                                    <span className="text-xs text-default-400 ml-3 mt-1 block">
                                        {timeAgo(topComment.createdAt)}
                                    </span>
                                </div>
                            </div>
                        </>)
                }
            </CardBody>
        </Card>
    );
}
