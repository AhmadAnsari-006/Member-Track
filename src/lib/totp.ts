import * as otplib from 'otplib'

otplib.authenticator.options = {
  step: 30,
  window: 1,
  digits: 6,
}

export function generateTOTPSecret(): string {
  return otplib.authenticator.generateSecret()
}

export function generateTOTPQRCode(secret: string, email: string): string {
  const service = 'Chronicles Infinity'
  return otplib.authenticator.keyuri(email, service, secret)
}

export function verifyTOTP(token: string, secret: string): boolean {
  try {
    return otplib.authenticator.verify({ token, secret })
  } catch {
    return false
  }
}
