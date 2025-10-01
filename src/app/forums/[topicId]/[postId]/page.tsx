
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { collection, query, onSnapshot, doc, orderBy, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";
import type { ForumPost, ForumComment } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

import SiteHeader from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import * as Icons from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PostPage() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const topicId = params.topicId as string;
  const postId = params.postId as string;

  const [post, setPost] = useState<ForumPost | null>(null);
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!postId) return;

    const postRef = doc(db, 'posts', postId);
    const unsubscribePost = onSnapshot(postRef, (docSnap) => {
      if (docSnap.exists()) {
        setPost({ id: docSnap.id, ...docSnap.data() } as ForumPost);
      } else {
        toast({ variant: "destructive", title: "Error", description: "Post not found." });
        router.push(`/forums/${topicId}`);
      }
      setLoading(false);
    });
    
    const commentsQuery = query(collection(db, 'comments'), where('postId', '==', postId), orderBy('createdAt', 'asc'));
    const unsubscribeComments = onSnapshot(commentsQuery, (snapshot) => {
        const commentsList = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()} as ForumComment));
        setComments(commentsList);
    });


    return () => {
        unsubscribePost();
        unsubscribeComments();
    };
  }, [postId, topicId, router, toast]);

  if (loading || authLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-8">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-40 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!post) {
    return null; // Or a more specific "not found" component
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background/80">
      <SiteHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <Link href={`/forums/${topicId}`} className="text-sm text-primary hover:underline mb-4 inline-block">
            &larr; Back to Topic
          </Link>
          
          {/* Post */}
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">{post.title}</CardTitle>
              <CardDescription className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                   <Avatar className="h-8 w-8">
                       <AvatarImage src={post.authorAvatar} alt={post.authorName}/>
                       <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                   </Avatar>
                   <span className="font-medium">{post.authorName}</span>
                </div>
                <span>{formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true })}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{post.content}</p>
            </CardContent>
          </Card>

          <Separator className="my-8" />
          
          {/* Comments/Replies */}
          <h2 className="text-2xl font-bold mb-4">Replies ({comments.length})</h2>
          <div className="space-y-6">
            {comments.map(comment => (
              <Card key={comment.id} className={comment.isSolution ? 'border-green-500' : ''}>
                <CardHeader className="flex flex-row items-start gap-4">
                   <Avatar className="h-10 w-10">
                       <AvatarImage src={comment.authorAvatar} alt={comment.authorName}/>
                       <AvatarFallback>{comment.authorName.charAt(0)}</AvatarFallback>
                   </Avatar>
                   <div className="flex-grow">
                     <div className="flex items-center justify-between">
                        <p className="font-semibold">{comment.authorName}</p>
                        {comment.isSolution && <Badge variant="secondary" className="bg-green-100 text-green-800"><Icons.CheckCircle className="mr-1.5"/> Verified Solution</Badge>}
                     </div>
                     <p className="text-xs text-muted-foreground">{formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true })}</p>
                   </div>
                </CardHeader>
                <CardContent className="pl-16">
                   <p>{comment.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Separator className="my-8" />

          {/* Add a Reply */}
          <Card>
            <CardHeader>
              <CardTitle>Add Your Reply</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                { user ? (
                    <>
                        <Textarea placeholder="Write your reply here..." />
                        <Button>Submit Reply</Button>
                    </>
                ) : (
                    <p className="text-muted-foreground">You must be <Link href="/register" className="text-primary hover:underline">logged in</Link> to post a reply.</p>
                )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
