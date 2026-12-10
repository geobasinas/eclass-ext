import { Alert } from '@/components/Alert';
import { CredentialsForm } from '@/components/CredentialsForm';

/** First-time setup: where is your Open eClass and how do you log in. */
export function Setup() {
  return (
    <main class="screen">
      <div>
        <h2 class="title">Set up auto-login</h2>
        <p class="muted">Works with any Open eClass 4.x site.</p>
      </div>
      <CredentialsForm
        submitLabel="Save & Enable Auto-Login"
        extra={{ enabled: true }}
        note={
          <Alert>
            Stored only in this browser, encrypted with AES-GCM. Nothing is sent anywhere
            except your eClass site.
          </Alert>
        }
      />
    </main>
  );
}
