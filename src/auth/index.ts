export { authenticate, DEMO_USER_EMAIL } from './authenticate'
export type { AuthResult, AuthUser } from './authenticate'
export {
  hasErrors,
  validateEmail,
  validateLogin,
  validateName,
  validatePassword,
  validateRegistration,
} from './validation'
export type { FieldErrors, LoginFields, RegistrationFields } from './validation'
