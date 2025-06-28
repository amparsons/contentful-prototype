export const revalidate = 60;

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return <>
      <main>
        <div className="u-wrapper">
          {children}
        </div>
      </main>
  </>;
}