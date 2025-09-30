
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { collection, doc, onSnapshot, runTransaction, serverTimestamp, addDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";
import type { Product, UserWallet, UserPurchase } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";

import SiteHeader from "@/components/site-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Coins, LogIn, ShoppingCart, Star, Package } from "lucide-react";

export default function MarketplacePage() {
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const { toast } = useToast();

  const [products, setProducts] = useState<Product[]>([]);
  const [wallet, setWallet] = useState<UserWallet | null>(null);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingWallet, setLoadingWallet] = useState(true);
  const [redeemingProductId, setRedeemingProductId] = useState<string | null>(null);

  // Fetch all products
  useEffect(() => {
    const productsQuery = query(collection(db, 'products'), where('stock', '>', 0));
    const unsubscribe = onSnapshot(productsQuery, (snapshot) => {
      const productList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(productList);
      setLoadingProducts(false);
    }, (error) => {
      console.error("Error fetching products:", error);
      toast({ variant: "destructive", title: "Error", description: "Could not load products." });
      setLoadingProducts(false);
    });
    return () => unsubscribe();
  }, [toast]);

  // Fetch user's wallet
  useEffect(() => {
    if (user) {
      const walletRef = doc(db, 'users', user.uid, 'wallet', 'data');
      const unsubscribe = onSnapshot(walletRef, (docSnap) => {
        if (docSnap.exists()) {
          setWallet(docSnap.data() as UserWallet);
        } else {
          // If wallet doesn't exist, maybe create it with 0 balance or just set state
           setWallet({ ecoCoins: 0 });
        }
        setLoadingWallet(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      setLoadingWallet(false);
    }
  }, [user, authLoading]);

  const handleRedeem = async (product: Product) => {
    if (!user || !wallet) return;
    if (wallet.ecoCoins < product.price) {
        toast({ variant: "destructive", title: "Not enough coins", description: "You don't have enough Eco-coins to redeem this item." });
        return;
    }
    setRedeemingProductId(product.id);

    try {
        await runTransaction(db, async (transaction) => {
            const userWalletRef = doc(db, "users", user.uid, "wallet", "data");
            const productRef = doc(db, "products", product.id);
            const userPurchasesRef = collection(db, "users", user.uid, "purchases");

            const productDoc = await transaction.get(productRef);
            if (!productDoc.exists() || productDoc.data().stock < 1) {
                throw new Error("Product is out of stock.");
            }
            
            const userWalletDoc = await transaction.get(userWalletRef);
            const currentCoins = userWalletDoc.exists() ? userWalletDoc.data().ecoCoins : 0;

            if (currentCoins < product.price) {
                throw new Error("Insufficient funds.");
            }

            // All checks passed, perform the updates
            const newStock = productDoc.data().stock - 1;
            const newBalance = currentCoins - product.price;

            transaction.update(productRef, { stock: newStock });
            transaction.set(userWalletRef, { ecoCoins: newBalance }, { merge: true });
            
            // Add a record of the purchase
            const purchaseRecord: Omit<UserPurchase, 'id'> = {
                productId: product.id,
                productName: product.name[language] || product.name.en,
                cost: product.price,
                purchasedAt: serverTimestamp() as any, // Let server set the time
            };
            // In a transaction, we can't use addDoc directly.
            const newPurchaseRef = doc(userPurchasesRef);
            transaction.set(newPurchaseRef, purchaseRecord);
        });

        toast({ title: "Redeemed Successfully!", description: `You have redeemed ${product.name[language]}.` });

    } catch (error: any) {
        console.error("Redemption failed: ", error);
        toast({ variant: "destructive", title: "Redemption Failed", description: error.message || "Could not complete the transaction." });
    } finally {
        setRedeemingProductId(null);
    }
  };

  const isLoading = authLoading || loadingProducts || loadingWallet;

  if (!user && !authLoading) {
     return (
        <div className="flex min-h-screen w-full flex-col bg-background/80">
            <SiteHeader />
            <main className="flex-1 py-8 md:py-12">
                 <div className="container px-4 md:px-6 text-center">
                    <Card className="mx-auto max-w-md">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-center gap-2"><ShoppingCart/> Marketplace</CardTitle>
                            <CardDescription>You need to be logged in to view the marketplace and redeem Eco-coins.</CardDescription>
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

  return (
    <div className="flex min-h-screen w-full flex-col bg-background/80">
      <SiteHeader />
      <main className="flex-1 py-8 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
                {t('nav.marketplace')}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Redeem your Eco-coins for sustainable products.
                </p>
            </div>
            {user && (
                 <Card className="flex-shrink-0">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4">
                        <CardTitle className="text-sm font-medium">Your Eco-coins</CardTitle>
                        <Coins className="h-5 w-5 text-primary"/>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        {loadingWallet ? <Skeleton className="h-8 w-24" /> : (
                            <div className="text-3xl font-bold">{wallet?.ecoCoins ?? 0}</div>
                        )}
                    </CardContent>
                 </Card>
            )}
          </div>
          
          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => {
                    const image = PlaceHolderImages.find(img => img.id === product.image);
                    const canAfford = wallet ? wallet.ecoCoins >= product.price : false;
                    const isRedeeming = redeemingProductId === product.id;

                    return (
                    <Card key={product.id} className="flex flex-col overflow-hidden">
                        <CardHeader className="p-0">
                            {image && (
                                <div className="relative h-56 w-full">
                                    <Image
                                    src={image.imageUrl}
                                    alt={image.description}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={image.imageHint}
                                    />
                                    <Badge className="absolute top-2 right-2 flex items-center gap-1.5" variant="secondary">
                                        <Coins className="h-4 w-4 text-primary"/> {product.price}
                                    </Badge>
                                </div>
                            )}
                        </CardHeader>
                        <CardContent className="flex flex-grow flex-col p-4">
                            <h3 className="text-lg font-bold">{product.name[language]}</h3>
                            <p className="mt-2 flex-grow text-sm text-muted-foreground">{product.description[language]}</p>
                            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 text-amber-500 fill-amber-500"/>
                                    <span className="font-semibold">{product.rating.toFixed(1)}</span>
                                    <span>({product.reviewCount} reviews)</span>
                                </div>
                                <Badge variant={product.stock > 0 ? 'outline' : 'destructive'}>
                                    {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
                                </Badge>
                            </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <Button className="w-full" disabled={!canAfford || isRedeeming || product.stock < 1} onClick={() => handleRedeem(product)}>
                                {isRedeeming ? (
                                   'Redeeming...'
                                ) : (
                                   <><Package className="mr-2"/>Redeem</>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                    )
                })}
            </div>
           ) : (
             <Alert>
                <ShoppingCart className="h-4 w-4" />
                <AlertTitle>No Products Available</AlertTitle>
                <AlertDescription>
                    The marketplace is currently empty. Please check back later for new products!
                </AlertDescription>
            </Alert>
          )}

        </div>
      </main>
    </div>
  );
}
