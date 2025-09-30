
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Award, Edit, LogIn, LogOut, UserCircle, Target } from "lucide-react";

import SiteHeader from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";


interface UserProfile {
  name: string;
  email: string;
  location: string;
  mainCrops: string;
  farmSize: string;
  sustainabilityScore: number;
}

const activeChallenges: any[] = [];
const earnedBadges: any[] = [];


export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const profileRef = doc(db, "users", user.uid, "profile", "data");
      const unsubscribe = onSnapshot(profileRef, (docSnap) => {
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          console.error("Profile data not found!");
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not find your profile data.",
          });
        }
        setProfileLoading(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      // If user is not logged in and auth check is complete
      setProfileLoading(false);
    }
  }, [user, authLoading, toast]);
  
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast({ title: "Signed Out", description: "You have been successfully signed out." });
      router.push('/');
    } catch (error) {
      console.error("Sign Out Error", error);
      toast({ variant: "destructive", title: "Sign Out Failed", description: "Could not sign you out. Please try again." });
    }
  };

  const isLoading = authLoading || profileLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
            <div className="container px-4 md:px-6">
                <Skeleton className="h-40 w-full" />
                <div className="mt-8 grid gap-8 md:grid-cols-3">
                    <div className="md:col-span-2 space-y-8">
                        <Skeleton className="h-64 w-full" />
                    </div>
                    <div className="space-y-8">
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-48 w-full" />
                    </div>
                </div>
            </div>
        </main>
      </div>
    );
  }

  if (!user || !profile) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background/80">
            <SiteHeader />
            <main className="flex-1 py-8 md:py-12">
                 <div className="container px-4 md:px-6 text-center">
                    <Card className="mx-auto max-w-md">
                        <CardHeader>
                            <CardTitle>Access Denied</CardTitle>
                            <CardDescription>You need to be logged in to view this page.</CardDescription>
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
          <Card className="overflow-hidden">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                <UserCircle className="h-24 w-24 text-muted-foreground" />
                <div className="flex-grow text-center sm:text-left">
                    <h1 className="text-3xl font-bold font-headline">{profile.name}</h1>
                    <p className="text-muted-foreground">{profile.location}</p>

                    <p className="text-sm text-muted-foreground mt-1">{profile.mainCrops} | {profile.farmSize}</p>
                </div>
                <div className="flex flex-shrink-0 gap-2">
                    <Button variant="outline"><Edit /> Edit Profile</Button>
                    <Button variant="destructive" onClick={handleSignOut}><LogOut/> Sign Out</Button>
                </div>
            </CardContent>
          </Card>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target /> Active Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {activeChallenges.length > 0 ? (
                    <ul className="space-y-4">
                      {activeChallenges.map(challenge => (
                          <li key={challenge.id}>
                              <p className="font-medium mb-1">{challenge.title}</p>
                              <Progress value={challenge.progress} className="h-3"/>
                              <p className="text-xs text-muted-foreground text-right mt-1">{challenge.progress}% complete</p>
                          </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">No active challenges yet.</p>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle>Sustainability Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-6xl font-bold text-primary">{profile.sustainabilityScore}</div>
                    <p className="text-muted-foreground">out of 100</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award/> Earned Badges
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    {earnedBadges.length > 0 ? (
                      earnedBadges.map(badge => (
                          <Badge key={badge.id} variant="secondary" className="text-base py-2 px-4 flex items-center gap-2">
                              {badge.icon} {badge.title}
                          </Badge>
                      ))
                    ) : (
                       <p className="text-muted-foreground text-sm">Complete challenges to earn badges!</p>
                    )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

    