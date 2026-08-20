import { useState } from 'react'
import { Button } from './components/Button'
import { Card } from './components/Card'

export function App() {
  const [saved, setSaved] = useState(false)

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
    </main>
  )
}
