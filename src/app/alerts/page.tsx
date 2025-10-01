
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  query,
  orderBy,
  where,
  Timestamp
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";
import type { Alert as AlertType, AlertType as TAlertType, UserSubscriptions } from "@/lib/types";
import { format } from "date-fns";

import SiteHeader from "@/components/site-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { LogIn, Megaphone, Bell, Sun, CloudRain, Shield, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const alertCategories: { id: TAlertType, label: string, icon: React.ReactNode }[] = [
    { id: 'subsidy', label: 'Subsidies', icon: <Award className="h-4 w-4"/> },
    { id: 'training', label: 'Training', icon: <Bell className="h-4 w-4"/> },
    { id: 'weather', label: 'Weather', icon: <CloudRain className="h-4 w-4"/> },
    { id: 'disaster', label: 'Disaster', icon: <Shield className="h-4 w-4"/> },
];

const AlertIcon = ({ type }: { type: TAlertType }) => {
    const category = alertCategories.find(c => c.id === type);
    return category ? <div className="p-2 bg-primary/10 text-primary rounded-full">{category.icon}</div> : null;
}

const AlertBadge = ({ type }: { type: TAlertType }) => {
     const category = alertCategories.find(c => c.id === type);
    return <Badge variant="secondary">{category?.label || type}</Badge>
}

export default function AlertsPage() {
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const { toast } = useToast();

  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [subscriptions, setSubscriptions] = useState<UserSubscriptions>({});
  const [loading, setLoading] = useState(true);

  // Fetch subscriptions
  useEffect(() => {
    if (user) {
      setLoading(true);
      const subRef = doc(db, 'users', user.uid, 'subscriptions', 'data');
      const unsubscribeSubs = onSnapshot(subRef, (doc) => {
        if (doc.exists()) {
          setSubscriptions(doc.data() as UserSubscriptions);
        }
        setLoading(false);
      });
      return () => unsubscribeSubs();
    } else {
        setLoading(false);
    }
  }, [user]);

  // Fetch alerts based on subscriptions
  useEffect(() => {
    if (user) {
      const activeSubs = Object.keys(subscriptions).filter(key => subscriptions[key]);
      if(activeSubs.length === 0) {
        setAlerts([]);
        return;
      };

      const alertsQuery = query(
        collection(db, 'alerts'), 
        where('type', 'in', activeSubs),
        orderBy('issuedAt', 'desc')
      );
      
      const unsubscribeAlerts = onSnapshot(alertsQuery, (snapshot) => {
        const alertsList = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as AlertType));
        setAlerts(alertsList);
      }, (error) => {
          console.error("Error fetching alerts: ", error);
          toast({ variant: "destructive", title: "Error", description: "Could not load alerts." });
      });

      return () => unsubscribeAlerts();
    }
  }, [user, subscriptions, toast]);

  const handleSubscriptionChange = async (categoryId: string, checked: boolean) => {
      if(!user) return;
      
      const newSubscriptions = { ...subscriptions, [categoryId]: checked };
      setSubscriptions(newSubscriptions); // Optimistic update

      try {
        const subRef = doc(db, 'users', user.uid, 'subscriptions', 'data');
        await setDoc(subRef, { [categoryId]: checked }, { merge: true });
        toast({ title: "Subscriptions updated", description: `You will now ${checked ? 'receive' : 'stop receiving'} ${categoryId} alerts.`})
      } catch (error) {
        console.error("Error updating subscriptions: ", error);
        toast({ variant: "destructive", title: "Error", description: "Could not update your subscriptions." });
        // Revert optimistic update on error
        setSubscriptions(subscriptions);
      }
  };
  
  const formatDate = (timestamp: Timestamp | undefined) => {
    if (!timestamp) return 'N/A';
    return format(timestamp.toDate(), 'PPP');
  }

  const isLoading = authLoading || loading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background/80">
        <SiteHeader />
        <main className="flex-1 py-8 md:py-12">
            <div className="container px-4 md:px-6 space-y-8">
                <Skeleton className="h-10 w-1/3" />
                <Skeleton className="h-24 w-full" />
                <div className="space-y-4">
                     {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 w-full" />)}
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
                            <CardTitle className="flex items-center justify-center gap-2"><Megaphone /> Alerts</CardTitle>
                            <CardDescription>You need to be logged in to view alerts and manage your subscriptions.</CardDescription>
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
              {t('nav.alerts')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Stay updated with the latest government schemes, advisories, and warnings.
            </p>
          </div>
          
          <Card className="mb-8">
              <CardHeader>
                <CardTitle>Manage Your Subscriptions</CardTitle>
                <CardDescription>Choose which types of alerts you want to receive.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-6">
                {alertCategories.map(category => (
                    <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                            id={category.id}
                            checked={subscriptions[category.id] || false}
                            onCheckedChange={(checked) => handleSubscriptionChange(category.id, !!checked)}
                        />
                        <Label htmlFor={category.id} className="flex items-center gap-2 text-base">
                            {category.icon} {category.label}
                        </Label>
                    </div>
                ))}
              </CardContent>
          </Card>

          <div className="space-y-6">
            {alerts.map((alertItem) => (
              <Card key={alertItem.id} className="flex items-start gap-4 p-4">
                 <AlertIcon type={alertItem.type} />
                 <div className="flex-grow">
                    <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold">{alertItem.title[language]}</h3>
                        <div className="text-xs text-muted-foreground">{formatDate(alertItem.issuedAt)}</div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alertItem.description[language]}</p>
                    <div className="flex items-center justify-between">
                        <AlertBadge type={alertItem.type} />
                        {alertItem.url && (
                             <Link href={alertItem.url} passHref target="_blank">
                                <Button size="sm">Learn More</Button>
                             </Link>
                        )}
                    </div>
                 </div>
              </Card>
            ))}
             {alerts.length === 0 && !loading && (
             <Alert>
                <Megaphone className="h-4 w-4" />
                <AlertTitle>No Alerts Found</AlertTitle>
                <AlertDescription>
                   There are no alerts matching your subscriptions, or you haven't subscribed to any categories yet.
                </AlertDescription>
            </Alert>
          )}
          </div>
        </div>
      </main>
    </div>
  );
}
