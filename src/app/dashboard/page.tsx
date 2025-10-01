
'use client';

import * as React from 'react';
import {
  Award,
  Bell,
  CheckCircle,
  Grip,
  LayoutGrid,
  Lightbulb,
  LineChart,
  List,
  Map,
  PieChart,
  Smartphone,
  Sprout,
  Users,
  WifiOff,
  LogIn,
  Target,
} from 'lucide-react';
import { ResponsiveContainer, Pie, PieChart as RechartsPieChart, Bar, BarChart, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from 'next/link';

import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import SiteHeader from '@/components/site-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

interface UserProfile {
    name: string;
    sustainabilityScore: number;
}

const leaderboard = [
  { rank: 1, name: 'Ravi Kumar', score: 88, avatar: '/placeholder-avatar.png' },
  { rank: 2, name: 'Priya Sharma', score: 85, avatar: '/placeholder-avatar.png' },
  { rank: 3, name: 'Anjali Nair', score: 82, avatar: '/placeholder-avatar.png' },
  { rank: 4, name: 'Suresh Pillai', score: 79, avatar: '/placeholder-avatar.png' },
];

const farmPlots = [
  { id: 'p1', crop: 'Paddy', practice: 'Crop Rotation', benefits: 'Improves soil health and reduces pests.' },
  { id: 'p2', crop: 'Coconut', practice: 'Intercropping', benefits: 'Maximizes land use and biodiversity.' },
  { id: 'p3', crop: 'Vegetables', practice: 'Drip Irrigation', benefits: 'Saves water and delivers nutrients efficiently.' },
  { id: 'p4', crop: ' खाली', practice: 'Fallowing', benefits: 'Allows soil to recover its nutrients.' },
];

const notifications = [
  { id: 1, icon: <Award className="text-yellow-500" />, text: 'New Challenge: "Water Conservation Techniques". Join now!', time: '2 hours ago' },
  { id: 2, icon: <Lightbulb className="text-blue-500" />, text: 'A new learning module on "Soil Health" is available.', time: '1 day ago' },
  { id: 3, icon: <Users className="text-green-500" />, text: 'Community Event: "Organic Fertilizer Workshop" is tomorrow.', time: '3 days ago' },
];

const analyticsData = {
    practiceAdoption: [
        { name: 'Composting', value: 75, fill: 'hsl(var(--chart-1))' },
        { name: 'Crop Rotation', value: 60, fill: 'hsl(var(--chart-2))' },
        { name: 'Rainwater Harvesting', value: 45, fill: 'hsl(var(--chart-3))' },
        { name: 'Cover Crops', value: 30, fill: 'hsl(var(--chart-4))' },
        { name: 'IPM', value: 50, fill: 'hsl(var(--chart-5))' },
    ]
};

const KeralaGovtLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125" className="absolute inset-0 w-full h-full object-contain text-foreground/5 opacity-20 pointer-events-none z-0">
        <path d="M50 16.3c-1.3 0-2.3 1-2.3 2.3s1 2.3 2.3 2.3c6.7 0 12.1 5.4 12.1 12.1s-5.4 12.1-12.1 12.1c-1.3 0-2.3 1-2.3 2.3s1 2.3 2.3 2.3c9.3 0 16.7-7.5 16.7-16.7S59.3 16.3 50 16.3zM27.9 33c0-6.7 5.4-12.1 12.1-12.1 1.3 0 2.3-1 2.3-2.3s-1-2.3-2.3-2.3C23.3 16.3 16 23.8 16 33c0 1.3 1 2.3 2.3 2.3s2.3-1 2.3-2.3v-2.3h4.9v2.3c0 1.3 1 2.3 2.3 2.3s2.3-1 2.3-2.3z"/>
        <path d="M78.6 37.5c-2.3 0-4.4 1.1-5.7 2.9-1-.5-2.1-.8-3.2-.8-4.3 0-7.8 3.5-7.8 7.8s3.5 7.8 7.8 7.8c1.1 0 2.2-.3 3.2-.8 1.3 1.8 3.3 2.9 5.7 2.9 3.6 0 6.6-2.9 6.6-6.6-.1-3.6-3-6.5-6.6-6.6zm-1.8 8.4c-.6.6-1.5.9-2.3.9-.9 0-1.8-.3-2.4-.9-.8-.8-.8-2.2 0-3 .6-.6 1.5-.9 2.3-.9.9 0 1.8.3 2.4.9.8.8.8 2.1 0 3zM32.8 39.6c-1.1 0-2.2.3-3.2.8-1.3-1.8-3.3-2.9-5.7-2.9-3.6 0-6.6 2.9-6.6 6.6s2.9 6.6 6.6 6.6c2.3 0 4.4-1.1 5.7-2.9 1 .5 2.1.8 3.2.8 4.3 0 7.8-3.5 7.8-7.8s-3.5-7.9-7.8-7.9zm-4.1 11.2c-.9 0-1.8-.3-2.4-.9-.8-.8-.8-2.2 0-3 .6-.6 1.5-.9 2.3-.9.9 0 1.8.3 2.4.9.8.8.8-2.1 0 3-.6.6-1.5.9-2.4.9z"/>
        <path d="M50 56.7c-5 0-9.1 4.1-9.1 9.1v17.4c0 1.3-1 2.3-2.3 2.3s-2.3-1-2.3-2.3V65.8c0-7.6 6.2-13.7 13.7-13.7s13.7 6.2 13.7 13.7v17.4c0 1.3-1 2.3-2.3 2.3s-2.3-1-2.3-2.3V65.8c0-5-4.1-9.1-9.1-9.1z"/>
        <path d="M50 1.3C22.9 1.3 1.3 22.9 1.3 50s21.6 48.7 48.7 48.7 48.7-21.6 48.7-48.7S77.1 1.3 50 1.3zm0 92.8C25.4 94.1 5.9 74.6 5.9 50S25.4 5.9 50 5.9s44.1 19.5 44.1 44.1-19.5 44.1-44.1 44.1z"/>
    </svg>
);


export default function DashboardPage() {
  const { t } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = React.useState(true);
  const [isClient, setIsClient] = React.useState(false);
  
  // Mock rank for now
  const rank = 3;
  
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  React.useEffect(() => {
    if (user) {
      const profileRef = doc(db, "users", user.uid, "profile", "data");
      const unsubscribe = onSnapshot(profileRef, (docSnap) => {
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        }
        setProfileLoading(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      setProfileLoading(false);
    }
  }, [user, authLoading]);

  const isLoading = authLoading || profileLoading;

  if (isLoading) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background/80">
            <SiteHeader />
            <main className="flex-1 py-8 md:py-12">
                <div className="container px-4 md:px-6">
                    <Skeleton className="h-10 w-1/3 mb-8" />
                     <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="space-y-8 lg:col-span-1">
                            <Skeleton className="h-64 w-full" />
                            <Skeleton className="h-80 w-full" />
                        </div>
                        <div className="space-y-8 lg:col-span-2">
                             <Skeleton className="h-64 w-full" />
                             <Skeleton className="h-80 w-full" />
                        </div>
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
                            <CardTitle className="flex items-center justify-center gap-2"><LayoutGrid /> Dashboard</CardTitle>
                            <CardDescription>You need to be logged in to view your dashboard.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Link href="/register" passHref>
                                <Button className="w-full">
                                    <LogIn className="mr-2"/> Login / Register
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
  }

  const sustainabilityScore = profile?.sustainabilityScore || 0;


  return (
    <div className="flex min-h-screen w-full flex-col bg-background/80">
      <SiteHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container px-4 md:px-6 relative">
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <KeralaGovtLogo />
           </div>
          <div className="relative z-10">
              <div className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
                  {t('nav.dashboard')}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  {t('dashboard.tagline')}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left Column */}
                <div className="space-y-8 lg:col-span-1">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('dashboard.score.title')}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center">
                        <div className="relative h-48 w-48">
                            {isClient && (
                                <RechartsPieChart width={192} height={192}>
                                    <RechartsTooltip contentStyle={{ display: 'none' }} />
                                    <Pie
                                        data={[{ value: 100 }]}
                                        dataKey="value"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={80}
                                        fill="hsl(var(--muted))"
                                        stroke="none"
                                        startAngle={90}
                                        endAngle={-270}
                                    />
                                    <Pie
                                        data={[{ value: sustainabilityScore }]}
                                        dataKey="value"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={80}
                                        fill="hsl(var(--primary))"
                                        stroke="none"
                                        startAngle={90}
                                        endAngle={90 - (sustainabilityScore / 100) * 360}
                                        cornerRadius={5}
                                    />
                                </RechartsPieChart>
                            )}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-5xl font-bold text-primary">{sustainabilityScore}</span>
                                <span className="text-sm text-muted-foreground">/ 100</span>
                            </div>
                        </div>
                         <p className="mt-4 text-center text-muted-foreground">
                           {t('dashboard.score.rankIntro')} <span className="font-bold text-foreground">#{rank}</span> {t('dashboard.score.rankOutro')}
                        </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>{t('dashboard.leaderboard.title')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-4">
                        {leaderboard.map((farmer) => (
                          <li key={farmer.rank} className="flex items-center gap-4">
                            <div className="font-bold text-lg w-6 text-center">{farmer.rank}</div>
                            <Avatar>
                              <AvatarImage src={farmer.avatar} alt={farmer.name} />
                              <AvatarFallback>{farmer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow">
                              <p className="font-medium">{ (farmer.rank === rank && profile) ? profile.name : farmer.name }</p>
                            </div>
                            <div className="font-bold text-primary">{ (farmer.rank === rank) ? sustainabilityScore : farmer.score }</div>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-8 lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('dashboard.farm.title')}</CardTitle>
                      <CardDescription>{t('dashboard.farm.description')}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <TooltipProvider>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                          {farmPlots.map((plot) => (
                            <Tooltip key={plot.id}>
                              <TooltipTrigger asChild>
                                <div className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-4 transition-colors hover:border-primary hover:bg-background">
                                  <Sprout className="h-8 w-8 text-primary" />
                                  <p className="mt-2 text-center font-semibold">{plot.crop}</p>
                                  <Badge variant="secondary" className="mt-1">{plot.practice}</Badge>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="font-semibold">{plot.benefits}</p>
                              </TooltipContent>
                            </Tooltip>
                          ))}
                        </div>
                      </TooltipProvider>
                    </CardContent>
                  </Card>
                  
                   <Tabs defaultValue="analytics">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="analytics"><LineChart className="mr-2"/>{t('dashboard.analytics.title')}</TabsTrigger>
                      <TabsTrigger value="notifications"><Bell className="mr-2"/>{t('dashboard.notifications.title')}</TabsTrigger>
                      <TabsTrigger value="offline"><WifiOff className="mr-2"/>{t('dashboard.offline.title')}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="analytics">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('dashboard.analytics.subtitle')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-64 w-full">
                                    {isClient && (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={analyticsData.practiceAdoption}>
                                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                                <RechartsTooltip cursor={{ fill: 'hsl(var(--muted))' }} contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="notifications">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('dashboard.notifications.title')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                 <ul className="space-y-4">
                                    {notifications.map((note) => (
                                    <li key={note.id} className="flex items-start gap-4">
                                        <div className="mt-1">{note.icon}</div>
                                        <div className="flex-grow">
                                        <p className="font-medium">{note.text}</p>
                                        <p className="text-xs text-muted-foreground">{note.time}</p>
                                        </div>
                                        <Button variant="ghost" size="icon"><CheckCircle className="h-5 w-5"/></Button>
                                    </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="offline">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('dashboard.offline.title')}</CardTitle>
                                <CardDescription>{t('dashboard.offline.description')}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm text-muted-foreground">
                                <div className="flex items-start gap-4">
                                    <Smartphone className="h-6 w-6 flex-shrink-0 text-primary" />
                                    <div>
                                        <h4 className="font-semibold text-foreground">{t('dashboard.offline.offlineMode.title')}</h4>
                                        <p>{t('dashboard.offline.offlineMode.p1')}</p>
                                    </div>
                                </div>
                                 <div className="flex items-start gap-4">
                                    <Bell className="h-6 w-6 flex-shrink-0 text-primary" />
                                    <div>
                                        <h4 className="font-semibold text-foreground">{t('dashboard.offline.sms.title')}</h4>
                                        <p>{t('dashboard.offline.sms.p1')}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}

    

    

    