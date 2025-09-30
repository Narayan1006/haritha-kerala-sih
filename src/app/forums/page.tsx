
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/hooks/use-auth";
import type { ForumTopic } from "@/lib/types";

import SiteHeader from "@/components/site-header";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import * as Icons from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ForumIcon = ({ name }: { name: string }) => {
  const LucideIcon = (Icons as any)[name] || Icons.MessageSquare;
  return <LucideIcon className="h-10 w-10 text-primary" />;
};

export default function ForumsPage() {
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [topics, setTopics] = useState<ForumTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const topicsRef = collection(db, 'topics');
    const unsubscribe = onSnapshot(topicsRef, (snapshot) => {
      const topicList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ForumTopic));
      setTopics(topicList);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching forum topics: ", error);
      toast({ variant: "destructive", title: "Error", description: "Could not load forum topics." });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  if (loading || authLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
          <div className="container px-4 md:px-6">
            <Skeleton className="h-10 w-1/3 mb-8" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}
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
          <div className="mb-8">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
              {t('nav.forum')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Ask questions, share knowledge, and connect with fellow farmers.
            </p>
          </div>

          {topics.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic) => (
                <Link href={`/forums/${topic.id}`} key={topic.id} className="group">
                  <Card className="flex h-full flex-col transition-all group-hover:border-primary group-hover:shadow-md">
                    <CardHeader className="flex flex-row items-center gap-4">
                      <ForumIcon name={topic.icon} />
                      <div>
                        <CardTitle>{topic.title[language]}</CardTitle>
                        <CardDescription className="mt-1 line-clamp-2">{topic.description[language]}</CardDescription>
                      </div>
                    </CardHeader>
                    <div className="mt-auto p-6 pt-0 text-right">
                       <p className="text-sm text-muted-foreground">{topic.postCount || 0} posts</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Alert>
              <Icons.MessageSquare className="h-4 w-4" />
              <AlertTitle>No Topics Found</AlertTitle>
              <AlertDescription>
                The forum is quiet right now. Check back later for new topics.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </main>
    </div>
  );
}
