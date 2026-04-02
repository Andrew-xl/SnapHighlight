import { Redirect } from 'expo-router';

export default function Index() {
  // Currently redirecting to auth/welcome as default entry point
  return <Redirect href="/(auth)/welcome" />;
}
