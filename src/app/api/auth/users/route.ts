import { NextResponse, type NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import type { QueryFilter } from 'mongoose';
import connectDB from '@/lib/db';
import User, { type IUser } from '@/models/User';
import { AuthError, requireSuperAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    requireSuperAdmin(req);
    await connectDB();
    const role = req.nextUrl.searchParams.get('role');
    const filter: QueryFilter<IUser> = {};
    if (role === 'superAdmin' || role === 'admin' || role === 'customer') filter.role = role;
    const users = await User.find(filter).select('-passwordHash').sort({ createdAt: -1 });
    return NextResponse.json(users);
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    throw err;
  }
}

// Roles a superAdmin can hand out from the dashboard. New superAdmins are deliberately not creatable here.
const CREATABLE_ROLES = ['admin', 'customer'] as const;
type CreatableRole = (typeof CREATABLE_ROLES)[number];

export async function POST(req: NextRequest) {
  try {
    requireSuperAdmin(req);
    await connectDB();
    const { name, email, password, role } = await req.json();

    if (!email || !password || !role) {
      return NextResponse.json({ message: 'email, password and role are required' }, { status: 400 });
    }
    if (!CREATABLE_ROLES.includes(role as CreatableRole)) {
      return NextResponse.json({ message: 'role must be Admin or Customer' }, { status: 400 });
    }
    if (String(password).length < 6) {
      return NextResponse.json({ message: 'password must be at least 6 characters' }, { status: 400 });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return NextResponse.json({ message: 'Please enter a valid email address' }, { status: 400 });
    }
    if (await User.exists({ email: normalizedEmail })) {
      return NextResponse.json({ message: 'An account with this email already exists' }, { status: 409 });
    }

    // Created by a superAdmin, so no OTP email verification step - the account can log in right away.
    const user = await User.create({
      name: name ? String(name).trim() : '',
      email: normalizedEmail,
      passwordHash: await bcrypt.hash(String(password), 10),
      role,
      isVerified: true,
    });

    return NextResponse.json(
      { _id: user._id, name: user.name, email: user.email, role: user.role, isVerified: user.isVerified, createdAt: user.createdAt },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    throw err;
  }
}
