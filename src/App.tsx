import { useState } from 'react'
import type { AuthUser } from './auth'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { LoginForm } from './components/LoginForm'
import { RegistrationForm } from './components/RegistrationForm'

export function App() {
  const [saved, setSaved] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null)

  return (
    <main style={{ maxWidth: 480, margin: '48px auto', padding: '0 16px' }}>
      <h1 style={{ fontSize: 20, marginBottom: 24 }}>Acme — Workshop Demo</h1>
      <Card title="Existing components">
        <p>
          This is the only screen in the demo app. Everything else — a UserProfile
          component, for example — gets generated live during the workshop.
        </p>
        <Button
          variant="primary"
          onClick={() => setSaved(true)}
          style={{ marginTop: 16 }}
        >
          {saved ? 'Saved' : 'Save changes'}
        </Button>
      </Card>

      <div style={{ marginTop: 24 }}>
        <Card title="Sign in">
          {user ? (
            <p>Signed in as {user.email}.</p>
          ) : (
            <LoginForm onSuccess={setUser} />
          )}
        </Card>
      </div>

      <div style={{ marginTop: 24 }}>
        <Card title="Create an account">
          {registeredEmail ? (
            <p>Account created for {registeredEmail}.</p>
          ) : (
            <RegistrationForm onRegister={({ email }) => setRegisteredEmail(email)} />
          )}
        </Card>
      </div>
    </main>
  )
}
