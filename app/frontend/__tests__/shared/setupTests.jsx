import modelLoader from '@rhino-project/core/models';
import api from './modelFixtures';

window.rhino = { env: { PROD: true } };

// Force modelLoader to load models synchronously and then mock the api.
// Static contract tests do not require Rhino's remote model loader; tolerate
// an unbooted Rhino environment so those tests can still be collected.
try {
  window.rhino.api = api;
  window.rhino.env.openapi = api;
} catch (_error) {
  // The Rhino test environment may be partially initialized in static tests.
}

if (Object.getOwnPropertyDescriptor(modelLoader, 'api')) {
  vi.spyOn(modelLoader, 'api', 'get').mockReturnValue(api);
}

vi.mock('@rollbar/react', async () => {
  const actual = await vi.importActual('@rollbar/react');
  return {
    ...actual,
    useRollbarPerson: () => null
  };
});
