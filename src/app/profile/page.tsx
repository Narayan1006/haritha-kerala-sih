
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, onSnapshot, writeBatch } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Award, Edit, LogIn, LogOut, Target, Database } from "lucide-react";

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
  role?: 'admin';
}

const activeChallenges: any[] = [];
const earnedBadges: any[] = [];

const UserProfileIcon = () => (
    <svg width="96" height="96" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-muted-foreground">
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8"/>
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="8"/>
        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="8"/>
    </svg>
)


export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    if (user) {
      const profileRef = doc(db, "users", user.uid, "profile", "data");
      const unsubscribe = onSnapshot(profileRef, (docSnap) => {
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          // Profile might not be created yet if registration is in progress
        }
        setProfileLoading(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      setProfileLoading(false);
    }
  }, [user, authLoading]);
  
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

  const handleSeedDatabase = async () => {
      setIsSeeding(true);
      toast({ title: "Seeding Database...", description: "Please wait while we add sample data." });
      try {
        const batch = writeBatch(db);

        // Challenges
        const challenges = [
            {
                id: 'challenge-001',
                title: { en: "Master Composting", ml: "കമ്പോസ്റ്റിംഗ് മാസ്റ്റർ ചെയ്യുക", ta: "உரமாக்குவதில் தேர்ச்சி பெறுங்கள்", kn: "ಕಾಂಪೋಸ್ಟಿಂಗ್‌ನಲ್ಲಿ ಪರಿಣತಿ", tu: "ಗೊಬ್ಬರ ಮಲ್ಪುನೆಡ್ ಮಾಸ್ಟರ್", hi: "कम्पोस्टिंग में महारत हासिल करें" },
                description: { en: "Create and maintain a compost pile for 30 days.", ml: "30 ദിവസം കമ്പോസ്റ്റ് ഉണ്ടാക്കി പരിപാലിക്കുക.", ta: "30 நாட்களுக்கு உரம் தயாரித்து பராமரிக்கவும்.", kn: "30 ದಿನಗಳ ಕಾಲ ಕಾಂಪೋಸ್ಟ್ ರಾಶಿಯನ್ನು ರಚಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.", tu: "30 ದಿನೊ ಮುಟ್ಟ ಗೊಬ್ಬರ ರಾಶಿನ್ ರಚನೆ ಮಲ್ತ್ ನಿರ್ವಹಣೆ ಮಲ್ಪುಲೆ.", hi: "30 दिनों के लिए एक कम्पोस्ट ढेर बनाएं और बनाए रखें।" },
                reward: { en: "Compost King Badge", ml: "കമ്പോസ്റ്റ് കിംഗ് ബാഡ്ജ്", ta: "கம்போஸ்ட் கிங் பேட்ஜ்", kn: "ಕಾಂಪೋಸ್ಟ್ ಕಿಂಗ್ ಬ್ಯಾಡ್ಜ್", tu: "ಗೊಬ್ಬರ ಕಿಂಗ್ ಬ್ಯಾಡ್ಜ್", hi: "कम्पोस्ट किंग बैज" },
                startDate: new Date(),
                endDate: new Date(new Date().setDate(new Date().getDate() + 30)),
            },
            {
                id: 'challenge-002',
                title: { en: "Rainwater Harvesting", ml: "മഴവെള്ള സംഭരണം", ta: "மழைநீர் சேகரிப்பு", kn: "ಮಳೆನೀರು ಕೊಯ್ಲು", tu: "ಬರ್ಸದ ನೀರ್ ಸಂಗ್ರಹ", hi: "वर्षा जल संचयन" },
                description: { en: "Install a basic rainwater harvesting system.", ml: "ഒരു അടിസ്ഥാന മഴവെള്ള സംഭരണ ​​സംവിധാനം സ്ഥാപിക്കുക.", ta: "ஒரு அடிப்படை மழைநீர் சேகரிப்பு அமைப்பை நிறுவவும்.", kn: "ಮೂಲಭೂತ ಮಳೆನೀರು ಕೊಯ್ಲು ವ್ಯವಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸಿ.", tu: "ಒಂಜಿ ಮೂಲ ಬರ್ಸದ ನೀರ್ ಸಂಗ್ರಹ ವ್ಯವಸ್ಥೆನ್ ಸ್ಥಾಪನೆ ಮಲ್ಪುಲೆ.", hi: "एक बुनियादी वर्षा जल संचयन प्रणाली स्थापित करें।" },
                reward: { en: "Water Guardian Badge", ml: "ജല രക്ഷാധികാരി ബാഡ്ജ്", ta: "நீர் பாதுகாவலர் பேட்ஜ்", kn: "ನೀರಿನ ರಕ್ಷಕ ಬ್ಯಾಡ್ಜ್", tu: "ನೀರ್ ರಕ್ಷಕ ಬ್ಯಾಡ್ಜ್", hi: "जल संरक्षक बैज" },
                startDate: new Date(),
                endDate: new Date(new Date().setDate(new Date().getDate() + 60)),
            },
        ];
        challenges.forEach(c => {
            const ref = doc(db, 'challenges', c.id);
            batch.set(ref, c);
        });

        // Topics
        const topics = [
            { id: 'crop-management', icon: 'Sprout', postCount: 2, title: { en: 'Crop Management', ml: 'വിള പരിപാലനം', ta: 'பயிர் மேலாண்மை', kn: 'ಬೆಳೆ ನಿರ್ವಹಣೆ', tu: 'ಬುಲೆ ನಿರ್ವಹಣೆ', hi: 'फसल प्रबंधन' }, description: { en: 'Discussions on crop rotation, planting techniques, and harvesting.', ml: 'വിള ഭ്രമണം, നടീൽ രീതികൾ, വിളവെടുപ്പ് എന്നിവയെക്കുറിച്ചുള്ള ചർച്ചകൾ.', ta: 'பயிர் சுழற்சி, நடவு நுட்பங்கள் மற்றும் அறுவடை பற்றிய விவாதங்கள்.', kn: 'ಬೆಳೆ ಸರದಿ, ನೆಡುವ ತಂತ್ರಗಳು ಮತ್ತು ಕೊಯ್ಲು ಕುರಿತ ಚರ್ಚೆಗಳು.', tu: 'ಬುಲೆ ಸರದಿ, ನಡುಪುನ ತಂತ್ರೊಲು ಬೊಕ್ಕ ಕೊಯ್ಲು ಬಗ್ಗೆ ಚರ್ಚೆಲು.', hi: 'फसल चक्र, रोपण तकनीक और कटाई पर चर्चा।' } },
            { id: 'pest-control', icon: 'ShieldAlert', postCount: 1, title: { en: 'Pest & Disease Control', ml: 'കീട-രോഗ നിയന്ത്രണം', ta: 'பூச்சி மற்றும் நோய் கட்டுப்பாடு', kn: 'ಕೀಟ ಮತ್ತು ರೋಗ ನಿಯಂತ್ರಣ', tu: 'ಕೀಟ ಬೊಕ್ಕ ರೋಗ ನಿಯಂತ್ರಣ', hi: 'कीट एवं रोग नियंत्रण' }, description: { en: 'Strategies for managing pests and diseases sustainably.', ml: 'കീടങ്ങളെയും രോഗങ്ങളെയും സുസ്ഥിരമായി നിയന്ത്രിക്കുന്നതിനുള്ള തന്ത്രങ്ങൾ.', ta: 'பூச்சிகள் மற்றும் நோய்களை స్థిరంగా நிர்வகிப்பதற்கான தந்திரங்கள்.', kn: 'ಕೀಟಗಳು ಮತ್ತು ರೋಗಗಳನ್ನು ಸಮರ್ಥನೀಯವಾಗಿ ನಿರ್ವಹಿಸುವ ತಂತ್ರಗಳು.', tu: 'ಕೀಟೊಲು ಬೊಕ್ಕ ರೋಗೊಲೆನ್ ಸಮರ್ಥನೀಯವಾದ್ ನಿರ್ವಹಣೆ ಮಲ್ಪುನ ತಂತ್ರೊಲು.', hi: 'कीटों और बीमारियों के स्थायी प्रबंधन के लिए रणनीतियाँ।' } },
        ];
        topics.forEach(t => {
            const ref = doc(db, 'topics', t.id);
            batch.set(ref, t);
        });

        // Posts
        const posts = [
            { id: 'post-001', topicId: 'crop-management', authorId: 'system', authorName: 'Admin', title: 'Best practices for paddy cultivation?', content: 'What are the most effective sustainable methods for increasing paddy yield in the Kuttanad region?', replyCount: 1, isVerified: false, createdAt: new Date() },
            { id: 'post-002', topicId: 'crop-management', authorId: 'system', authorName: 'Admin', title: 'Coconut Tree Fertilization', content: 'Looking for organic fertilizer recommendations for coconut trees.', replyCount: 0, isVerified: false, createdAt: new Date() },
            { id: 'post-003', topicId: 'pest-control', authorId: 'system', authorName: 'Admin', title: 'How to handle brown planthoppers?', content: 'The brown planthopper is destroying my rice paddy. What are some effective organic control methods?', replyCount: 1, isVerified: true, createdAt: new Date() },
        ];
        posts.forEach(p => {
            const ref = doc(db, 'posts', p.id);
            batch.set(ref, p);
        });
        
        // Comments
        const comments = [
            { id: 'comment-001', postId: 'post-001', authorId: 'system', authorName: 'Ravi', content: 'Using the System of Rice Intensification (SRI) method has shown great results for me. It uses less water and seeds.', isSolution: false, createdAt: new Date() },
            { id: 'comment-002', postId: 'post-003', authorId: 'system', authorName: 'Priya', content: 'Try introducing ladybugs! They are natural predators of planthoppers and can control the population without chemicals.', isSolution: true, createdAt: new Date() },
        ];
        comments.forEach(c => {
            const ref = doc(db, 'comments', c.id);
            batch.set(ref, c);
        });

        // Alerts
        const alerts = [
            { id: 'alert-001', type: 'subsidy', issuedAt: new Date(), title: { en: 'New Subsidy for Organic Seeds', ml: 'ജൈവ വിത്തുകൾക്ക് പുതിയ സബ്സിഡി', hi: 'जैविक बीजों के लिए नई सब्सिडी' }, description: { en: 'The government has announced a 50% subsidy on certified organic seeds for paddy cultivation.', ml: 'നെൽകൃഷിക്കായി സാക്ഷ്യപ്പെടുത്തിയ ജൈവ വിത്തുകൾക്ക് 50% സബ്സിഡി സർക്കാർ പ്രഖ്യാപിച്ചു.', hi: 'सरकार ने धान की खेती के लिए प्रमाणित जैविक बीजों पर 50% सब्सिडी की घोषणा की है।' }, url: '#' },
            { id: 'alert-002', type: 'weather', issuedAt: new Date(new Date().setDate(new Date().getDate() - 1)), title: { en: 'Heavy Rainfall Warning', ml: 'ശക്തമായ മഴ മുന്നറിയിപ്പ്', hi: 'भारी वर्षा की चेतावनी' }, description: { en: 'Heavy rainfall is expected in the central districts for the next 48 hours. Please take necessary precautions for your crops.', ml: 'അടുത്ത 48 മണിക്കൂറിനുള്ളിൽ മധ്യ ജില്ലകളിൽ ശക്തമായ മഴയ്ക്ക് സാധ്യതയുണ്ട്. നിങ്ങളുടെ വിളകൾക്ക് ആവശ്യമായ മുൻകരുതലുകൾ എടുക്കുക.', hi: 'अगले 48 घंटों तक मध्य जिलों में भारी वर्षा की उम्मीद है। कृपया अपनी फसलों के लिए आवश्यक सावधानियां बरतें।' } },
            { id: 'alert-003', type: 'training', issuedAt: new Date(new Date().setDate(new Date().getDate() - 3)), title: { en: 'Free Training on Drip Irrigation', ml: 'തുള്ളിനനയിൽ സൗജന്യ പരിശീലനം', hi: 'ड्रिप सिंचाई पर मुफ्त प्रशिक्षण' }, description: { en: 'A free training program on setting up and maintaining drip irrigation systems will be held next week.', ml: 'തുള്ളിനന സംവിധാനങ്ങൾ സ്ഥാപിക്കുന്നതിനും പരിപാലിക്കുന്നതിനും സൗജന്യ പരിശീലന പരിപാടി അടുത്ത ആഴ്ച നടക്കും.', hi: 'ड्रिप सिंचाई प्रणाली स्थापित करने और बनाए रखने पर एक मुफ्त प्रशिक्षण कार्यक्रम अगले सप्ताह आयोजित किया जाएगा।' }, url: '#' },
        ];
        alerts.forEach(a => {
            const ref = doc(db, 'alerts', a.id);
            batch.set(ref, a);
        });

        // User Subscriptions (for the logged-in user if they exist)
        if(user) {
            const subRef = doc(db, 'users', user.uid, 'subscriptions', 'data');
            batch.set(subRef, { subsidy: true, weather: true, training: false, disaster: true });
        }


        await batch.commit();
        toast({ title: "Success!", description: "Sample data has been added to your database." });

      } catch (error) {
          console.error("Database seeding failed: ", error);
          toast({ variant: "destructive", title: "Seeding Failed", description: "Could not add sample data. Check the console for errors." });
      } finally {
          setIsSeeding(false);
      }
  }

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
                <UserProfileIcon />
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
                    <p className="text-muted-foreground">No active challenges yet. Try seeding the database!</p>
                  )}
                </CardContent>
              </Card>
              {profile.role === 'admin' && (
                 <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Database /> Developer Actions
                      </CardTitle>
                       <CardDescription>Use this to populate your database with sample data.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleSeedDatabase} disabled={isSeeding}>
                            {isSeeding ? "Seeding..." : "Seed Database"}
                        </Button>
                    </CardContent>
                 </Card>
              )}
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

    

    