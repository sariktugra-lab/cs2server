import { LoadingScreen } from "@/components/common/loading-screen";

/** Route-level loading UI, shown during server component data fetching. */
export default function Loading() {
  return <LoadingScreen label="Arena hazırlanıyor" />;
}
