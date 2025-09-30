
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { collection, query, where, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/hooks/use-auth";
import type { ForumPost, ForumTopic } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

import SiteHeader from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import * as Icons from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function TopicPage() {
  const { user, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const topicId = params.topicId as string;

  const [topic, setTopic] = useState<ForumTopic | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!topicId) return;

    // Fetch topic details
    const topicRef = doc(db, 'topics', topicId);
    const unsubscribeTopic = onSnapshot(topicRef, (docSnap) => {
      if (docSnap.exists()) {
        setTopic({ id: docSnap.id, ...docSnap.data() } as ForumTopic);
      } else {
        toast({ variant: "destructive", title: "Error", description: "Topic not found." });
        router.push('/forums');
      }
    });

    // Fetch posts for the topic
    const postsQuery = query(collection(db, 'posts'), where('topicId', '==', topicId));
    const unsubscribePosts = onSnapshot(postsQuery, (snapshot) => {
      const postList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ForumPost));
      setPosts(postList);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching posts: ", error);
      toast({ variant: "destructive", title: "Error", description: "Could not load posts." });
      setLoading(false);
    });

    return () => {
      unsubscribeTopic();
      unsubscribePosts();
    };
  }, [topicId, router, toast]);

  if (loading || authLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
          <div className="container px-4 md:px-6 space-y-8">
            <Skeleton className="h-10 w-1/2" />
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background/80">
      <SiteHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <Link href="/forums" className="text-sm text-primary hover:underline mb-2 inline-block">
                &larr; Back to Forums
              </Link>
              <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
                {topic?.title[language] || 'Topic'}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                {topic?.description[language]}
              </p>
            </div>
            <Button>
                <Icons.Plus className="mr-2"/> New Post
            </Button>
          </div>

          <div className="space-y-4">
            {posts.length > 0 ? (
              posts.map(post => (
                <Link href={`/forums/${topicId}/${post.id}`} key={post.id} className="block">
                  <Card className="hover:border-primary transition-colors">
                    <CardHeader>
                      <CardTitle>{post.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 pt-2">
                        <div className="flex items-center gap-2">
                           <Avatar className="h-6 w-6">
                               <AvatarImage src={post.authorAvatar} alt={post.authorName}/>
                               <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                           </Avatar>
                           <span>{post.authorName}</span>
                        </div>
                        <span>{formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true })}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="flex items-center justify-end text-sm text-muted-foreground">
                         <div className="flex items-center gap-1.5">
                            <Icons.MessageSquareText/>
                            <span>{post.replyCount || 0} replies</span>
                         </div>
                       </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <Alert>
                <Icons.MessagesSquare className="h-4 w-4" />
                <AlertTitle>No Posts Yet</AlertTitle>
                <AlertDescription>
                  Be the first one to start a discussion in this topic!
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
