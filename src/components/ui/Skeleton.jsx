export default function Skeleton({ className = '' }) {
  return <div className={`animate-shimmer rounded-lg bg-[linear-gradient(90deg,#e2e8f0_0,#f8fafc_50%,#e2e8f0_100%)] bg-[length:700px_100%] dark:bg-[linear-gradient(90deg,#1e293b_0,#334155_50%,#1e293b_100%)] ${className}`} />;
}
