
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getAds } from "@/services/ads.service";
import { getAllUsers, getUsersCount, getAdsCount } from "@/services/admin.service";
import { deleteUser } from "@/services/users.service";
import { deleteAd } from "@/services/ads.service";
import { Users, ClipboardList, CheckCircle, XCircle, MoreHorizontal, Eye, Edit, Trash2, User as UserIcon, Shield } from "lucide-react";
import { Ad, User } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

function StatCard({ title, value, icon: Icon, description }: { title: string; value: string | number; icon: React.ElementType; description: string; }) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    );
}

export default function AdminDashboardPage() {
    const { toast } = useToast();
    const router = useRouter();

    const [users, setUsers] = useState<User[]>([]);
    const [ads, setAds] = useState<Ad[]>([]);
    const [usersCount, setUsersCount] = useState(0);
    const [adsCount, setAdsCount] = useState(0);

    const [isPending, startTransition] = useTransition();

    const fetchData = () => {
        startTransition(async () => {
            const [fetchedUsers, fetchedAds, fetchedUsersCount, fetchedAdsCount] = await Promise.all([
                getAllUsers(),
                getAds(),
                getUsersCount(),
                getAdsCount(),
            ]);
            setUsers(fetchedUsers);
            setAds(fetchedAds);
            setUsersCount(fetchedUsersCount);
            setAdsCount(fetchedAdsCount);
        });
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    const handleUserDelete = async (userId: string) => {
        if (!confirm("Are you sure you want to deactivate this user?")) return;
        try {
            await deleteUser(userId);
            toast({ title: "User Deactivated", description: "The user has been set to inactive." });
            fetchData(); // Refresh data
        } catch (error) {
            console.error("Failed to delete user", error);
            toast({ title: "Error", description: "Failed to deactivate user.", variant: "destructive" });
        }
    };
    
    const handleAdDelete = async (adId: string) => {
        if (!confirm("Are you sure you want to delete this ad?")) return;
        try {
            await deleteAd(adId);
            toast({ title: "Ad Deleted", description: "The ad has been permanently deleted." });
            fetchData(); // Refresh data
        } catch (error) {
            console.error("Failed to delete ad", error);
            toast({ title: "Error", description: "Failed to delete ad.", variant: "destructive" });
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-headline font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">Welcome! This is your control panel for Kenya Classifieds.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Total Users" value={usersCount} icon={Users} description="Total registered users" />
                <StatCard title="Total Ads" value={adsCount} icon={ClipboardList} description="Total ads posted" />
                <StatCard title="System Health" value="Online" icon={Shield} description="All systems operational" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Recent Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isPending ? (
                            <div className="space-y-2">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Verified</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.slice(0, 5).map((user: User) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.email}</TableCell>
                                        <TableCell>
                                            <Badge variant={user.status === 'active' ? 'default' : 'destructive'} className={user.status === 'active' ? 'bg-green-500' : ''}>
                                                {user.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {user.isVerified ? (
                                                <CheckCircle className="h-5 w-5 text-green-500" />
                                            ) : (
                                                <XCircle className="h-5 w-5 text-muted-foreground" />
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem onClick={() => router.push(`/profile?user=${user.email}`)}>
                                                        <UserIcon className="mr-2 h-4 w-4" />
                                                        View Profile
                                                    </DropdownMenuItem>
                                                     <DropdownMenuItem disabled><Edit className="mr-2 h-4 w-4" />Edit User</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive" onClick={() => handleUserDelete(user.id)}>
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Deactivate User
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                         )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Recent Ads</CardTitle>
                    </CardHeader>
                    <CardContent>
                         {isPending ? (
                            <div className="space-y-2">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Seller</TableHead>
                                    <TableHead>Price (KES)</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ads.slice(0, 5).map((ad: Ad) => (
                                    <TableRow key={ad.id}>
                                        <TableCell className="font-medium max-w-xs truncate">{ad.title}</TableCell>
                                        <TableCell>{ad.sellerEmail}</TableCell>
                                        <TableCell>{ad.price.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                             <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem asChild>
                                                        <Link href={`/ad/${ad.id}`}>
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            View Ad
                                                        </Link>
                                                    </DropdownMenuItem>
                                                     <DropdownMenuItem disabled><Edit className="mr-2 h-4 w-4" />Edit Ad</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive" onClick={() => handleAdDelete(ad.id)}>
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete Ad
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                         )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
