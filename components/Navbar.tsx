import { auth, signOut, signIn } from 'auth'; // ✅ التعديل هنا
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Navbar = async () => {
  const session = await auth();

  return (
    <header className="w-full py-4 px-6 shadow-md font-work-sans">
      <nav className="flex-between">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={144} height={30} />
        </Link>

        <div className="flex items-center gap-7 text-black text-[16px] font-medium">
          {session?.user ? (
            <>
              <Link href="/startup/create" className="hover:underline">
                Create
              </Link>
              <form
                action={async () => {
                  'use server';
                  await signOut({ redirectTo: '/' });
                }}
              >
                <button type="submit" className="hover:underline text-black font-semibold">
                  Logout
                </button>
              </form>
              <Link href={`/user/${session.user.id}`} className="hover:underline">
                {session.user.name}
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                'use server';
                await signIn('github');
              }}
            >
              <button type="submit" className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition">
                Login
              </button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
