import { notFound } from 'next/navigation';
import { EmbeddedApp } from '@/components/EmbeddedApp';
import { APPS } from '@/config/apps-registry';

interface OsAppPageProps {
  params: Promise<{ appId: string }>;
}

export default async function OsAppPage({ params }: OsAppPageProps): Promise<React.JSX.Element> {
  const { appId } = await params;
  const app = APPS.find((item) => item.id === appId);

  if (!app) notFound();

  return <EmbeddedApp app={app} />;
}
