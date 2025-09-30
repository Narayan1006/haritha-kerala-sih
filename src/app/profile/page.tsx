
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Award, Edit, LogOut, ShieldCheck, Target, UserCircle } from "lucide-react";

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

interface UserProfile {
  name: string;
  email: string;
  location: string;
  mainCrops: string;
  farmSize: string;
  sustainabilityScore: number;
}

// Mock Data
const activeChallenges = [
    { id: 1, title: "Reduce Water Usage by 10%", progress: 75 },
    { id: 2, title: "Implement Composting System", progress: 40 },
];
const earnedBadges = [
    { id: 1, title: "Eco-Beginner", icon: <Award className="h-5 w-5" /> },
    { id: 2, title: "Water Saver", icon: <ShieldCheck className="h-5 w-5" /> },
];


export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const docRef = doc(db, "users", currentUser.uid, "profile", "data");
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
             console.log("No such document!");
             toast({ variant: "destructive", title: "Could not find your profile data."})
          }
        } catch(error) {
            console.error("Error fetching profile", error);
            toast({ variant: "destructive", title: "Error fetching profile."})
        } finally {
            setLoading(false);
        }
      } else {
        // If no user, redirect to home and stop loading.
        router.push("/");
      }
    });

    return () => unsubscribe();
  }, [router, toast]);
  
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

  if (loading) {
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
    // This will be briefly shown before the redirect in useEffect kicks in
    return (
        <div className="flex min-h-screen w-full flex-col bg-background/80">
            <SiteHeader />
            <main className="flex-1 py-8 md:py-12">
                 <div className="container px-4 md:px-6 text-center">
                    <p>Redirecting...</p>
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
          {/* Profile Header */}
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
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              {/* Active Challenges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target /> Active Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {activeChallenges.map(challenge => (
                        <li key={challenge.id}>
                            <p className="font-medium mb-1">{challenge.title}</p>
                            <Progress value={challenge.progress} className="h-3"/>
                            <p className="text-xs text-muted-foreground text-right mt-1">{challenge.progress}% complete</p>
                        </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Side Content */}
            <div className="space-y-8">
              {/* Sustainability Score */}
              <Card className="text-center">
                <CardHeader>
                  <CardTitle>Sustainability Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-6xl font-bold text-primary">{profile.sustainabilityScore}</div>
                    <p className="text-muted-foreground">out of 100</p>
                </CardContent>
              </Card>

              {/* Badges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award/> Earned Badges
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    {earnedBadges.map(badge => (
                        <Badge key={badge.id} variant="secondary" className="text-base py-2 px-4 flex items-center gap-2">
                            {badge.icon} {badge.title}
                        </Badge>
                    ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
