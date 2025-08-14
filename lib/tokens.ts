
import jwt from 'jsonwebtoken'
const secret = process.env.DOWNLOAD_TOKEN_SECRET || 'dev-secret-change-me'
type Payload = { email: string, productIds: string[], iat?: number, exp?: number }
export function signDownloadToken(email: string, productIds: string[]) {
  return jwt.sign({ email, productIds }, secret, { expiresIn: '7d' })
}
export function verifyDownloadToken(token: string): Payload {
  return jwt.verify(token, secret) as Payload
}
