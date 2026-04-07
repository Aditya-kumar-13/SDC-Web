/**
 * NextAuth Type Declarations
 * Extends default NextAuth types with custom user properties
 */

import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    id: string;
    username: string;
  }
  
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      image?: string;
      username: string;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    username: string;
  }
}
