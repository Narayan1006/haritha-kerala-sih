
"use client";

import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";
import type { Challenge, UserChallenge } from "@/lib/types";
import { format } from "date-fns";

import SiteHeader from "@/components/site-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LogIn, Target, Award, Calendar, CheckCircle, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

type MergedChallenge = Challenge & {
  userStatus?: UserChallenge;
};


export default function ChallengesPage() {
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const { toast } = useToast();

  const [challenges, setChallenges] = useState<MergedChallenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const challengesRef = collection(db, 'challenges');
    
    const unsubscribeChallenges = onSnapshot(challengesRef, (challengeSnapshot) => {
      const allChallenges = challengeSnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Challenge));

      if (user) {
        const userChallengesRef = collection(db, 'users', user.uid, 'challenges');
        const unsubscribeUserChallenges = onSnapshot(userChallengesRef, (userSnapshot) => {
          const userChallengesData = new Map(userSnapshot.docs.map(doc => [doc.id, doc.data() as UserChallenge]));
          
          const mergedChallenges = allChallenges.map(challenge => ({
            ...challenge,
            userStatus: userChallengesData.get(challenge.id),
          }));

          setChallenges(mergedChallenges);
          setLoading(false);
        });

        // Initial load without user data
        setChallenges(allChallenges);
        setLoading(false);

        return () => unsubscribeUserChallenges();
      } else {
        // Not logged in, just show global challenges
        setChallenges(allChallenges);
        setLoading(false);
      }
    }, (error) => {
        console.error("Error fetching challenges: ", error);
        toast({ variant: "destructive", title: "Error", description: "Could not load challenges." });
        setLoading(false);
    });

    return () => unsubscribeChallenges();
  }, [user, toast]);


  const handleJoinChallenge = async (challengeId: string) => {
    if (!user) return;
    try {
      await setDoc(doc(db, "users", user.uid, "challenges", challengeId), {
        status: 'in-progress',
        progress: 0,
        joinedAt: serverTimestamp(),
      });
      toast({ title: "Challenge Joined!", description: "You can now start working on this challenge." });
    } catch (error) {
      console.error("Error joining challenge: ", error);
      toast({ variant: "destructive", title: "Error", description: "Could not join the challenge." });
    }
  };

  const handleMarkComplete = async (challengeId: string, currentProgress: number | undefined) => {
    if (!user) return;
    // For simplicity, we toggle between 0 and 100.
    const newProgress = (currentProgress === 100) ? 0 : 100;
    const newStatus = (newProgress === 100) ? 'completed' : 'in-progress';
    try {
        await setDoc(doc(db, "users", user.uid, "challenges", challengeId), {
            progress: newProgress,
            status: newStatus,
        }, { merge: true });
        toast({ title: "Progress Updated!", description: `Challenge marked as ${newStatus}.` });
    } catch(error) {
        console.error("Error updating challenge: ", error);
        toast({ variant: "destructive", title: "Error", description: "Could not update your progress." });
    }
  };

  const formatDate = (timestamp: Timestamp | undefined) => {
    if (!timestamp) return 'N/A';
    return format(timestamp.toDate(), 'PPP');
  }

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
            <div className="container px-4 md:px-6 space-y-8">
                <Skeleton className="h-10 w-1/3" />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
                </div>
            </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background/80">
            <SiteHeader />
            <main className="flex-1 py-8 md:py-12">
                 <div className="container px-4 md:px-6 text-center">
                    <Card className="mx-auto max-w-md">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-center gap-2"><Target /> Challenges</CardTitle>
                            <CardDescription>You need to be logged in to join challenges and track your progress.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Link href="/register" passHref>
                                <Button className="w-full">
                                    <LogIn className="mr-2"/>
                                    Login / Register
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background/80">
      <SiteHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="mb-8">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
              {t('nav.challenges')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Join challenges, earn rewards, and become a more sustainable farmer.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {challenges.map((challenge) => (
              <Card key={challenge.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{challenge.title[language]}</CardTitle>
                  <CardDescription>{challenge.description[language]}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground gap-4">
                        <div className="flex items-center gap-1.5"><Calendar /> <span>{formatDate(challenge.startDate)} - {formatDate(challenge.endDate)}</span></div>
                    </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Your Progress</p>
                    <Progress value={challenge.userStatus?.progress || 0} className="h-3" />
                    <p className="text-xs text-muted-foreground text-right">{challenge.userStatus?.progress || 0}% complete</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Reward</p>
                    <Badge variant="secondary" className="text-base py-1 px-3 flex items-center gap-2 w-fit">
                      <Award className="h-5 w-5 text-primary"/> {challenge.reward[language]}
                    </Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  {!challenge.userStatus ? (
                     <Button className="w-full" onClick={() => handleJoinChallenge(challenge.id)}>
                        <PlusCircle /> Join Challenge
                    </Button>
                  ) : (
                    <Button
                      variant={challenge.userStatus.status === 'completed' ? "secondary" : "default"}
                      className="w-full"
                      onClick={() => handleMarkComplete(challenge.id, challenge.userStatus?.progress)}
                    >
                      <CheckCircle />
                      {challenge.userStatus.status === 'completed' ? 'Mark Incomplete' : 'Mark as Complete'}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
           {challenges.length === 0 && !loading && (
             <Alert>
                <Target className="h-4 w-4" />
                <AlertTitle>No Challenges Available</AlertTitle>
                <AlertDescription>
                    There are currently no active challenges. Please check back later!
                </AlertDescription>
            </Alert>
          )}
        </div>
      </main>
    </div>
  );
}
