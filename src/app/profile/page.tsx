import ProfileView from '@/components/ProfileView';

// Customers' profile page. Super admins and admins are redirected to /dashboard/profile by proxy.ts.
export default function MyProfile() {
  return <ProfileView />;
}
