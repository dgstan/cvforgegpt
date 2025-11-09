import NextAuth from 'next-auth'
import { authOptions } from '../../../lib/auth'

// NextAuth handler – simply pass through our centralised config.
export default NextAuth(authOptions)